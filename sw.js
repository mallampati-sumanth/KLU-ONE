const CACHE_NAME = 'klu-one-v2';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function cacheResponse(request, response) {
  if (response.ok || response.type === 'opaque') {
    const responseToCache = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, responseToCache));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.protocol !== 'http:' && url.protocol !== 'https:') {
    return;
  }

  // Large downloads go straight to the network and are never cached
  if (url.pathname.endsWith('.apk')) {
    return;
  }

  // Pages, styles, scripts and data: network first so updates appear immediately, cache as offline fallback
  const sameOrigin = url.origin === self.location.origin;
  const isAppShell = request.mode === 'navigate' || (sameOrigin && /\.(html|css|js|json)$/.test(url.pathname));
  if (isAppShell) {
    event.respondWith(
      fetch(request)
        .then((response) => cacheResponse(request, response))
        .catch(() => caches.match(request))
    );
    return;
  }

  // Everything else (images, fonts, icons): cache first
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(request).then((response) => cacheResponse(request, response));
    })
  );
});
