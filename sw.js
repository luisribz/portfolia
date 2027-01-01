const C='portfolia-20270101212418';
const PRE=["./", "./index.html", "./manifest.webmanifest", "./icon-180.1787cd5f.png", "./icon-192.8fec64ba.png", "./icon-512.21716e2d.png", "./icon-maskable-512.f093fe57.png", "./logo.c8caf86c.webp", "./v/227fb91d49ab39c3b34f.bin", "./v/5341ea2ba8aa2ca5fd28.bin", "./v/035428477a4d9247e5c5.bin", "./v/de3f87b53312fd13c2ce.bin", "./v/b3c58293706b884e6c57.bin", "./v/2a46bc9cb8d61843b541.bin", "./v/18109a9152bc5692cc5e.bin", "./v/b1412039b0c5081059cf.bin", "./v/07daaaee5ba2a4dbeca2.bin", "./v/05fed662720741eab648.bin", "./v/94207e37342d052bbfad.bin", "./v/5f013a9812d27915dd54.bin", "./v/259b0d94404be9514a4a.bin", "./v/1e71d165d3bc9335c3a1.bin", "./v/2052282fb99811a0f219.bin"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=(await caches.keys()).filter(k=>k.startsWith('portfolia-')&&k!==C);
 await Promise.all(ks.map(k=>caches.delete(k)));await self.clients.claim();if(!ks.length)return;
 const ws=await self.clients.matchAll({type:'window'});ws.forEach(w=>{w.navigate(w.url).catch(()=>{})})})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.url.includes('/sw.js'))return;
 const guarda=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(guarda).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(guarda)))});
