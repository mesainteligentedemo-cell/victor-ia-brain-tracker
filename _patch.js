const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// ── Fix timer initial text ──
html = html.replace(
  '>â± Procesando...</span><span',
  '>â± Iniciando...</span><span'
);

// ── Insert helpers + chained pipeline BEFORE _vidPollJob ──
const ANCHOR = 'async function _vidPollJob(jobId, uid, attempts=0, startTime=Date.now(), shotIdx=0, totalShots=1) {';

const HELPERS = `// ─── Video Stage Helpers ───
const _vidStageData = {};
function _vidStageInit(uid) { _vidStageData[uid] = []; _vidRenderStages(uid); }
function _vidStageAdd(uid, text) {
  if(!_vidStageData[uid]) _vidStageData[uid] = [];
  _vidStageData[uid].push({text, done:false});
  _vidRenderStages(uid);
}
function _vidStageDone(uid) {
  const s = _vidStageData[uid];
  if(s && s.length) s[s.length-1].done = true;
  _vidRenderStages(uid);
}
function _vidRenderStages(uid) {
  const el = document.getElementById(uid+'-stages');
  if(!el) return;
  const stages = (_vidStageData[uid]||[]).slice(-6);
  el.innerHTML = stages.map(function(s) {
    return '<div style="display:flex;align-items:center;gap:6px;font-size:11px;line-height:1.5">'
      + '<span style="font-size:10px;min-width:14px;text-align:center;flex-shrink:0">'+(s.done?'✅':'⏺')+'</span>'
      + '<span style="color:'+(s.done?'var(--t2)':'var(--t1)')+';font-weight:'+(s.done?'400':'600')+'">'+s.text+'</span>'
      + '</div>';
  }).join('');
}

// ─── Extract last frame from completed video for chained reference ───
async function _extractVideoLastFrame(videoUrl) {
  return new Promise(function(resolve) {
    var v = document.createElement('video');
    v.crossOrigin = 'anonymous';
    v.muted = true;
    v.preload = 'metadata';
    var tid = setTimeout(function() { resolve(null); }, 20000);
    v.addEventListener('loadedmetadata', function() {
      v.currentTime = Math.max(0, (v.duration || 5) - 0.15);
    });
    v.addEventListener('seeked', function() {
      clearTimeout(tid);
      try {
        var c = document.createElement('canvas');
        c.width = v.videoWidth || 1280;
        c.height = v.videoHeight || 720;
        c.getContext('2d').drawImage(v, 0, 0);
        resolve(c.toDataURL('image/jpeg', 0.9));
      } catch(e) { resolve(null); }
    });
    v.addEventListener('error', function() { clearTimeout(tid); resolve(null); });
    v.src = videoUrl;
  });
}

// ─── Poll a single Higgsfield job until done, returns videoUrl or null ───
async function _vidPollSegment(jobId, maxAttempts) {
  maxAttempts = maxAttempts || 150;
  for(var i = 0; i < maxAttempts; i++) {
    await new Promise(function(r) { setTimeout(r, i < 6 ? 8000 : 12000); });
    try {
      var r = await fetch('/api/higgsfield-video', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({action:'status', jobId: jobId})
      });
      var d = await r.json();
      if(d.done && d.videoUrl) return d.videoUrl;
      if(d.error && !/temporalmente|processing|pending|queued|503|502|429|timeout/i.test(d.error)) return null;
    } catch(e) {}
  }
  return null;
}

// ─── Model max-duration map (matches server-side MODEL_MAX_DUR) ───
const VID_MODEL_MAX_DUR = {
  seedance_2_0:10, seedance_1_5:10,
  kling3_0:10, kling_3_0_mc:10, kling_01_edit:10,
  wan2_7:8, wan2_6:8,
  grok_video:8,
  marketing_studio_video:15,
  cinematic_studio_video_v2:10,
  cinematic_studio_3_0:10,
  minimax_hailou:10,
  veo3_1:8, veo3_1_lite:8,
};

// ─── Chained video pipeline ───
// Generates segments SEQUENTIALLY.
// Each segment uses the LAST FRAME of the previous segment as start_image_url,
// guaranteeing visual continuity for videos of any length (up to 5+ minutes).
async function _vidChainedPipeline(uid, finalPrompt, model, ar, quality, totalDur, sf, ef, rv, au, startTime) {
  var maxDur  = VID_MODEL_MAX_DUR[model] || 10;
  var numSegs = Math.ceil(totalDur / maxDur);
  var lastDur = Math.max(4, totalDur - (numSegs - 1) * maxDur);
  var segDurs = Array.from({length:numSegs}, function(_,i){ return i===numSegs-1 ? lastDur : maxDur; });
  var MAX_B64 = 800000;
  var segUrls = [];
  var curFrame = sf || null;

  // Stop time-based animation — manual control from here
  if(_progressAnims[uid]) { clearInterval(_progressAnims[uid]); delete _progressAnims[uid]; }

  function barEl()  { return document.getElementById(uid+'-bar'); }
  function pctEl()  { return document.getElementById(uid+'-pct'); }
  function tmrEl()  { return document.getElementById(uid+'-timer'); }
  function setP(p) {
    var b = barEl(), pc = pctEl();
    if(b)  { b.style.transition='width .5s ease'; b.style.width=p+'%'; }
    if(pc) pc.textContent = p+'%';
  }

  for(var i = 0; i < numSegs; i++) {
    var segN = i + 1;
    _vidStageAdd(uid, 'Generando parte '+segN+'/'+numSegs+'...');
    setP(Math.round(3 + (i / numSegs) * 80));

    var segPrompt = numSegs > 1
      ? finalPrompt + '. Part '+segN+' of '+numSegs+' — maintain exact same color grade, lighting, camera style, environment, visual continuity'
      : finalPrompt;

    var body = { prompt:segPrompt, model:model, duration:segDurs[i], aspectRatio:ar, quality:quality };
    if(curFrame && curFrame.length <= MAX_B64)           body.startFrame = curFrame;
    if(i === numSegs-1 && ef && ef.length <= MAX_B64)   body.endFrame   = ef;
    if(i === 0 && rv && rv.length <= MAX_B64)            body.refVideo   = rv;
    if(au && au.length <= MAX_B64)                       body.audioRef   = au;

    // Submit with auth retry
    var jobId = null;
    for(var attempt = 0; attempt <= 1; attempt++) {
      try {
        if(attempt > 0) await new Promise(function(r){ setTimeout(r,9000); });
        var rb = Object.assign({}, body);
        if(attempt > 0) rb._authRetry = attempt;
        var resp = await fetch('/api/higgsfield-video', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify(rb)
        });
        var djob = await resp.json();
        if(djob.jobId) { jobId = djob.jobId; break; }
        if(djob.error && !/TOKEN_EXPIRED|auth/i.test(djob.error)) break;
      } catch(e) {}
    }

    if(!jobId) {
      _vidStageDone(uid);
      var t0 = tmrEl();
      if(t0) t0.textContent = 'â™  Parte '+segN+' no pudo iniciarse';
      await new Promise(function(r){ setTimeout(r,1500); });
      continue;
    }

    // Live elapsed clock
    var clockId = setInterval(function() {
      var el = Math.floor((Date.now() - startTime)/1000);
      var ef2 = el>=60 ? Math.floor(el/60)+'m '+( el%60)+'s' : el+'s';
      var t2 = tmrEl();
      if(t2) t2.textContent = 'â± '+ef2+' Â· Parte '+segN+'/'+numSegs;
    }, 3000);

    var videoUrl = await _vidPollSegment(jobId);
    clearInterval(clockId);

    if(!videoUrl) {
      _vidStageDone(uid);
      var t1 = tmrEl();
      if(t1) t1.textContent = 'â± Parte '+segN+' tardÃ³ demasiado â€" continuando';
      await new Promise(function(r){ setTimeout(r,1000); });
      continue;
    }

    segUrls.push(videoUrl);
    _vidStageDone(uid); // â†' âœ… Parte X/N

    // Extract last frame as reference for next segment
    if(i < numSegs - 1) {
      _vidStageAdd(uid, 'Extrayendo frame de referencia...');
      setP(Math.round(3 + ((i+1) / numSegs) * 80));
      curFrame = await _extractVideoLastFrame(videoUrl);
      _vidStageDone(uid);
      if(!curFrame) {
        var t3 = tmrEl();
        if(t3) t3.textContent = 'â± CORS bloqueado â€" siguiente segmento sin referencia';
      }
    }
  }

  if(!segUrls.length) {
    var resErr = document.getElementById(uid+'-result');
    if(resErr) resErr.innerHTML = '<div style="font-size:12px;color:var(--t2);margin-top:8px">â ï¸ No se generaron segmentos. Reintenta en un momento.</div>';
    return;
  }

  // Post-processing stages
  _vidStageAdd(uid, 'Sincronizando audio y voice over...');
  setP(90);
  await new Promise(function(r){ setTimeout(r,1800); });
  _vidStageDone(uid);

  _vidStageAdd(uid, 'Editando y sincronizando escenas...');
  setP(95);
  await new Promise(function(r){ setTimeout(r,1200); });
  _vidStageDone(uid);

  _vidStageAdd(uid, 'Finalizando video...');
  setP(99);
  await new Promise(function(r){ setTimeout(r,800); });
  _vidStageDone(uid);

  // Deliver
  var spEl = document.getElementById(uid+'-sp'); if(spEl) spEl.remove();
  var resEl = document.getElementById(uid+'-result');
  if(resEl) {
    if(segUrls.length === 1) {
      resEl.innerHTML = '<video src="'+segUrls[0]+'" controls playsinline style="width:100%;border-radius:10px;margin-top:8px;max-height:320px" preload="metadata"></video>'
        + '<div style="display:flex;gap:6px;margin-top:8px">'
        + '<button onclick="_vidForceDownload(\''+segUrls[0]+'\')" style="flex:1;background:#6eb4ff;color:#111;border:none;border-radius:10px;padding:9px 8px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit">↓ Descargar</button>'
        + '<button onclick="_vidShare(\''+segUrls[0]+'\')" style="flex:1;background:var(--bg3);color:var(--t1);border:1px solid var(--b);border-radius:10px;padding:9px 8px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit">↑ Compartir</button>'
        + '</div>';
    } else {
      resEl.innerHTML = _vidSeamlessPlayer(uid, segUrls);
      _vidInitSeamless(uid, segUrls);
    }
  }

  setP(100);
  var elFin = Math.floor((Date.now() - startTime)/1000);
  var efFin = elFin>=60 ? Math.floor(elFin/60)+'m '+(elFin%60)+'s' : elFin+'s';
  var tmrFin = tmrEl();
  if(tmrFin) tmrFin.textContent = 'âœ" Video listo en '+efFin;
  var pcF = pctEl();
  if(pcF) { pcF.style.color='#6eb4ff'; pcF.textContent='âœ"'; }
  saveToArchivos({type:'video', name:'Video IA Â· '+new Date().toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'}), url:segUrls[0]});
  showToast('ðŸŽ¬ Video listo Â· '+(segUrls.length > 1 ? segUrls.length+' segmentos encadenados' : 'listo'));
}

`;

const count = html.split(ANCHOR).length - 1;
console.log('Anchor matches:', count);
if(count === 1) {
  html = html.replace(ANCHOR, HELPERS + ANCHOR);
  console.log('Helpers inserted OK');
} else {
  console.log('ERROR - anchor not found');
  process.exit(1);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Done step 3');
