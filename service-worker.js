const CACHE_PREFIX = 'reji-count:' + self.registration.scope + ':';
const CACHE_NAME = CACHE_PREFIX + 'v20261218-1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(async response => {
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put('./index.html', response.clone()).catch(() => {});
      }
      return response;
    }).catch(async () => (await caches.match('./index.html', {cacheName: CACHE_NAME})) || Response.error()));
    return;
  }
  if (ASSETS.some(path => new URL(path, self.registration.scope).href === request.url)) {
    event.respondWith(caches.match(request, {cacheName: CACHE_NAME}).then(response => response || fetch(request)));
  }
});
