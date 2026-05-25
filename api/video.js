// Google Veo — Video generation direct via Gemini API
// Veo 3 primary · Veo 2 fallback · polling-based (videos take 30-90s)

export const config = { maxDuration: 60 };

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

const MODEL_MAP = {
  'veo3':      'veo-3.0-generate-preview',
  'veo2':      'veo-2.0-generate-001',
  'veo3-lite': 'veo-3.0-generate-preview', // same endpoint, lite is a param
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY no configurado' });

  const { action, prompt, model = 'veo3', duration = 8, aspectRatio = '16:9', jobId } = req.body;

  // ─── STATUS CHECK ───
  if (action === 'status') {
    if (!jobId) return res.status(400).json({ error: 'jobId requerido' });
    try {
      const r = await fetch(`${BASE}/${jobId}?key=${key}`);
      const d = await r.json();
      if (d.error) return res.status(200).json({ done: false, error: d.error.message });
      if (!d.done) return res.status(200).json({ done: false, metadata: d.metadata });
      const samples = d.response?.generateVideoResponse?.generatedSamples || [];
      const uri = samples[0]?.video?.uri || samples[0]?.video?.url || '';
      return res.status(200).json({ done: true, videoUrl: uri, samples });
    } catch (e) {
      return res.status(200).json({ done: false, error: e.message });
    }
  }

  // ─── GENERATE ───
  if (!prompt) return res.status(400).json({ error: 'prompt requerido' });

  const modelId = MODEL_MAP[model] || MODEL_MAP['veo3'];

  const body = {
    prompt: { text: prompt },
    generationConfig: {
      durationSeconds: Math.min(Math.max(duration, 4), 16),
      aspectRatio,
    },
  };

  try {
    const r = await fetch(`${BASE}/models/${modelId}:generateVideo?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const d = await r.json();
    if (d.error) {
      return res.status(200).json({ error: d.error.message || 'Error en Veo' });
    }
    // Returns operation name for polling
    return res.status(200).json({ jobId: d.name, status: 'pending', model: modelId });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
