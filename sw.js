// Offline support: always try the network first (so updates show right away),
// fall back to the saved copy when there is no internet.
const CACHE = 'game-corner-v2';
// Add each new game's page here so it works offline even before it's opened once.
const CORE = [
  './',
  './index.html',
  './games/trace/index.html',
  './games/picnic/index.html',
  './assets/kid-guard.js',
  './assets/fonts.css',
  './assets/baloo2.woff2',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; });
    const slow = new Promise(r => setTimeout(r, 3000));
    try {
      const res = await Promise.race([net, slow]);
      if (res) return res;
    } catch {}
    return (await cache.match(req, { ignoreSearch: true })) || net;
  })());
});
