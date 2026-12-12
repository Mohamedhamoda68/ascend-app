// ASCEND service worker: small shell cached after first visit, PDFs cached only when opened.
const V='ascend-v9-0-843a340f';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    try{
      const ks=await caches.keys();
      await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));
    }catch(_){}
    try{await self.clients.claim()}catch(_){}
    // no forced reload of open windows: the shell is network-first, so a new build
    // already shows on the next open. Auto-reloading here doubled every cold start.

  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  // فيديو الافتتاحية: يتكاش مرة واحدة ويشتغل أوفلاين بعد كده (بيتطلب بـRange، فبنتجاهل الهيدر ونجيب الملف كامل)
  if(/\/assets\/intro\d*\.mp4$/i.test(u.pathname)){
    e.respondWith(caches.open(V).then(c=>c.match(u.pathname).then(h=>h||
      fetch(u.pathname,{cache:'reload'}).then(x=>{if(x.ok&&x.status===200)c.put(u.pathname,x.clone());return x})
    )));
    return;
  }
  if(r.headers.has('range'))return;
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
    // شبكة أولًا لكل ملفات التطبيق: البيلد الجديد يظهر من أول فتح، والكاش احتياطي أوفلاين فقط
    e.respondWith(fetch(r,{cache:'reload'}).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})
      .catch(()=>caches.open(V).then(c=>c.match(r)).then(h=>h||Response.error())));
  }
});
