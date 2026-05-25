// Antigravity 2.0 — Multi-Agent parallel execution
// Primary: Google Antigravity API (antigravity-preview-05-2026)
// Fallback: parallel Gemini 3.5 Flash calls per agent

export const config = { maxDuration: 60 };

const GEM_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const AG_URL  = 'https://generativelanguage.googleapis.com/v1beta/interactions';

// ─── ANTIGRAVITY DIRECT ───
async function callAntigravity(task, agentRole, key) {
  const r = await fetch(AG_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20',
    },
    body: JSON.stringify({
      agent: 'antigravity-preview-05-2026',
      messages: [{ role: 'user', parts: [{ text: `[ROL: ${agentRole.name}]\n\n${task}` }] }],
    }),
  });
  return r.json();
}

// ─── GEMINI FALLBACK (per-agent persona) ───
async function callGeminiAgent(task, agentRole, key) {
  const r = await fetch(`${GEM_URL}/gemini-3.5-flash:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: agentRole.sys }] },
      contents: [{ role: 'user', parts: [{ text: task }] }],
      generationConfig: { maxOutputTokens: 2048, temperature: 0.9 },
    }),
  });
  const d = await r.json();
  if (d.error) throw new Error(d.error.message);
  return d.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY no configurado' });

  const { task, agents } = req.body;
  if (!task || !agents?.length) return res.status(400).json({ error: 'task y agents requeridos' });

  // Try Antigravity first for the first agent (to detect quota)
  let useAntigravity = false;
  try {
    const probe = await callAntigravity(task, agents[0], key);
    if (!probe.error && !probe.message?.includes('quota')) useAntigravity = true;
  } catch {}

  // Run all agents in parallel
  const results = await Promise.allSettled(
    agents.map(async (agent) => {
      let text = '';
      if (useAntigravity) {
        try {
          const d = await callAntigravity(task, agent, key);
          const parts = d.candidates?.[0]?.content?.parts || d.messages?.[0]?.parts || [];
          text = parts.map(p => p.text || '').join('') || d.text || '';
        } catch {}
      }
      if (!text) {
        text = await callGeminiAgent(task, agent, key);
      }
      return { id: agent.id, icon: agent.icon, name: agent.name, text };
    })
  );

  const output = results.map((r, i) => {
    if (r.status === 'fulfilled') return r.value;
    return { id: agents[i].id, icon: agents[i].icon, name: agents[i].name,
      text: `⚠️ Error: ${r.reason?.message || 'sin respuesta'}` };
  });

  return res.status(200).json({ results: output, engine: useAntigravity ? 'antigravity' : 'gemini-parallel' });
}
