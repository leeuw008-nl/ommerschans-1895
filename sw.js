const CACHE='ommerschans-1895-v6';
const CORE=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-180.png','./vogelvlucht.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // FIX: model.glb nooit via de cache laten lopen en nooit cachen.
  // Een halve / oude cache van 18 MB was precies waarom de pagina op "Model laden..." bleef hangen.
  if(e.request.url.includes('model.glb')){return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy));
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
