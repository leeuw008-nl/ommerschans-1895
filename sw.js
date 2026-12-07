// GEEN service worker meer. Deze file ruimt alleen nog oude workers/caches op en meldt zich dan af.
// Zo komt een telefoon die nog op de oude hangende worker (v1-v5) zit, daar vanaf zonder handmatig wissen.
self.addEventListener('install',e=>{e.waitUntil((async()=>{try{const ks=await caches.keys();for(const k of ks){await caches.delete(k);}}catch(err){}try{await self.registration.unregister();}catch(err){}await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{try{const ks=await caches.keys();for(const k of ks){await caches.delete(k);}}catch(err){}try{await self.registration.unregister();}catch(err){}await self.clients.claim();})());});
self.addEventListener('fetch',e=>{/* niets cachen, gewoon doorlaten naar netwerk */});
