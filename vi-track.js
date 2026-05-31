/* ============================================================================
   VICTOR IA — vi-track.js  ·  Tracker universal de comportamiento
   Mide TODO: tiempo por slug, clics (heatmap), scroll, recorrido, uso e intención
   de lead. Sin dependencias. Envía a n8n /track -> tracker + notificaciones.
   Uso:  <script defer src="https://.../vi-track.js" data-site="victor-ia.xyz"></script>
   ó:    window.VI_TRACK = { site:"victor-ia.xyz" };  antes de cargar el script.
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
  var FLUSH_MS = CFG.flushMs || 15000;            // flush periódico
  var SESSION_GAP = 30 * 60 * 1000;               // 30 min => nueva sesión

  // ---- utilidades ------------------------------------------------------
  function uid() { return (Date.now().toString(36) + Math.random().toString(36).slice(2, 10)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sget(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  // visitor persistente
  var visitorId = get("vi_vid"); if (!visitorId) { visitorId = "v_" + uid(); set("vi_vid", visitorId); }
  // sesión (con expiración por inactividad)
  var now = Date.now();
  var sid = sget("vi_sid"); var last = +sget("vi_sid_t") || 0;
  if (!sid || (now - last) > SESSION_GAP) { sid = "s_" + uid(); sset("vi_sid", sid); }
  sset("vi_sid_t", now);

  function device() {
    var w = window.innerWidth, ua = navigator.userAgent;
    var t = /Mobi|Android|iPhone/i.test(ua) ? "mobile" : (/iPad|Tablet/i.test(ua) ? "tablet" : "desktop");
    return { type: t, w: w, h: window.innerHeight, sw: screen.width, sh: screen.height, ua: ua };
  }
  function utm() {
    var p = new URLSearchParams(location.search), o = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach(function (k) {
      if (p.get(k)) o[k] = p.get(k);
    });
    return o;
  }
  function selectorOf(el) {
    if (!el || el === document) return "";
    if (el.id) return "#" + el.id;
    var path = [], n = el, depth = 0;
    while (n && n.nodeType === 1 && depth < 4) {
      var s = n.tagName.toLowerCase();
      if (n.className && typeof n.className === "string") s += "." + n.className.trim().split(/\s+/).slice(0, 2).join(".");
      path.unshift(s); n = n.parentElement; depth++;
    }
    return path.join(" > ");
  }

  // ---- estado de la página actual --------------------------------------
  var page = {
    path: location.pathname + location.search,
    slug: location.pathname,
    title: document.title,
    ref: document.referrer || "",
    utm: utm(),
    enter: now
  };
  var metrics = { activeMs: 0, maxScroll: 0, clicks: [], used: [] };
  var intents = [];
  var buffer = [];
  var lastActive = now, isVisible = !document.hidden;

  // ---- tiempo activo (solo cuenta con pestaña visible y usuario activo) -
  function tickActive() {
    var t = Date.now();
    if (isVisible && (t - lastActive) < 30000) metrics.activeMs += (t - lastActive);
    lastActive = t;
  }
  ["mousemove", "keydown", "scroll", "click", "touchstart"].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true });
  });
  setInterval(tickActive, 1000);

  // ---- scroll depth ----------------------------------------------------
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 100;
    if (pct > metrics.maxScroll) metrics.maxScroll = Math.min(100, pct);
  }, { passive: true });

  // ---- clics (coords para heatmap + qué usó) ---------------------------
  document.addEventListener("click", function (e) {
    var el = e.target;
    var dw = document.documentElement.scrollWidth, dh = document.documentElement.scrollHeight;
    var click = {
      x: e.pageX, y: e.pageY,
      px: dw ? +(e.pageX / dw).toFixed(4) : 0,   // % ancho (resolución-independiente)
      py: dh ? +(e.pageY / dh).toFixed(4) : 0,   // % alto del documento
      vw: window.innerWidth, vh: window.innerHeight,
      sel: selectorOf(el),
      txt: (el.innerText || el.value || el.alt || "").trim().slice(0, 60),
      t: Date.now() - page.enter
    };
    metrics.clicks.push(click);

    // qué usó (elementos interactivos)
    var inter = el.closest("a,button,[role='button'],input,select,textarea,[data-track]");
    if (inter) {
      metrics.used.push({ tag: inter.tagName.toLowerCase(), sel: selectorOf(inter),
        txt: (inter.innerText || inter.value || "").trim().slice(0, 60),
        href: inter.getAttribute && (inter.getAttribute("href") || ""), t: click.t });
    }
    detectIntent(el, inter);
  }, true);

  // ---- detección de intención de LEAD ----------------------------------
  function detectIntent(el, inter) {
    var href = (inter && inter.getAttribute && (inter.getAttribute("href") || "")) || "";
    var txt = ((inter && inter.innerText) || el.innerText || "").toLowerCase();
    var hit = null;
    if (/^mailto:/i.test(href)) hit = { kind: "email_click", value: href };
    else if (/^tel:|^https?:\/\/(wa\.me|api\.whatsapp)/i.test(href) || /whatsapp/i.test(txt)) hit = { kind: "whatsapp_tel", value: href || txt };
    else if (/calendly|cal\.com|agenda|book/i.test(href + txt)) hit = { kind: "agenda_click", value: href };
    else if (/cotiz|presupuesto|contact|demo|empezar|comprar|contratar|quiero/i.test(txt)) hit = { kind: "cta_click", value: txt.slice(0, 40) };
    if (hit) { hit.t = Date.now() - page.enter; intents.push(hit); flush(true); }
  }

  // ---- formularios (alta intención) ------------------------------------
  document.addEventListener("submit", function (e) {
    var f = e.target, data = {};
    try {
      new FormData(f).forEach(function (v, k) { if (typeof v === "string" && v.length < 200) data[k] = v; });
    } catch (err) {}
    intents.push({ kind: "form_submit", form: selectorOf(f), data: data, t: Date.now() - page.enter });
    flush(true);
  }, true);

  // ---- detección de chatbot ElevenLabs / widgets -----------------------
  function watchChatbot() {
    var found = document.querySelector("elevenlabs-convai,[id*='convai'],[class*='convai'],[data-eleven]");
    if (found && !found.__viSeen) {
      found.__viSeen = true;
      found.addEventListener("click", function () {
        intents.push({ kind: "chatbot_open", t: Date.now() - page.enter }); flush(true);
      }, { once: true });
    }
  }
  setInterval(watchChatbot, 3000);

  // ---- recorrido (slugs de la sesión) ----------------------------------
  function pushPath() {
    var arr = []; try { arr = JSON.parse(sget("vi_path") || "[]"); } catch (e) {}
    arr.push({ slug: location.pathname, t: Date.now() }); sset("vi_path", JSON.stringify(arr.slice(-50)));
    return arr;
  }
  var pathArr = pushPath();

  // ---- construir y enviar payload --------------------------------------
  function payload(isFinal) {
    tickActive();
    return {
      type: "track", final: !!isFinal,
      site: SITE, visitorId: visitorId, sessionId: sid,
      page: page,
      metrics: {
        timeOnPageMs: Date.now() - page.enter,
        activeMs: metrics.activeMs,
        maxScroll: metrics.maxScroll,
        clicks: metrics.clicks,
        used: metrics.used,
        clickCount: metrics.clicks.length
      },
      intents: intents,
      hasIntent: intents.length > 0,
      pathLen: pathArr.length,
      device: device(),
      lang: navigator.language,
      tz: (Intl.DateTimeFormat().resolvedOptions().timeZone) || "",
      ts: Date.now()
    };
  }

  function flush(urgent) {
    var body = JSON.stringify(payload(false));
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(COLLECTOR, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      else fetch(COLLECTOR, { method: "POST", body: body, headers: { "Content-Type": "text/plain;charset=UTF-8" }, keepalive: true });
    } catch (e) {}
  }

  function flushFinal() {
    var body = JSON.stringify(payload(true));
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(COLLECTOR, new Blob([body], { type: "text/plain;charset=UTF-8" }));
      else fetch(COLLECTOR, { method: "POST", body: body, headers: { "Content-Type": "text/plain;charset=UTF-8" }, keepalive: true });
    } catch (e) {}
  }

  // flush periódico + al ocultar/cerrar (sendBeacon sobrevive al unload)
  setInterval(function () { if (isVisible) flush(false); }, FLUSH_MS);
  document.addEventListener("visibilitychange", function () {
    isVisible = !document.hidden;
    if (document.hidden) flushFinal(); else { lastActive = Date.now(); }
  });
  window.addEventListener("pagehide", flushFinal);
  window.addEventListener("beforeunload", flushFinal);

  // primer ping (entrada a la slug)
  setTimeout(function () { flush(false); }, 1200);
})();