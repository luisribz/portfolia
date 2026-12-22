const C='portfolia-20261222234948';
const PRE=["./", "./index.html", "./manifest.webmanifest", "./icon-180.1787cd5f.png", "./icon-192.8fec64ba.png", "./icon-512.21716e2d.png", "./icon-maskable-512.f093fe57.png", "./logo.c8caf86c.webp", "./videos/album.mp4", "./videos/casa.mp4", "./videos/episotia.mp4", "./videos/healti.mp4", "./videos/mptaxis.mp4", "./videos/oneforall.mp4", "./videos/paginia.mp4", "./videos/portfolia.mp4", "./videos/recordar-app.mp4", "./videos/stirpia.mp4", "./videos/tracker.mp4", "./videos/tv-inicio.mp4", "./videos/vitalia.mp4", "./videos/volantia.mp4"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=(await caches.keys()).filter(k=>k.startsWith('portfolia-')&&k!==C);
 await Promise.all(ks.map(k=>caches.delete(k)));await self.clients.claim();if(!ks.length)return;
 const ws=await self.clients.matchAll({type:'window'});ws.forEach(w=>{w.navigate(w.url).catch(()=>{})})})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.url.includes('/sw.js'))return;
 const guarda=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(guarda).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(guarda)))});
