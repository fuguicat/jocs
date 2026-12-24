// Service worker de Manel Lords: només gestiona els fitxers del joc.
const CACHE='manel-lords-v1';
const FILES=['manel-lord.html','manel-lords.webmanifest','manel-icon-192.png','manel-icon-512.png','manel-icon-maskable.png'];
const mine=u=>FILES.some(f=>new URL(u).pathname.endsWith('/'+f));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('manel-lords-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!mine(e.request.url))return;
  // Primer la xarxa (per tenir sempre la darrera versió); sense connexió, la còpia guardada.
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
