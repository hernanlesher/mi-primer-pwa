self.addEventListener('install', event => {
  console.log('SW instalado');
  event.waitUntil(
    caches.open('mi-cache-v1').then(cache => {
      return cache.addAll(['index.html', 'manifest.json']);
    })
  );
});

const CACHE_NAME = "mi-pwa-cache-v1";
const urlsToCache = [
  "/mi-primer-pwa/",
  "/mi-primer-pwa/index.html",
  "/mi-primer-pwa/style.css",
  "/mi-primer-pwa/app.js",
  "/mi-primer-pwa/icon.png"
];


self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});

