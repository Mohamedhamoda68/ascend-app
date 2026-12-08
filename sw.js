// ASCEND service worker: small shell cached after first visit, PDFs cached only when opened.
const V='ascend-v3-4';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    try{
      const ks=await caches.keys();
      await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));
    }catch(_){}
    try{await self.clients.claim()}catch(_){}
    // one automatic refresh of open windows, so a new build replaces an old cached page without the user clearing data
    try{
      const cs=await self.clients.matchAll({type:'window'});
      cs.forEach(c=>{try{const n=c.navigate(c.url);if(n&&n.catch)n.catch(()=>{})}catch(_){}});
    }catch(_){}
  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  const pdf=/\.pdf$/i.test(u.pathname);
  // page navigations and html: network first, so a new build shows on the first open
  const page=r.mode==='navigate'||/\.html?$/i.test(u.pathname);
  if(pdf){
    e.respondWith(fetch(r,{cache:'reload'}).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})
      .catch(()=>caches.open(V).then(c=>c.match(r)).then(h=>h||Response.error())));
  }else if(page){
    e.respondWith(fetch(r,{cache:'reload'}).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})
      .catch(()=>caches.open(V).then(c=>c.match(r)).then(h=>h||Response.error())));
  }else{
    e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{
      const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>h);
      return h||n;
    })));
  }
});
