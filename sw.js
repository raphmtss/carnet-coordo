// Hors ligne : on prend la version en ligne, sinon la dernière gardée.
const C='coordo-3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||e.request.url.includes('?v='))return;
 const same=new URL(e.request.url).origin==location.origin;
 e.respondWith(fetch(e.request,same?{cache:'no-cache'}:{}).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{});return r}).catch(async()=>(await caches.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'?caches.match('./'):Response.error())))});
