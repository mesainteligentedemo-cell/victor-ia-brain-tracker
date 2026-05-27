// Higgsfield — direct REST API proxy (fnf.higgsfield.ai)
// Bypasses MCP to avoid OAuth token issues

export const config = { maxDuration: 60 };

const API_BASE = 'https://fnf.higgsfield.ai';

function getToken() {
  return (process.env.HIGGSFIELD_TOKEN || process.env.HIGGSFIELD_API_KEY || '').trim() || null;
}

async function apiReq(token, method, path, body) {
  const opts = {
    method,
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(`${API_BASE}${path}`, opts);
  const txt = await r.text();
  if (!r.ok) {
    let msg = txt;
    try { const j = JSON.parse(txt); msg = j.message || j.error || txt; } catch {}
    return { error: msg, _status: r.status };
  }
  try { return JSON.parse(txt); } catch { return { text: txt }; }
}

// model name → job_set_type mapping
const MODEL_MAP = {
  nano_banana_pro: 'nano_banana_2',
  nano_banana_2: 'nano_banana_2',
  nano_banana: 'nano_banana',
  soul_2: 'text2image_soul_v2',
  soul_cinematic: 'soul_cinematic',
  cinematic_studio_2_5: 'cinematic_studio_2_5',
  marketing_studio_image: 'marketing_studio_image',
  gpt_image_2: 'gpt_image_2',
  flux_2: 'flux_2',
  flux_kontext: 'flux_kontext',
  grok_image: 'grok_image',
  image_auto: 'image_auto',
};

function selectImageModel(prompt = '', model = '') {
  if (model && model !== 'auto') return MODEL_MAP[model] || model;
  const p = prompt.toLowerCase();
  if (/person|character|portrait|retrato|persona|gente|people|face|rostro/.test(p)) return 'text2image_soul_v2';
  if (/cinematic|film|movie|editorial|fotograf/.test(p)) return 'cinematic_studio_2_5';
  if (/marketing|ads|publicidad|social|tiktok|reels|banner|commercial/.test(p)) return 'marketing_studio_image';
  if (/logo|texto(?!\s*a)|text(?!\s*-to)|tipograf|lettering|letras/.test(p)) return 'gpt_image_2';
  if (/\bproduct\b|\bproducto\b|\brender\b/.test(p)) return 'flux_2';
  return 'nano_banana_2';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = getToken();
  if (!key) return res.status(200).json({ error: 'HIGGSFIELD_TOKEN no configurado en Vercel.' });

  const { action, tool, args = {}, prompt, model, aspectRatio = '1:1', jobId } = req.body;

  // ─── STATUS ───
  if (action === 'status') {
    if (!jobId) return res.status(400).json({ error: 'jobId requerido' });
    try {
      const d = await apiReq(key, 'GET', `/agents/jobs/${jobId}`);
      if (d.error) {
        if (d._status === 401) return res.status(200).json({ done: false, error: 'Token expirado — regenera token' });
        return res.status(200).json({ done: false, error: d.error });
      }
      const status = d.status || '';
      if (status === 'completed') {
        const url = d.result_url || d.min_result_url;
        if (url) return res.status(200).json({ done: true, imageUrl: url, jobId });
      }
      if (status === 'failed') return res.status(200).json({ done: false, error: 'Generación fallida' });
      return res.status(200).json({ done: false, status, jobId, poll_after_seconds: 5 });
    } catch (e) { return res.status(200).json({ done: false, error: e.message }); }
  }

  // ─── IMAGE GENERATE ───
  if (action === 'generate_image') {
    if (!prompt) return res.status(400).json({ error: 'prompt requerido' });
    const modelId = selectImageModel(prompt, model);
    try {
      const d = await apiReq(key, 'POST', '/agents/jobs', {
        job_set_type: modelId,
        params: { prompt, aspect_ratio: aspectRatio },
      });
      if (d.error) {
        if (d._status === 401) {
          // Token expired — try Google Imagen fallback
          const gkey = process.env.GOOGLE_API_KEY || process.env.GCLOUD_API_KEY || process.env.GEMINI_API_KEY || '';
          if (gkey) {
            try {
              const gr = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${gkey}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: aspectRatio || '1:1' } }),
              });
              const gd = await gr.json();
              const b64 = gd.predictions?.[0]?.bytesBase64Encoded;
              if (b64) return res.status(200).json({ imageUrl: `data:image/png;base64,${b64}`, done: true, model: 'google_imagen' });
            } catch {}
          }
        }
        return res.status(200).json({ error: d.error });
      }
      // d can be string, array of strings, or object
      const jid = Array.isArray(d) ? d[0] : (typeof d === 'string' ? d : (d.id || d.job_id || d.jobId));
      if (!jid) return res.status(200).json({ error: `Sin jobId. Raw: ${JSON.stringify(d).slice(0, 200)}` });
      return res.status(200).json({ jobId: jid, status: 'pending', model: modelId });
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  // ─── PASSTHROUGH (legacy MCP tool calls) ───
  if (!tool) return res.status(400).json({ error: 'Falta action o tool' });
  // For legacy tool calls, attempt best-effort mapping
  return res.status(200).json({ error: `Tool passthrough no disponible. Usa action: generate_image o status.` });
}
