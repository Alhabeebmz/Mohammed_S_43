const C='saey-FU-00043',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','exceljs.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>new URL(e.request.url).searchParams.has('fresh')?e.respondWith(fetch(e.request,{cache:'no-store'})):e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
