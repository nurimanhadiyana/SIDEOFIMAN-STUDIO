const cacheName='sideofiman-v7-'+self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png']))))
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request).catch(async()=> (await caches.open(cacheName)).match(e.request)))
})
