const C='ghars-91768294';
const CDN='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png',CDN+'leaflet.min.js',CDN+'leaflet.min.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ghars-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!u.href.startsWith(CDN)&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(r=>r||fetch(e.request).then(n=>{const k=n.clone();if(n.ok||n.type==="opaque")caches.open(C).then(c=>c.put(e.request,k));return n})))});
