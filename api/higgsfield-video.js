// Higgsfield — video proxy via direct REST API (fnf.higgsfield.ai)

export const config = { maxDuration: 60 };

const API_BASE = 'https://fnf.higgsfield.ai';
const REFRESH_URL = 'https://fnf-device-auth.higgsfield.ai/refresh';

// Module-level token cache — survives warm invocations
let _tok = {
  access:   (process.env.HIGGSFIELD_TOKEN || process.env.HIGGSFIELD_API_KEY || '').trim(),
  refresh:  (process.env.HIGGSFIELD_REFRESH_TOKEN || '').trim(),
  refreshing: false,
  probeAt:  0, // epoch ms of last successful probe — skip re-probe within 55s
};

async function getFreshToken() {
  const now = Date.now();
  // Skip probe if we validated the token recently
  if (_tok.access && now - _tok.probeAt < 55000) return _tok.access;
  if (_tok.access) {
    const probe = await fetch(`${API_BASE}/workspaces`, {
      headers: { 'Authorization': `Bearer ${_tok.access}` },
    }).catch(() => null);
    if (probe?.ok) { _tok.probeAt = now; return _tok.access; }
  }
  // Auto-refresh with retry — up to 3 attempts (3s, 6s backoff)
  if (!_tok.refresh || _tok.refreshing) return _tok.access || null;
  _tok.refreshing = true;
  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt > 0) await new Promise(r => setTimeout(r, attempt * 3000));
      try {
        const r = await fetch(REFRESH_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: _tok.refresh }),
        });
        if (r.ok) {
          const d = await r.json();
          _tok.access  = d.access_token;
          _tok.refresh = d.refresh_token || _tok.refresh;
          _tok.probeAt = Date.now();
          return _tok.access;
        }
      } catch {}
    }
  } finally { _tok.refreshing = false; }
  return _tok.access || null;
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

// apiReqAuto: auto-refresh once on 401
async function apiReqAuto(method, path, body) {
  let tok = await getFreshToken();
  if (!tok) return { error: 'TOKEN_EXPIRED', _status: 503 };
  let d = await apiReq(tok, method, path, body);
  if (d._status === 401 && _tok.refresh) {
    // Force refresh
    _tok.access = '';
    tok = await getFreshToken();
    if (tok) d = await apiReq(tok, method, path, body);
  }
  return d;
}

const VIDEO_MODEL_MAP = {
  seedance: 'seedance_2_0', seedance_2_0: 'seedance_2_0',
  kling: 'kling3_0', kling3: 'kling3_0', kling3_0: 'kling3_0',
  grok: 'grok_video', grok_video: 'grok_video',
  marketing: 'marketing_studio_video', marketing_studio_video: 'marketing_studio_video',
  wan: 'wan2_7', wan2_7: 'wan2_7',
};

// Max duration per model (seconds) — exceeding these causes backend failures
const MODEL_MAX_DUR = {
  seedance_2_0: 10, seedance_1_5: 10,
  kling3_0: 10, wan2_7: 8, grok_video: 8,
  marketing_studio_video: 15,
  cinematic_studio_video_v2: 10,
};

function selectVideoModel(prompt = '', model = '') {
  if (model && model !== 'auto') return VIDEO_MODEL_MAP[model] || model;
  const p = (prompt || '').toLowerCase();
  if (/marketing|ads|publicidad|tiktok|reels|comercial|anuncio|instagram/.test(p)) return 'marketing_studio_video';
  if (/personaje|character|actor|gente|people|motion transfer/.test(p)) return 'kling3_0';
  if (/grok|texto.a.video|text.to.video|creativo libre/.test(p)) return 'grok_video';
  return 'seedance_2_0';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const {
    action, prompt, model = 'auto',
    duration = 8, aspectRatio = '16:9', jobId,
    shots, style_lock, startFrame, endFrame, refVideo, audioRef,
  } = req.body;

  // ─── STATUS ───
  if (action === 'status') {
    if (!jobId) return res.status(400).json({ error: 'jobId requerido' });
    try {
      const d = await apiReqAuto('GET', `/agents/jobs/${jobId}`);
      if (d.error) return res.status(200).json({ done: false, error: d.error });
      const status = d.status || '';
      if (status === 'completed') {
        const url = d.result_url || d.min_result_url;
        if (url) return res.status(200).json({ done: true, videoUrl: url, jobId });
      }
      if (status === 'failed') return res.status(200).json({ done: false, error: 'Generación fallida' });
      return res.status(200).json({ done: false, status, jobId, poll_after_seconds: 10 });
    } catch (e) { return res.status(200).json({ done: false, error: e.message }); }
  }

  // ─── GENERATE ───
  if (!prompt && (!shots || !shots.length)) return res.status(400).json({ error: 'prompt requerido' });

  const modelId = selectVideoModel(prompt || '', model);
  const maxDur = MODEL_MAX_DUR[modelId] || 10;
  const requestedDur = Math.min(Math.max(parseInt(duration) || 8, 1), 300);

  // Multi-shot: user-provided shots array takes priority
  if (shots && Array.isArray(shots) && shots.length > 1) {
    const finalPrompt = style_lock
      ? `${style_lock}. Sequence: ${shots.map(s => s.prompt || s).join(' → ')}`
      : shots.map(s => s.prompt || s).join(' → ');
    const finalDur = Math.min(15, maxDur * shots.length);
    const params = { prompt: finalPrompt, aspect_ratio: aspectRatio, duration: finalDur };
    const MAX_B64 = 800000;
    if (startFrame && startFrame.length <= MAX_B64) params.start_image_url = startFrame;
    try {
      const d = await apiReqAuto('POST', '/agents/jobs', { job_set_type: modelId, params });
      if (d.error) return res.status(200).json({ error: d.error });
      const jid = Array.isArray(d) ? d[0] : (typeof d === 'string' ? d : (d.id || d.job_id || d.jobId));
      if (!jid) return res.status(200).json({ error: 'Sin jobId', raw: JSON.stringify(d).slice(0, 200) });
      return res.status(200).json({ jobId: jid, status: 'pending', model: modelId, multi_shot: true, shots: shots.length });
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  // Single shot: auto-split if requested duration exceeds model max
  const basePrompt = style_lock ? `${style_lock}. ${prompt}` : (prompt || '');
  const MAX_B64 = 800000;

  if (requestedDur <= maxDur) {
    // Duration fits — single job
    const params = { prompt: basePrompt, aspect_ratio: aspectRatio, duration: requestedDur };
    if (startFrame && startFrame.length <= MAX_B64) params.start_image_url = startFrame;
    if (endFrame && endFrame.length <= MAX_B64)     params.end_image_url   = endFrame;
    if (refVideo && refVideo.length <= MAX_B64)     params.reference_video = refVideo;
    if (audioRef && audioRef.length <= MAX_B64)     params.audio_url       = audioRef;
    try {
      const d = await apiReqAuto('POST', '/agents/jobs', { job_set_type: modelId, params });
      if (d.error) {
        if (d._status === 429) return res.status(200).json({ error: 'Límite de jobs concurrentes alcanzado. Espera a que terminen los videos en proceso.' });
        return res.status(200).json({ error: d.error });
      }
      const jid = Array.isArray(d) ? d[0] : (typeof d === 'string' ? d : (d.id || d.job_id || d.jobId));
      if (!jid) return res.status(200).json({ error: 'Sin jobId', raw: JSON.stringify(d).slice(0, 200) });
      return res.status(200).json({ jobId: jid, status: 'pending', model: modelId, duration: requestedDur });
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  // Duration > model max — auto-split into sequential shots
  const numShots = Math.ceil(requestedDur / maxDur);
  // Distribute duration: all shots = maxDur except last = remainder (min 5s)
  const lastShotDur = Math.max(5, requestedDur - (numShots - 1) * maxDur);
  const shotDurs = Array.from({ length: numShots }, (_, i) => i === numShots - 1 ? lastShotDur : maxDur);

  const phases = ['establishing shot, slow push in', 'continuation, steady movement', 'mid-sequence, building tension', 'climax, peak energy', 'resolution, slow pull back'];
  const shotPrompts = Array.from({ length: numShots }, (_, i) => {
    const phase = phases[Math.min(i, phases.length - 1)];
    const link = i === 0
      ? `part 1 of ${numShots}, opening sequence`
      : `part ${i+1} of ${numShots}, direct visual continuation — same color grade, same lighting, same environment as part 1`;
    return `${basePrompt}, ${phase}, ${link}`;
  });

  // Submit segments SEQUENTIALLY with retry on 429
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const validJobs = [];
  let lastError = '';
  try {
    for (let i = 0; i < shotPrompts.length; i++) {
      const p = { prompt: shotPrompts[i], aspect_ratio: aspectRatio, duration: shotDurs[i] };
      if (i === 0 && startFrame && startFrame.length <= MAX_B64) p.start_image_url = startFrame;
      if (i === numShots - 1 && endFrame && endFrame.length <= MAX_B64) p.end_image_url = endFrame;
      if (audioRef && audioRef.length <= MAX_B64) p.audio_url = audioRef;

      let jid = null;
      for (let retry = 0; retry < 4; retry++) {
        if (retry > 0) await sleep(6000 * retry); // 6s, 12s, 18s backoff
        const d = await apiReqAuto('POST', '/agents/jobs', { job_set_type: modelId, params: p });
        if (d._status === 429) { lastError = 'rate_limit'; continue; }
        if (d.error) { lastError = d.error; break; }
        jid = Array.isArray(d) ? d[0] : (typeof d === 'string' ? d : (d.id || d.job_id || d.jobId));
        if (jid) break;
      }
      if (jid) validJobs.push(jid);
      if (i < shotPrompts.length - 1) await sleep(2000);
    }

    if (!validJobs.length) {
      const msg = lastError === 'rate_limit'
        ? 'Límite de jobs concurrentes alcanzado. Espera unos minutos a que terminen los videos anteriores.'
        : `No se pudieron crear los segmentos: ${lastError}`;
      return res.status(200).json({ error: msg });
    }
    return res.status(200).json({
      jobId: validJobs[0], jobIds: validJobs,
      status: 'pending', model: modelId,
      multi_shot: validJobs.length > 1, shots: validJobs.length,
      totalDuration: shotDurs.reduce((a,b)=>a+b,0), requestedDuration: requestedDur,
    });
  } catch (e) { return res.status(500).json({ error: e.message }); }
}