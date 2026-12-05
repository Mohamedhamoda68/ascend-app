// ASCEND service worker: small shell cached after first visit, PDFs cached only when opened.
const V='ascend-v3-1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  const pdf=/\.pdf$/i.test(u.pathname);
  if(pdf){
    e.respondWith(fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})
      .catch(()=>caches.open(V).then(c=>c.match(r)).then(h=>h||Response.error())));
  }else{
    e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{
      const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>h);
      return h||n;
    })));
  }
});
