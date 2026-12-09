/* Mi Garaje 4.7.62 · compilación 86 — cache de interfaz únicamente.
   No intercepta URLs externas, blob:, data:, ni operaciones de subida/descarga. */
const CACHE_NAME = 'mi-garaje-shell-v86';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js?v=86',
  './manifest.json',
  './icons/icon-192.png?v=49',
  './icons/icon-512.png?v=49',
  './icons/icon-180.png?v=49',
  './fonts/Barlow-Regular.ttf',
  './fonts/Barlow-Medium.ttf',
  './fonts/Barlow-SemiBold.ttf',
  './fonts/Barlow-Bold.ttf',
  './fonts/BarlowSemiCondensed-SemiBold.ttf',
  './fonts/BarlowSemiCondensed-Bold.ttf',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      // La nueva versión queda en espera hasta que el usuario confirme.
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('mi-garaje-shell-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  // Solo GET del mismo origen. Las subidas, formularios POST, blob/data y
  // recursos externos quedan fuera del Service Worker.
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') return;

  // Solo se cachea la interfaz declarada; el resto pasa directamente a la red.
  const allowed = new Set(APP_SHELL.map(path => new URL(path, self.registration.scope).pathname));
  if (!allowed.has(url.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Los archivos de código y estilos se comprueban primero en red para
  // evitar que una PWA instalada mantenga versiones antiguas de la aplicación.
  const isCode = /\.(?:js|css)$/.test(url.pathname);
  if (isCode) {
    event.respondWith(
      fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
