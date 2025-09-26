self.addEventListener('install', event => {
  console.log('SW instalado');
  event.waitUntil(
    caches.open('mi-cache-v1').then(cache => {
      return cache.addAll(['index.html', 'manifest.json']);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
