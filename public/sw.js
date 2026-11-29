/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
const CACHE='lahi-mobile-shell-v4.1-knowledge-1';
const FILES=['./','./index.html','./survival.html','./survival-workshop.html','./lahi-power.html','./knowledge-guide.html','./knowledge-search.js','./app.js','./style.css','./manifest.webmanifest','./logo.jpg','./icon-180.png','./icon-192.png','./icon-512.png','./NOTICE.md','./LICENSE.txt','./THIRD-PARTY.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('lahi-mobile-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
const allowed=new Set(FILES.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;if(!allowed.has(e.request.url)&&e.request.mode!=='navigate')return;e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate'){try{return await fetch(e.request)}catch{return await cache.match(e.request)||await cache.match('./index.html')}}return await cache.match(e.request)||fetch(e.request)})())});
