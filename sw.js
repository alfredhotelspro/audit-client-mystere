/* Alfred Hotels · Audit client mystère : met en cache sur l'appareil les fichiers lourds qui changent rarement
   (bibliothèques Excel / PowerPoint, photos des standards). La page elle-même reste toujours chargée depuis le réseau. */
const C='alfred-audit-v3';
const HEAVY=/\/(lib-excel\.js|lib-ppt\.js|photos-standards\.json|rapport-photos\.json|[a-z-]+\.jpg)$/;
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!HEAVY.test(u.pathname))return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net})))});
