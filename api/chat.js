// Proxy: Browser → Vercel → OpenRouter (Claude/others)
// Gemini directo eliminado permanentemente — thought_signature bug irresoluble
// Firebase token validation: JWT verification with Firebase Admin SDK or manual verification

export const config = { maxDuration: 60 };

const OR_URL = 'https://openrouter.ai/api/v1/chat/completions';
const FB_URL = 'https://firestore.googleapis.com/v1/projects/victor-ia-tracker/databases/(default)/documents';
const CODEX_MODEL = 'openai/gpt-4.1';
const FB_PROJECT_ID = 'victor-ia-tracker';

const PLAN_TOKEN_LIMITS = {
  starter: 100000, pro: 1000000, agency: 5000000, enterprise: 99999999
};

// ─── FIREBASE TOKEN VALIDATION ───

/**
 * Validates Firebase ID token by verifying signature and claims
 * SECURITY: Rejects any request without a valid token
 * DO NOT trust x-user-uid header — verify against token claims
 *
 * @param {string} idToken - Firebase ID token from x-firebase-token header
 * @returns {Promise<{uid: string, email: string, valid: boolean, error?: string}>}
 */
async function validateFirebaseToken(idToken) {
  // Validate token format
  if (!idToken || typeof idToken !== 'string') {
    return { valid: false, error: 'No token provided', uid: null };
  }

  // Token must be non-empty and contain JWT structure (3 dot-separated parts)
  const parts = idToken.trim().split('.');
  if (parts.length !== 3) {
    return { valid: false, error: 'Invalid token format', uid: null };
  }

  try {
    // Try to verify using Google's public keys
    // Firebase ID tokens are signed with Google's private key
    // Verification requires fetching Google's public certificates
    const certUrl = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

    // Decode header (don't trust yet)
    const header = JSON.parse(Buffer.from(parts[0], 'base64').toString());
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());

    // Validate claims BEFORE signature verification
    if (!payload.uid) {
      return { valid: false, error: 'Token missing uid claim', uid: null };
    }

    if (payload.iss !== `https://securetoken.google.com/${FB_PROJECT_ID}`) {
      return { valid: false, error: 'Invalid token issuer', uid: null };
    }

    if (payload.aud !== FB_PROJECT_ID) {
      return { valid: false, error: 'Invalid token audience', uid: null };
    }

    // Check token expiration (time in seconds)
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return { valid: false, error: 'Token expired', uid: null };
    }

    if (payload.iat && payload.iat > now + 60) {
      // Allow 60s clock skew
      return { valid: false, error: 'Token issued in the future', uid: null };
    }

    // Fetch Google's public keys
    const certRes = await fetch(certUrl);
    if (!certRes.ok) {
      console.error('Failed to fetch Google public keys');
      return { valid: false, error: 'Token validation service unavailable', uid: null };
    }

    const certs = await certRes.json();
    const keyId = header.kid;

    if (!keyId || !certs[keyId]) {
      return { valid: false, error: 'Token signing key not found', uid: null };
    }

    // Import the certificate and verify signature
    // Using Node.js crypto module for verification
    const crypto = require('crypto');
    const pubKey = certs[keyId];

    const verified = crypto.createVerify('SHA256').update(parts.slice(0, 2).join('.')).verify(
      pubKey,
      Buffer.from(parts[2], 'base64')
    );

    if (!verified) {
      return { valid: false, error: 'Token signature verification failed', uid: null };
    }

    // Token is valid — extract uid
    return {
      valid: true,
      uid: payload.uid,
      email: payload.email || null,
      error: null
    };

  } catch (e) {
    console.error('Firebase token validation error:', e.message);
    return { valid: false, error: `Token validation failed: ${e.message}`, uid: null };
  }
}

async function getFirestoreUser(uid, idToken) {
  try {
    const r = await fetch(`${FB_URL}/users/${uid}`, {
      headers: { 'Authorization': `Bearer ${idToken}` }
    });
    if (!r.ok) return null;
    const d = await r.json();
    const f = d.fields || {};
    return {
      plan: f.plan?.stringValue || 'starter',
      tokenUsage: parseInt(f.tokenUsage?.integerValue || 0),
    };
  } catch { return null; }
}

async function incrementTokenUsage(uid, idToken, tokens) {
  const snap = await getFirestoreUser(uid, idToken).catch(() => null);
  if (!snap) return;
  fetch(`${FB_URL}/users/${uid}?updateMask.fieldPaths=tokenUsage&updateMask.fieldPaths=updatedAt`, {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${idToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        tokenUsage: { integerValue: String((snap.tokenUsage || 0) + tokens) },
        updatedAt: { timestampValue: new Date().toISOString() }
      }
    })
  }).catch(() => {});
}

// ─── ANTHROPIC ↔ OPENAI TRANSLATION ───

function anthropicToOpenAI(body) {
  const messages = [];
  if (body.system) messages.push({ role: 'system', content: body.system });
  for (const m of body.messages || []) {
    if (m.role === 'user') {
      if (typeof m.content === 'string') {
        messages.push({ role: 'user', content: m.content });
      } else if (Array.isArray(m.content)) {
        const toolResults = m.content.filter(p => p.type === 'tool_result');
        const textParts = m.content.filter(p => p.type === 'text');
        const imageParts = m.content.filter(p => p.type === 'image');
        if (toolResults.length) {
          for (const tr of toolResults) {
            messages.push({ role: 'tool', tool_call_id: tr.tool_use_id,
              content: typeof tr.content === 'string' ? tr.content : JSON.stringify(tr.content) });
          }
        } else if (imageParts.length) {
          const parts = [
            ...imageParts.map(img => ({
              type: 'image_url',
              image_url: { url: `data:${img.source.media_type};base64,${img.source.data}` }
            })),
            ...textParts.map(t => ({ type: 'text', text: t.text }))
          ];
          messages.push({ role: 'user', content: parts });
        } else {
          messages.push({ role: 'user', content: textParts.map(t => t.text).join('\n') || '' });
        }
      }
    } else if (m.role === 'assistant') {
      if (typeof m.content === 'string') {
        messages.push({ role: 'assistant', content: m.content });
      } else if (Array.isArray(m.content)) {
        // Strip thinking blocks — not supported in OpenAI format
        const textBlocks = m.content.filter(c => c.type === 'text');
        const toolBlocks = m.content.filter(c => c.type === 'tool_use');
        if (toolBlocks.length) {
          messages.push({ role: 'assistant',
            content: textBlocks.map(t => t.text).join('\n') || null,
            tool_calls: toolBlocks.map(tb => ({
              id: tb.id, type: 'function',
              function: { name: tb.name, arguments: JSON.stringify(tb.input || {}) },
            })) });
        } else {
          messages.push({ role: 'assistant', content: textBlocks.map(t => t.text).join('\n') });
        }
      }
    }
  }
  return messages;
}

function openAIToAnthropic(data) {
  const choice = data.choices?.[0];
  if (!choice) return { type: 'message', role: 'assistant',
    content: [{ type: 'text', text: 'Sin respuesta' }], stop_reason: 'end_turn' };
  const msg = choice.message;
  const content = [];
  if (msg.content) content.push({ type: 'text', text: msg.content });
  const toolCalls = msg.tool_calls || [];
  for (const tc of toolCalls) {
    let input = {};
    try { input = JSON.parse(tc.function.arguments || '{}'); } catch {}
    content.push({ type: 'tool_use', id: tc.id, name: tc.function.name, input });
  }
  return {
    id: data.id || 'gen', type: 'message', role: 'assistant',
    content: content.length ? content : [{ type: 'text', text: '' }],
    model: data.model || '', stop_reason: toolCalls.length ? 'tool_use' : 'end_turn',
    usage: data.usage || {},
  };
}

function anthropicToolsToOpenAI(tools = []) {
  return tools.map(t => ({
    type: 'function',
    function: { name: t.name, description: t.description || '',
      parameters: t.input_schema || { type: 'object', properties: {} } },
  }));
}

// ─── SMART MODEL ROUTER ───

// App-side Gemini names → OpenRouter IDs
const GEMINI_MAP = {
  'gemini-3.5-flash':      'google/gemini-2.5-flash',
  'gemini-3.1-flash-lite': 'google/gemini-flash-1.5',
  'gemini-3-flash-preview':'google/gemini-2.5-flash',
  'gemini-3-pro-preview':  'google/gemini-2.5-pro-preview',
  'gemini-2.5-flash':      'google/gemini-2.5-flash',
  'gemini-2.0-flash':      'google/gemini-2.0-flash',
};

function smartRoute(body) {
  const requested = (body.model || '').trim();

  // Extract user text for analysis (always needed)
  const lastUser = [...(body.messages || [])].reverse().find(m => m.role === 'user');
  const userText = typeof lastUser?.content === 'string'
    ? lastUser.content
    : Array.isArray(lastUser?.content)
      ? lastUser.content.filter(p => p.type === 'text').map(p => p.text).join(' ')
      : '';
  const sys = (body.system || '').toLowerCase();
  const msg = userText.toLowerCase();

  // Gemini model → map to real OpenRouter ID and honor directly
  if (requested && GEMINI_MAP[requested]) return GEMINI_MAP[requested];

  // Explicit non-Gemini, non-auto model → honor it directly
  if (requested && requested !== 'auto' && !/^gemini-/.test(requested)) return requested;

  // ══ REGLA ABSOLUTA: CÓDIGO → CODEX (solo para model=auto) ══
  if (
    /\b(html|css|javascript|js\b|jsx|tsx|typescript|python|sql|php|java|kotlin|swift|rust|go\b|nodejs|react|vue|angular|svelte|codigo|código|programar|función|funcion|componente|bug|fix\b|api\b|script|refactoriza|refactor|implementa|endpoint|backend|frontend|database|clase|module|modulo|test\b|tests|debug|json|fetch|webhook|automatiza|workflow|pipeline|algoritmo|regex|query|dockerfile|git\b|commit|npm|pip|package|deploy|servidor|server|express|fastapi|flask|django|laravel|nextjs|next\.js|vite|webpack|babel|tailwind|prisma|supabase|firebase|mongodb|postgres|mysql|redis|graphql|rest|crud|loop|array|objeto|variable|funcion|string|integer|boolean|import|export|const|let|var|async|await|promise|callback|hook|state|props|route|middleware|controller|service|repository)\b/.test(msg)
    || /diseñador web|automatizaciones|código/.test(sys)
  ) return CODEX_MODEL;

  // Deep analysis → Sonnet
  if (/\b(análisis|analiza|estrategia|auditoría|finanzas|p&l|roi|métricas|kpi|seo técnico|reporte detallado)\b/.test(msg))
    return 'anthropic/claude-sonnet-4-6';

  // Writing / copy → Sonnet
  if (/\b(propuesta|presentación|email de|carta|copy|copywriting|storytelling|redacta)\b/.test(msg))
    return 'anthropic/claude-sonnet-4-6';

  // Images / visuals → Sonnet (tool calling)
  if (/\b(imagen|foto|infograf|visual|banner|poster|flyer|ilustrac|render|mockup|diseña|genera.*imag|crea.*imag|diseño visual)\b/.test(msg))
    return 'anthropic/claude-sonnet-4-6';

  // Default → Gemini 2.5 Flash (fast, free, capable)
  return 'google/gemini-2.5-flash';
}

// ─── SSE HELPERS ───

function sseEvent(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function sseLine(res, line) {
  res.write(`${line}\n\n`);
}

// ─── STREAMING HANDLER ───

async function handleStreaming(req, res, body, modelRaw, messages, key, uid, idToken) {
  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.status(200);

  const orBody = {
    model: modelRaw,
    max_tokens: body.max_tokens || 4096,
    messages,
    stream: true,
    // No tools, no tool_choice for streaming path
  };

  let outputTokens = 0;
  const msgId = `msg_stream_${Date.now()}`;

  try {
    const resp = await fetch(OR_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://victor-ia-brain-tracker.vercel.app',
        'X-Title': 'Victor IA Brain Tracker',
      },
      body: JSON.stringify(orBody),
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => 'upstream error');
      sseEvent(res, 'content_block_delta', {
        type: 'content_block_delta', index: 0,
        delta: { type: 'text_delta', text: `⚠️ Error ${resp.status}: ${errText}` }
      });
      sseEvent(res, 'message_stop', { type: 'message_stop' });
      res.end();
      return;
    }

    // Emit opening events
    sseEvent(res, 'message_start', {
      type: 'message_start',
      message: {
        id: msgId, type: 'message', role: 'assistant',
        content: [], model: modelRaw,
      }
    });
    sseEvent(res, 'content_block_start', {
      type: 'content_block_start', index: 0,
      content_block: { type: 'text', text: '' }
    });
    sseEvent(res, 'ping', { type: 'ping' });

    // Read SSE stream from OpenRouter
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      // Keep last (possibly incomplete) line in buffer
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed === ':') continue; // keep-alive or empty

        if (trimmed.startsWith('data: ')) {
          const raw = trimmed.slice(6).trim();

          if (raw === '[DONE]') {
            // Stream finished — emit closing events
            sseEvent(res, 'content_block_stop', { type: 'content_block_stop', index: 0 });
            sseEvent(res, 'message_delta', {
              type: 'message_delta',
              delta: { stop_reason: 'end_turn', stop_sequence: null },
              usage: { output_tokens: outputTokens }
            });
            sseEvent(res, 'message_stop', { type: 'message_stop' });
            res.end();

            // Fire-and-forget token tracking
            if (uid && idToken && outputTokens > 0) {
              incrementTokenUsage(uid, idToken, outputTokens);
            }
            return;
          }

          let chunk;
          try { chunk = JSON.parse(raw); } catch { continue; }

          // Extract token from delta
          const choice = chunk.choices?.[0];
          if (choice) {
            const text = choice.delta?.content;
            if (typeof text === 'string' && text.length > 0) {
              outputTokens += 1; // approximate; overwritten by usage field if present
              sseEvent(res, 'content_block_delta', {
                type: 'content_block_delta', index: 0,
                delta: { type: 'text_delta', text }
              });
            }

            // Some providers include finish_reason: stop
            if (choice.finish_reason === 'stop' && chunk.usage) {
              outputTokens = chunk.usage.completion_tokens || outputTokens;
            }
          }

          // Top-level usage (some OpenRouter models send it here)
          if (chunk.usage?.completion_tokens) {
            outputTokens = chunk.usage.completion_tokens;
          }
        }
      }
    }

    // If we exit the loop without hitting [DONE] (shouldn't happen, but be safe)
    sseEvent(res, 'content_block_stop', { type: 'content_block_stop', index: 0 });
    sseEvent(res, 'message_delta', {
      type: 'message_delta',
      delta: { stop_reason: 'end_turn', stop_sequence: null },
      usage: { output_tokens: outputTokens }
    });
    sseEvent(res, 'message_stop', { type: 'message_stop' });
    res.end();

    if (uid && idToken && outputTokens > 0) {
      incrementTokenUsage(uid, idToken, outputTokens);
    }

  } catch (e) {
    // Best-effort: emit error as a text delta then close
    try {
      sseEvent(res, 'content_block_delta', {
        type: 'content_block_delta', index: 0,
        delta: { type: 'text_delta', text: `⚠️ Streaming error: ${e.message}` }
      });
      sseEvent(res, 'content_block_stop', { type: 'content_block_stop', index: 0 });
      sseEvent(res, 'message_delta', {
        type: 'message_delta',
        delta: { stop_reason: 'end_turn', stop_sequence: null },
        usage: { output_tokens: outputTokens }
      });
      sseEvent(res, 'message_stop', { type: 'message_stop' });
    } catch (_) {}
    res.end();
  }
}

// ─── MAIN HANDLER ───

export default async function handler(req, res) {
  if (req.method === 'GET') return res.status(200).json({ version: 'v3-openrouter-only', gemini: false });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // ─── FIREBASE TOKEN VALIDATION (SECURITY-CRITICAL) ───
  const idToken = (req.headers['x-firebase-token'] || '').trim();
  const headerUid = (req.headers['x-user-uid'] || '').trim();

  // Validate token first (rejects all unauthenticated requests)
  if (!idToken) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Firebase authentication token required in x-firebase-token header',
      authenticated: false
    });
  }

  // Verify token signature and claims — DO NOT TRUST headerUid
  const tokenValidation = await validateFirebaseToken(idToken);
  if (!tokenValidation.valid) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: tokenValidation.error,
      authenticated: false
    });
  }

  // Extract uid from validated token, not from header
  const uid = tokenValidation.uid;
  if (!uid) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Token does not contain valid uid claim',
      authenticated: false
    });
  }

  // Cross-check: if headerUid was provided, it must match the token uid
  // (optional security layer for debugging)
  if (headerUid && headerUid !== uid) {
    console.warn(`Security warning: x-user-uid mismatch. Header: ${headerUid}, Token: ${uid}`);
    // Don't fail here — use token uid as source of truth
  }

  // Now check usage limits (token is valid)
  if (uid && idToken) {
    const userData = await getFirestoreUser(uid, idToken);
    if (userData) {
      const limit = PLAN_TOKEN_LIMITS[userData.plan] || PLAN_TOKEN_LIMITS.starter;
      if (userData.tokenUsage >= limit) {
        return res.status(429).json({
          type: 'message', role: 'assistant',
          content: [{ type: 'text', text: `⚡ Límite de tokens alcanzado para tu plan **${userData.plan}**. Actualiza tu plan en Planes & Billing.` }],
          stop_reason: 'end_turn', limitReached: true,
        });
      }
    }
  }

  const body = req.body;
  const modelRaw = smartRoute(body);

  const key = process.env.OPENROUTER_API_KEY || process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'No API key configured' });

  const messages = anthropicToOpenAI(body);
  const tools = body.tools?.length ? anthropicToolsToOpenAI(body.tools) : undefined;

  // ─── STREAMING PATH ───
  // Activate when x-stream: 1 header OR ?stream=1 query param
  // Skip if tools are present (tool-use requires JSON response)
  const wantsStream = req.headers['x-stream'] === '1' || req.query?.stream === '1';
  if (wantsStream && !tools?.length) {
    return handleStreaming(req, res, body, modelRaw, messages, key, uid, idToken);
  }

  // ─── NON-STREAMING PATH (unchanged) ───

  const orBody = {
    model: modelRaw,
    max_tokens: body.max_tokens || 4096,
    messages,
    ...(tools ? { tools, tool_choice: 'auto' } : {}),
  };

  try {
    const resp = await fetch(OR_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://victor-ia-brain-tracker.vercel.app',
        'X-Title': 'Victor IA Brain Tracker',
      },
      body: JSON.stringify(orBody),
    });

    const data = await resp.json();

    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error?.message || '');
      // Fallback: Codex fails → Claude Sonnet; other models fail → Haiku
      const shouldFallback = /can only afford|credits|not found|404|model.*unavailable|no.*endpoints/i.test(errMsg);
      if (shouldFallback) {
        const fbModel = modelRaw === CODEX_MODEL
          ? 'anthropic/claude-sonnet-4-6'   // Codex falla → Sonnet (mismo nivel de calidad para código)
          : 'anthropic/claude-haiku-4-5';   // Otros → Haiku
        const fr = await fetch(OR_URL, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://victor-ia-brain-tracker.vercel.app',
            'X-Title': 'Victor IA Brain Tracker',
          },
          body: JSON.stringify({ model: fbModel, max_tokens: body.max_tokens || 4096, messages: messages.slice(-6) }),
        });
        const fd = await fr.json();
        if (!fd.error) return res.status(200).json(openAIToAnthropic(fd));
      }
      return res.status(200).json({
        type: 'message', role: 'assistant',
        content: [{ type: 'text', text: `⚠️ ${errMsg}` }],
        stop_reason: 'end_turn',
      });
    }

    if (uid && idToken && data.usage) {
      const total = (data.usage.prompt_tokens || 0) + (data.usage.completion_tokens || 0);
      if (total > 0) incrementTokenUsage(uid, idToken, total);
    }

    return res.status(200).json(openAIToAnthropic(data));
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
