const C='portfolia-20261230153345';
const PRE=["./", "./index.html", "./manifest.webmanifest", "./icon-180.1787cd5f.png", "./icon-192.8fec64ba.png", "./icon-512.21716e2d.png", "./icon-maskable-512.f093fe57.png", "./logo.c8caf86c.webp", "./v/227fb91d49ab39c3b34f.bin", "./v/79863f2aadcf75afdeab.bin", "./v/035428477a4d9247e5c5.bin", "./v/4ddc1f0bec431505f475.bin", "./v/b3c58293706b884e6c57.bin", "./v/2a46bc9cb8d61843b541.bin", "./v/18109a9152bc5692cc5e.bin", "./v/b1412039b0c5081059cf.bin", "./v/8f355652280863eb3735.bin", "./v/05fed662720741eab648.bin", "./v/94207e37342d052bbfad.bin", "./v/5f013a9812d27915dd54.bin", "./v/259b0d94404be9514a4a.bin", "./v/b8e8b0eea7a592dada71.bin", "./v/e07285902ba2bc0719eb.bin"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=(await caches.keys()).filter(k=>k.startsWith('portfolia-')&&k!==C);
 await Promise.all(ks.map(k=>caches.delete(k)));await self.clients.claim();if(!ks.length)return;
 const ws=await self.clients.matchAll({type:'window'});ws.forEach(w=>{w.navigate(w.url).catch(()=>{})})})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.url.includes('/sw.js'))return;
 const guarda=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(guarda).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(guarda)))});
