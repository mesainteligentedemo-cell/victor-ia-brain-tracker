/* ============================================================================
   VICTOR IA — vi-track.js  v2  ·  Tracker universal de comportamiento
   Mide: tiempo por slug, clics (heatmap), scroll, recorrido, videos, revisitas.
   Sin dependencias. Envía a n8n /track.
   Uso:  <script defer src="https://.../vi-track.js" data-site="vtc-capacitacion"></script>
   Identidad de usuario (opcional):
     window.VI_TRACK_USER = { name:"Pablo", email:"p@...", emp:"001", dep:"Ventas" };
   ========================================================================== */
(function () {
  "use strict";
  if (window.__viTrackLoaded) return; window.__viTrackLoaded = true;

  // ---- config ----------------------------------------------------------
  var S = document.currentScript || {};
  var CFG = window.VI_TRACK || {};
  var COLLECTOR = CFG.collector || (S.dataset && S.dataset.collector) ||
                  "https://n8n.srv1013903.hstgr.cloud/webhook/track";
  var SITE = CFG.site || (S.dataset && S.dataset.site) || location.hostname;
  var FLUSH_MS = CFG.flushMs || 15000;
  var SESSION_GAP = 30 * 60 * 1000;

  // ---- utilidades ------------------------------------------------------
  function uid() { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  // visitor persistente
  var visitorId = get("vi_vid"); if (!visitorId) { visitorId = "v_" + uid(); set("vi_vid", visitorId); }
  // sesión con expiración
  var now = Date.now();
  var sid = sget("vi_sid"); var last = +sget("vi_sid_t") || 0;
  if (!sid || (now - last) > SESSION_GAP) { sid = "s_" + uid(); sset("vi_sid", sid); }
  sset("vi_sid_t", now);

  // ---- revisitas (array de {enter, exit}) ------------------------------
  var revisits = [];
  try { revisits = JSON.parse(sget("vi_revisits") || "[]"); } catch (e) {}
  var currentVisit = { enter: now, exit: null };
  revisits.push(currentVisit);
  function saveRevisits() { try { sset("vi_revisits", JSON.stringify(revisits.slice(-20))); } catch (e) {} }

  // ---- estado de la página actual --------------------------------------
  var page = { path: location.pathname + location.search, slug: location.pathname,
    title: document.title, ref: document.referrer || "",
    utm: (function(){ var p=new URLSearchParams(location.search),o={}; ["utm_source","utm_medium","utm_campaign"].forEach(function(k){if(p.get(k))o[k]=p.get(k);}); return o; })(),
    enter: now };
  var metrics = { activeMs: 0, maxScroll: 0, clicks: [], used: [] };
  var videoMetrics = {};
  var intents = [];
  var lastActive = now, isVisible = !document.hidden;

  // ---- tiempo activo ---------------------------------------------------
  function tickActive() {
    var t = Date.now();
    if (isVisible && (t - lastActive) < 30000) metrics.activeMs += (t - lastActive);
    lastActive = t;
  }
  ["mousemove","keydown","scroll","click","touchstart"].forEach(function(ev){
    window.addEventListener(ev, function(){ lastActive = Date.now(); }, { passive: true });
  });
  setInterval(tickActive, 1000);

  // ---- scroll depth ----------------------------------------------------
  window.addEventListener("scroll", function(){
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 100;
    if (pct > metrics.maxScroll) metrics.maxScroll = Math.min(100, pct);
  }, { passive: true });

  // ---- clics -----------------------------------------------------------
  function selectorOf(el) {
    if (!el || el === document) return "";
    if (el.id) return "#" + el.id;
    var path = [], n = el, d = 0;
    while (n && n.nodeType === 1 && d < 4) {
      var s = n.tagName.toLowerCase();
      if (n.className && typeof n.className === "string")
        s += "." + n.className.trim().split(/\s+/).slice(0, 2).join(".");
      path.unshift(s); n = n.parentElement; d++;
    }
    return path.join(" > ");
  }
  document.addEventListener("click", function(e){
    var el = e.target;
    var dw = document.documentElement.scrollWidth, dh = document.documentElement.scrollHeight;
    var c = { x:e.pageX, y:e.pageY,
      px: dw ? +(e.pageX/dw).toFixed(4) : 0, py: dh ? +(e.pageY/dh).toFixed(4) : 0,
      vw: window.innerWidth, vh: window.innerHeight,
      sel: selectorOf(el), txt: (el.innerText||el.value||el.alt||"").trim().slice(0,60),
      t: Date.now() - page.enter };
    metrics.clicks.push(c);
    var inter = el.closest("a,button,[role='button'],input,select,textarea,[data-track]");
    if (inter) metrics.used.push({ tag:inter.tagName.toLowerCase(), sel:selectorOf(inter),
      txt:(inter.innerText||inter.value||"").trim().slice(0,60), href:inter.getAttribute&&(inter.getAttribute("href")||""), t:c.t });
    detectIntent(el, inter);
  }, true);

  // ---- detección de intención de LEAD ----------------------------------
  function detectIntent(el, inter) {
    var href = (inter&&inter.getAttribute&&(inter.getAttribute("href")||""))||"";
    var txt = ((inter&&inter.innerText)||el.innerText||"").toLowerCase();
    var hit = null;
    if (/^mailto:/i.test(href)) hit={kind:"email_click",value:href};
    else if (/^tel:|^https?:\/\/(wa\.me|api\.whatsapp)/i.test(href)||/whatsapp/i.test(txt)) hit={kind:"whatsapp_tel",value:href||txt};
    else if (/calendly|cal\.com|agenda|book/i.test(href+txt)) hit={kind:"agenda_click",value:href};
    else if (/cotiz|presupuesto|contact|demo|empezar|comprar|contratar|quiero/i.test(txt)) hit={kind:"cta_click",value:txt.slice(0,40)};
    if (hit) { hit.t=Date.now()-page.enter; intents.push(hit); flush(true); }
  }

  // ---- formularios -----------------------------------------------------
  document.addEventListener("submit", function(e){
    var f = e.target, data = {};
    try { new FormData(f).forEach(function(v,k){ if(typeof v==="string"&&v.length<200) data[k]=v; }); } catch(e){}
    intents.push({kind:"form_submit",form:selectorOf(f),data:data,t:Date.now()-page.enter}); flush(true);
  }, true);

  // ---- VIDEO TRACKING --------------------------------------------------
  function trackVideo(v) {
    if (v.__viTracked) return; v.__viTracked = true;
    var vid = v.id || v.src || ("video_"+Object.keys(videoMetrics).length);
    var info = { id:vid, src:v.src||v.currentSrc||"", title:v.title||v.dataset.title||vid,
      watchedMs:0, plays:0, pauses:0, completed:false, maxPct:0, segments:[], started:0 };
    videoMetrics[vid] = info;
    v.addEventListener("play", function(){
      info.plays++; info.started = Date.now();
    });
    v.addEventListener("pause", function(){
      if (info.started) { info.watchedMs += Date.now()-info.started; info.started=0; }
      info.pauses++;
      // guardar segmento
      if (v.currentTime) info.segments.push({ at: Math.round(v.currentTime), action:"pause" });
    });
    v.addEventListener("ended", function(){
      if (info.started) { info.watchedMs += Date.now()-info.started; info.started=0; }
      info.completed = true;
      var dur = v.duration||1;
      info.maxPct = Math.round((v.currentTime/dur)*100);
    });
    v.addEventListener("timeupdate", function(){
      var dur = v.duration||1;
      var pct = Math.round((v.currentTime/dur)*100);
      if (pct > info.maxPct) info.maxPct = pct;
    });
    v.addEventListener("seeked", function(){
      info.segments.push({ at:Math.round(v.currentTime), action:"seek" });
    });
  }
  // vigila videos que aparezcan después del load
  function watchNewVideos() {
    document.querySelectorAll("video").forEach(trackVideo);
  }
  setInterval(watchNewVideos, 2000);
  watchNewVideos();

  // ---- visibilidad / revisitas ----------------------------------------
  document.addEventListener("visibilitychange", function(){
    isVisible = !document.hidden;
    if (document.hidden) {
      currentVisit.exit = Date.now(); saveRevisits(); flushFinal();
    } else {
      currentVisit = { enter: Date.now(), exit: null };
      revisits.push(currentVisit); saveRevisits();
      lastActive = Date.now();
    }
  });

  // ---- chatbot ElevenLabs (apertura) -----------------------------------
  function watchChatbot() {
    var found = document.querySelector("elevenlabs-convai,[id*='convai'],[class*='convai'],[data-eleven]");
    if (found && !found.__viSeen) {
      found.__viSeen = true;
      found.addEventListener("click", function(){
        intents.push({kind:"chatbot_open",t:Date.now()-page.enter}); flush(true);
      }, { once:true });
    }
  }
  setInterval(watchChatbot, 3000);

  // ---- recorrido (slugs de la sesión) ----------------------------------
  function pushPath() {
    var arr=[]; try { arr=JSON.parse(sget("vi_path")||"[]"); } catch(e){}
    arr.push({slug:location.pathname,t:Date.now()}); sset("vi_path",JSON.stringify(arr.slice(-50)));
    return arr;
  }
  var pathArr = pushPath();

  // ---- construir payload -----------------------------------------------
  function userIdentity() {
    // acepta window.VI_TRACK_USER puesto en cualquier momento
    return window.VI_TRACK_USER || null;
  }
  function videoFlush() {
    // actualiza watchedMs para videos que están reproduciéndose ahora
    var now2 = Date.now();
    Object.values(videoMetrics).forEach(function(info){
      if (info.started) { info.watchedMs += now2-info.started; info.started=now2; }
    });
    return Object.values(videoMetrics);
  }

  function payload(isFinal) {
    tickActive();
    var completedVisits = revisits.filter(function(r){return r.exit;});
    var totalSessionMs = revisits.reduce(function(s,r){ return s+(r.exit?r.exit-r.enter:Date.now()-r.enter); }, 0);
    return {
      type: "track", final: !!isFinal,
      site: SITE, visitorId: visitorId, sessionId: sid,
      user: userIdentity(),
      page: page,
      metrics: {
        timeOnPageMs: Date.now()-page.enter, activeMs: metrics.activeMs,
        maxScroll: metrics.maxScroll, clicks: metrics.clicks,
        used: metrics.used, clickCount: metrics.clicks.length
      },
      videos: videoFlush(),
      session: {
        totalMs: totalSessionMs, revisits: revisits.length,
        completedVisits: completedVisits.length,
        firstEnter: revisits[0] ? revisits[0].enter : now
      },
      intents: intents, hasIntent: intents.length > 0,
      pathLen: pathArr.length, path: pathArr.slice(-10),
      device: (function(){var w=window.innerWidth,ua=navigator.userAgent; return {type:/Mobi|Android|iPhone/i.test(ua)?"mobile":/iPad|Tablet/i.test(ua)?"tablet":"desktop",w,h:window.innerHeight};}()),
      lang: navigator.language, tz: (Intl.DateTimeFormat().resolvedOptions().timeZone)||"", ts: Date.now()
    };
  }

  function flush() {
    var body = JSON.stringify(payload(false));
    try {
      if (navigator.sendBeacon)
        navigator.sendBeacon(COLLECTOR, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      else fetch(COLLECTOR, { method:"POST", body:body, headers:{"Content-Type":"text/plain;charset=UTF-8"}, keepalive:true });
    } catch(e){}
  }
  function flushFinal() {
    var body = JSON.stringify(payload(true));
    try {
      if (navigator.sendBeacon)
        navigator.sendBeacon(COLLECTOR, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      else fetch(COLLECTOR, { method:"POST", body:body, headers:{"Content-Type":"text/plain;charset=UTF-8"}, keepalive:true });
    } catch(e){}
  }

  setInterval(function(){ if(isVisible) flush(); }, FLUSH_MS);
  window.addEventListener("pagehide", flushFinal);
  window.addEventListener("beforeunload", flushFinal);
  setTimeout(function(){ flush(); }, 1200);

  // API pública para que el sitio anfitrión la use
  window.viTrack = {
    setUser: function(u){ window.VI_TRACK_USER = u; flush(); },
    flush: flush
  };
})();
