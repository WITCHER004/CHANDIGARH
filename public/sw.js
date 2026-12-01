const CACHE_NAME = '__CACHE_VERSION__';
const PRECACHE_URLS = /* __PRECACHE_URLS__ */ [];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim())
      .then(async () => {
        const clientList = await self.clients.matchAll({ type: 'window' });
        for (const client of clientList) {
          client.postMessage({ type: 'SW_OFFLINE_READY', cacheName: CACHE_NAME });
        }
      }),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CHECK_OFFLINE_READY') {
    caches.open(CACHE_NAME).then(async (cache) => {
      const keys = await cache.keys();
      const ready = keys.length > 0;
      event.source?.postMessage({
        type: 'SW_OFFLINE_STATUS',
        ready,
        cachedCount: keys.length,
        cacheName: CACHE_NAME,
      });
    });
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches
      .match(request, {
        ignoreSearch: request.mode === 'navigate',
        ignoreVary: true,
      })
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(request)
          .then((networkResponse) => {
            if (
              networkResponse &&
              networkResponse.status === 200 &&
              networkResponse.type === 'basic'
            ) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseClone);
              });
            }
            return networkResponse;
          })
          .catch(() => {
            if (request.mode === 'navigate') {
              return caches
                .match('/index.html', { ignoreVary: true })
                .then(
                  (fallback) =>
                    fallback ||
                    caches.match('/', { ignoreVary: true }) ||
                    new Response('Offline guide unavailable', { status: 503 }),
                );
            }
            return caches
              .match(requestUrl.pathname, { ignoreVary: true })
              .then((fallback) => fallback || new Response('', { status: 504 }));
          });
      }),
  );
});
