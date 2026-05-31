const CACHE = 'vib-v137';
const ASSETS = ['./', './index.html', './studio.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first para index.html, cache-first para el resto.
// IMPORTANTE: NO tocar peticiones que no sean GET del mismo origen
// (deja pasar beacons de tracking, POST a n8n, cross-origin, etc.)
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let sameOrigin = false;
  try { sameOrigin = new URL(req.url).origin === self.location.origin; } catch (_) {}
  if (!sameOrigin) return;
  // no cachear el tracker ni el heatmap (queremos siempre la versión fresca)
  if (req.url.includes('vi-track.js') || req.url.includes('heatmap')) {
    e.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  if (req.url.includes('index.html') || req.url.endsWith('/')) {
    e.respondWith(
      fetch(req).then(r => { const clone = r.clone(); caches.open(CACHE).then(c => c.put(req, clone)); return r; })
        .catch(() => caches.match(req))
    );
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
  }
});









