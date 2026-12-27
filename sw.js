const CACHE='eqmobile-0.7.1-r1';
const ASSETS=['./','./index.html','./studio.html','./studio.webmanifest','./studio-icon-192.png','./studio-icon-512.png','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo-full.png','./logo-symbol.png','./leaflet.js','./leaflet.css','./qrcode.js','./pdf-viewer.mjs','./pdf-worker.mjs','./LiberationSans-Regular.ttf','./LiberationSans-Bold.ttf','./LEAFLET-LICENSE.txt','./QR-LICENSE.txt','./PDFJS-LICENSE.txt','./LIBERATION-LICENSE.txt','./LEEME.txt','./eq071.js','./eq071.css','./catalogo_componenti.json','./indice_biblioteca.json','./integrity071.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&/^(eq|gestor)/i.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){const page=new URL(e.request.url).pathname.endsWith('/studio.html')?'./studio.html':'./index.html';e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(page,copy));}return r}).catch(()=>caches.match(page)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
/* Prepared, not activated. No subscription or permission request in 0.6.13.
   A future authenticated server and explicit opt-in are required. */
const EQ_PUSH_ENABLED=false;
self.addEventListener('push',event=>{
 if(!EQ_PUSH_ENABLED)return;
 event.waitUntil(self.registration.showNotification('EQ Mobile',{body:'Nuova notifica di EQ Mobile',icon:'./icon-192.png',tag:'eq-mobile',data:{url:'./'}}));
});
self.addEventListener('notificationclick',event=>{
 if(!EQ_PUSH_ENABLED)return;
 event.notification.close();
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{let same=list.find(c=>c.url.startsWith(self.registration.scope));return same?same.focus():self.clients.openWindow(self.registration.scope)}));
});
