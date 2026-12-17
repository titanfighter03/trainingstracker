// Speichert die App auf dem Gerät, damit sie auch ohne Internet startet.
const CACHE='training-v6';
const DATEIEN=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','schrift/barlow-400.woff2','schrift/barlow-500.woff2','schrift/barlow-600.woff2','schrift/barlow-condensed-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('training-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
const liste=new Set(DATEIEN.map(d=>new URL(d,self.registration.scope).href));
self.addEventListener('fetch',e=>{const u=e.request.url.split('#')[0];if(e.request.method!=='GET'||!liste.has(u))return;
 // Netz zuerst (damit Updates ankommen), sonst die gespeicherte Fassung
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request)))});
