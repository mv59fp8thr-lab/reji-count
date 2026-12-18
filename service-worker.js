const CACHE_PREFIX = 'reji-count:' + self.registration.scope + ':';
const CACHE_NAME = CACHE_PREFIX + 'v20261219-3';
const CORE = ['./', './index.html', './manifest.json'];
const OPTIONAL = ['./icon-180.png', './icon-192.png', './icon-512.png'];
const ASSETS = [...CORE, ...OPTIONAL];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE.map(path => new Request(new URL(path, self.registration.scope), {cache: 'reload'})));
    await Promise.allSettled(OPTIONAL.map(path => cache.add(new Request(new URL(path, self.registration.scope), {cache: 'reload'}))));
    await self.skipWaiting();
  })());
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
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache: 'no-store'});
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put('./index.html', response.clone()).catch(() => {});
          return response;
        }
        const cached = await caches.match('./index.html', {cacheName: CACHE_NAME});
        return cached || response;
      } catch {
        return (await caches.match('./index.html', {cacheName: CACHE_NAME})) || Response.error();
      }
    })());
    return;
  }
  if (ASSETS.some(path => new URL(path, self.registration.scope).href === request.url)) {
    event.respondWith(caches.match(request, {cacheName: CACHE_NAME}).then(response => response || fetch(request)));
  }
});
