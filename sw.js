const CACHE = 'alino-v2';
const ASSETS = [
  './accueil.html',
  './index.html',
  './notes.html',
  './lecteur.html',
  './coach.html',
  './carnet.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
  './PLAN_DE_VIE.md'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./accueil.html')))
  );
});
