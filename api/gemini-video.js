// Proxy: Browser → Vercel → Google AI (Gemini Veo video generation)
// Requires GEMINI_API_KEY env var (get from aistudio.google.com)

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return res.status(200).json({
      error: 'GEMINI_API_KEY no configurado. Ve a aistudio.google.com → Get API Key, luego Vercel → Settings → Environment Variables.',
      hint: 'key_missing'
    });
  }

  const { action, prompt, duration, aspect_ratio, job_id, model } = req.body;

  // Veo 3 is preview; Veo 2 is GA
  const modelId = model === 'veo3'
    ? 'veo-3.0-generate-preview-0501'
    : 'veo-2.0-generate-001';

  // ─── GENERATE ───
  if (action === 'generate') {
    if (!prompt) return res.status(400).json({ error: 'prompt requerido' });
    try {
      const dur = Math.min(Math.max(parseInt(duration) || 8, 5), 8);
      const ar = aspect_ratio || '16:9';

      const r = await fetch(`${BASE}/models/${modelId}:predictLongRunning?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: {
            aspectRatio: ar,
            durationSeconds: dur,
            sampleCount: 1,
            personGeneration: 'allow_adult'
          }
        })
      });

      const d = await r.json();
      if (d.error) {
        return res.status(200).json({ error: d.error.message || JSON.stringify(d.error).slice(0, 200) });
      }
      if (!d.name) {
        return res.status(200).json({ error: 'Sin operation name en respuesta: ' + JSON.stringify(d).slice(0, 200) });
      }
      return res.status(200).json({ success: true, job_id: d.name });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  // ─── STATUS ───
  if (action === 'status') {
    if (!job_id) return res.status(400).json({ error: 'job_id requerido' });
    try {
      // job_id is the operation name (e.g. "operations/abc123")
      const opPath = job_id.startsWith('operations/') ? job_id : `operations/${job_id}`;
      const r = await fetch(`${BASE}/${opPath}?key=${key}`);
      const d = await r.json();

      if (d.error) return res.status(200).json({ error: d.error.message || JSON.stringify(d.error) });
      if (!d.done) return res.status(200).json({ done: false, status: 'processing' });

      // Extract video URL from response
      const samples = d.response?.generateVideoResponse?.generatedSamples || [];
      const videoUri = samples[0]?.video?.uri;

      if (videoUri) {
        // URI may need the key appended to be accessible
        const url = videoUri.includes('?') ? videoUri + '&key=' + key : videoUri + '?key=' + key;
        return res.status(200).json({ done: true, video_url: url });
      }

      // If no URI but done, check for error
      const err = d.response?.generateVideoResponse?.raiMediaFilteredReasons;
      if (err?.length) return res.status(200).json({ done: true, error: 'Filtrado por seguridad: ' + err.join(', ') });

      return res.status(200).json({ done: true, error: 'Video generado pero URL no disponible. Respuesta: ' + JSON.stringify(d.response).slice(0, 200) });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  return res.status(400).json({ error: 'action debe ser "generate" o "status"' });
}
