const CACHE="hilla-v34";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "og-image.jpg", "assets-0.js", "assets-1.js", "assets-2.js", "assets-3.js", "assets-4.js", "assets-5.js", "assets-6.js", "assets-7.js"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;}).catch(()=>caches.match("index.html"))))});
