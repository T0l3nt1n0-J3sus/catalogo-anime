const CACHE_NAME = 'animeworld-v2';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    fetch(e.request)
      .then((respuesta) => {
        return respuesta;
      })
      .catch(async () => {
        const cacheResp = await caches.match(e.request);
        return cacheResp || new Response('', { status: 408, statusText: 'Offline' });
      })
  );
});
