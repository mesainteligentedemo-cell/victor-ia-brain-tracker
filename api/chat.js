// Proxy: Browser → Vercel → Google Gemini (direct) | OpenRouter (Claude/others)
// Gemini 3.5 Flash as default — images via Nano Banana 2, text via Gemini direct

export const config = { maxDuration: 60 };

const OR_URL = 'https://openrouter.ai/api/v1/chat/completions';
const GEM_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const FB_URL = 'https://firestore.googleapis.com/v1/projects/victor-ia-tracker/databases/(default)/documents';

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

// ─── OPENROUTER TRANSLATION (Anthropic ↔ OpenAI) ───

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

// ─── GEMINI DIRECT TRANSLATION (Anthropic ↔ Gemini) ───

function anthropicToGemini(body) {
  // Build tool-use-id → function-name map from history
  const toolNameMap = {};
  for (const m of body.messages || []) {
    if (m.role === 'assistant' && Array.isArray(m.content)) {
      for (const p of m.content) {
        if (p.type === 'tool_use') toolNameMap[p.id] = p.name;
      }
    }
  }

  const contents = [];
  for (const m of body.messages || []) {
    const role = m.role === 'assistant' ? 'model' : 'user';
    const parts = [];

    if (typeof m.content === 'string') {
      parts.push({ text: m.content });
    } else if (Array.isArray(m.content)) {
      for (const p of m.content) {
        if (p.type === 'thinking') {
          // Restore Gemini thought parts (required for thought_signature chain integrity)
          parts.push({ text: p.thinking, thought: true });
        } else if (p.type === 'text') {
          parts.push({ text: p.text });
        } else if (p.type === 'tool_use') {
          const fc = { name: p.name, args: p.input || {} };
          // Restore thought_signature — Gemini requires this when tool calls are in history
          if (p.thought_signature) fc.thought_signature = p.thought_signature;
          parts.push({ functionCall: fc });
        } else if (p.type === 'tool_result') {
          const fnName = toolNameMap[p.tool_use_id] || p.tool_use_id;
          const resultVal = typeof p.content === 'string' ? p.content : JSON.stringify(p.content);
          parts.push({ functionResponse: { name: fnName, response: { result: resultVal } } });
        } else if (p.type === 'image') {
          parts.push({ inlineData: { mimeType: p.source.media_type, data: p.source.data } });
        }
      }
    }

    if (parts.length) contents.push({ role, parts });
  }

  const systemInstruction = body.system
    ? { parts: [{ text: body.system }] }
    : undefined;

  return { contents, systemInstruction };
}

function geminiToAnthropic(data, modelRaw) {
  const candidate = data.candidates?.[0];
  if (!candidate) return {
    type: 'message', role: 'assistant',
    content: [{ type: 'text', text: data.error?.message || 'Sin respuesta de Gemini' }],
    stop_reason: 'end_turn',
  };

  const parts = candidate.content?.parts || [];
  const content = [];
  for (const p of parts) {
    // Gemini thinking parts — preserve as Anthropic-style thinking blocks for round-trip fidelity
    if (p.thought && p.text) {
      content.push({ type: 'thinking', thinking: p.text });
    } else if (p.text) {
      content.push({ type: 'text', text: p.text });
    }
    if (p.functionCall) {
      const tu = {
        type: 'tool_use',
        id: 'call_' + p.functionCall.name + '_' + Date.now(),
        name: p.functionCall.name,
        input: p.functionCall.args || {},
      };
      // thought_signature is required by Gemini when resending history — preserve it
      if (p.functionCall.thought_signature) tu.thought_signature = p.functionCall.thought_signature;
      content.push(tu);
    }
  }

  const hasTool = content.some(c => c.type === 'tool_use');
  const usage = data.usageMetadata || {};

  return {
    id: 'gemini-' + Date.now(),
    type: 'message',
    role: 'assistant',
    content: content.length ? content : [{ type: 'text', text: '' }],
    model: modelRaw,
    stop_reason: hasTool ? 'tool_use' : 'end_turn',
    usage: {
      input_tokens: usage.promptTokenCount || 0,
      output_tokens: usage.candidatesTokenCount || 0,
    },
  };
}

function anthropicToolsToGemini(tools = []) {
  return [{
    functionDeclarations: tools.map(t => ({
      name: t.name,
      description: t.description || '',
      parameters: t.input_schema || { type: 'object', properties: {} },
    })),
  }];
}

// ─── SMART MODEL ROUTER ───
// Priority: explicit model in request → keyword detection → default

const ROUTE_TABLE = {
  // Google direct (no OpenRouter markup)
  default:      'gemini-3.5-flash',
  fast:         'gemini-3.5-flash',
  pro:          'gemini-3.5-pro',
  // Via OpenRouter
  code:         'anthropic/claude-sonnet-4-6',
  writing:      'anthropic/claude-sonnet-4-6',
  bestReason:   'anthropic/claude-opus-4-7',
};

function smartRoute(body) {
  const requested = (body.model || '').trim();

  // 1. Explicit model from frontend (agent.model field) — honor it
  if (requested && requested !== 'auto') return requested;

  // 2. Keyword detection on latest user message
  const lastUser = [...(body.messages || [])].reverse().find(m => m.role === 'user');
  const userText = typeof lastUser?.content === 'string'
    ? lastUser.content
    : Array.isArray(lastUser?.content)
      ? lastUser.content.filter(p => p.type === 'text').map(p => p.text).join(' ')
      : '';
  const sys = (body.system || '').toLowerCase();
  const msg = userText.toLowerCase();

  // Long context (>4000 chars total) → Pro for bigger window
  const totalLen = (body.messages || []).reduce((n, m) => {
    const t = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
    return n + t.length;
  }, 0);
  if (totalLen > 8000) return ROUTE_TABLE.pro;

  // Code / web development
  if (/\b(html|css|javascript|typescript|python|sql|código|programar|función|componente|bug|api endpoint|script)\b/.test(msg) ||
      /diseñador web|automatizaciones|código/.test(sys))
    return ROUTE_TABLE.code;

  // Deep analysis / finance / SEO
  if (/\b(análisis|analiza|estrategia|auditoría|finanzas|p&l|roi|métricas|kpi|seo técnico|reporte detallado)\b/.test(msg) ||
      /cfo|seo specialist|deep learning/.test(sys))
    return ROUTE_TABLE.pro;

  // Writing / copy — Claude wins on nuanced writing
  if (/\b(propuesta|presentación|email de|carta|copy|copywriting|storytelling|discurso|redacta)\b/.test(msg) ||
      /copywriter/.test(sys))
    return ROUTE_TABLE.writing;

  // 3. Default: Gemini 3.5 Flash — fast, free, great for most tasks
  return ROUTE_TABLE.default;
}

// ─── MAIN HANDLER ───

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // ─── PLAN LIMIT CHECK ───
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

  // ─── GEMINI DIRECT PATH ───
  const isGemini = /^gemini-/.test(modelRaw);
  if (isGemini) {
    const gemKey = process.env.GEMINI_API_KEY;
    if (!gemKey) return res.status(500).json({ error: 'GEMINI_API_KEY no configurado' });

    const { contents, systemInstruction } = anthropicToGemini(body);
    const gemTools = body.tools?.length ? anthropicToolsToGemini(body.tools) : undefined;

    const gemBody = {
      contents,
      ...(systemInstruction ? { systemInstruction } : {}),
      ...(gemTools ? { tools: gemTools, toolConfig: { functionCallingConfig: { mode: 'AUTO' } } } : {}),
      generationConfig: {
        maxOutputTokens: body.max_tokens || 4096,
        temperature: 1.0,
      },
    };

    try {
      const resp = await fetch(`${GEM_URL}/${modelRaw}:generateContent?key=${gemKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gemBody),
      });

      const data = await resp.json();

      if (data.error) {
        return res.status(200).json({
          type: 'message', role: 'assistant',
          content: [{ type: 'text', text: `⚠️ Gemini: ${data.error.message}` }],
          stop_reason: 'end_turn',
        });
      }

      if (uid && idToken && data.usageMetadata) {
        const total = (data.usageMetadata.promptTokenCount || 0) + (data.usageMetadata.candidatesTokenCount || 0);
        if (total > 0) incrementTokenUsage(uid, idToken, total);
      }

      return res.status(200).json(geminiToAnthropic(data, modelRaw));
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  // ─── OPENROUTER PATH (Claude, GPT, etc.) ───
  const key = process.env.OPENROUTER_API_KEY || process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'No API key configured' });

  const model = modelRaw.includes('/') ? modelRaw : `anthropic/${modelRaw}`;
  const messages = anthropicToOpenAI(body);
  const tools = body.tools?.length ? anthropicToolsToOpenAI(body.tools) : undefined;

  const orBody = {
    model, max_tokens: body.max_tokens || 4096, messages,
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
      return res.status(200).json({
        type: 'message', role: 'assistant',
        content: [{ type: 'text', text: `⚠️ ${data.error.message}` }],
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
