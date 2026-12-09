/* Service worker — Mega Express */
/* v2 (9-dic-2026): cambian la tarjeta (sección de QR y cobertura), styles.css y scripts.js.
   Sin subir la versión, quien ya tuviera la tarjeta instalada seguiría viendo la copia vieja. */
const CACHE = 'mega-express-v2';
const PRECACHE = [
  './',
  './index.html',
  './styles.css',
  './scripts.js',
  './manifest.json',
  './og-image.jpg',
  './assets/qr/qr1-wa-me-qr.svg',
  './assets/qr/qr2-wa-me-message.svg',
  './icons/favicon-64.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((resp) => { const c = resp.clone(); caches.open(CACHE).then((x) => x.put(request, c)); return resp; }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  if (request.destination === 'style' || request.destination === 'script') {
    event.respondWith(
      fetch(request).then((resp) => { const c = resp.clone(); caches.open(CACHE).then((x) => x.put(request, c)); return resp; }).catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((resp) => { const c = resp.clone(); caches.open(CACHE).then((x) => x.put(request, c)); return resp; }).catch(() => cached))
  );
});
