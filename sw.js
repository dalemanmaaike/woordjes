// Bewaart de app op het toestel zodat hij ook zonder internet werkt.
// Verhoog VERSION bij elke nieuwe versie, dan halen telefoons de nieuwe bestanden op.
const VERSION='woordjes-4';
const FILES=['./','index.html','woorden1.js','woorden2.js','woorden3.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(VERSION).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
