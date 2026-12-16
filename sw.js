// Hors ligne : on prend la version en ligne, sinon la dernière gardée.
const C='coordo-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(async()=>(await caches.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'?caches.match('./'):Response.error())))});
