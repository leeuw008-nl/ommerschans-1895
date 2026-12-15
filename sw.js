/* v9: NOOIT meer cachen. Deze worker wist alle oude caches en meldt zichzelf af,
   zodat cache-wissen in Chrome ook echt de nieuwste versie oplevert. */
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.registration.unregister()));
});
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request, { cache: 'no-store' })); });
