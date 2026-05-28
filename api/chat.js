// Proxy: Browser → Vercel → OpenRouter (Claude/others)
// Gemini directo eliminado permanentemente — thought_signature bug irresoluble

export const config = { maxDuration: 60 };

const OR_URL = 'https://openrouter.ai/api/v1/chat/completions';
const FB_URL = 'https://firestore.googleapis.com/v1/projects/victor-ia-tracker/databases/(default)/documents';
const CODEX_MODEL = 'openai/gpt-4.1';

const PLAN_TOKEN_LIMITS = {
  starter: 100000, pro: 1000000, agency: 5000000, enterprise: 99999999
};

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

  const idToken = (req.headers['x-firebase-token'] || '').trim();
  const uid = (req.headers['x-user-uid'] || '').trim();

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
