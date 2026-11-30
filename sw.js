/* ASCEND offline app shell. Videos and user PDF blobs are deliberately excluded. */
const CACHE='ascend-shell-v4-name';
const BASE='./';
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const core=['./','./index.html','./manifest.webmanifest','./icon.svg','./folder_pdf.js','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon-32.png'];
  await Promise.allSettled(core.map(u=>cache.add(new Request(u,{cache:'reload'}))));
  try{
    const res=await fetch('./index.html',{cache:'reload'});
    if(res.ok){const html=await res.clone().text();const urls=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(m=>m[1]).filter(u=>!/^https?:/i.test(u)&&!u.startsWith('data:'));
      await Promise.allSettled([...new Set(urls)].map(u=>cache.add(new Request(u,{cache:'reload'}))));}
  }catch(e){}
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('nebras-shell-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const fresh=await fetch(req);const c=await caches.open(CACHE);c.put('./index.html',fresh.clone());return fresh}catch(e){return (await caches.match('./index.html'))||Response.error()}})());return;
  }
  if(/\/videos\/|\.pdf(?:$|\?)/i.test(url.pathname))return;
  event.respondWith((async()=>{const cached=await caches.match(req);if(cached)return cached;try{const fresh=await fetch(req);if(fresh.ok){const c=await caches.open(CACHE);c.put(req,fresh.clone())}return fresh}catch(e){return cached||Response.error()}})());
});
