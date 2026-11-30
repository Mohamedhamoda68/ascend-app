// Styled lesson view: same content as the lesson data, shown as colored section cards, formula boxes, figures, photos and tip/warning boxes.
(function(){
const COL={ph:'#27C8F0',ch:'#35D69A',bi:'#81D99B',ar:'#F4C65B',en:'#A78BFA'};
const PAL=[null,'#F4C65B','#A78BFA','#FF9F43','#35D69A','#38bdf8','#FF7AA2'];
const LT=/[A-Za-z0-9ΩΔρσεμ][A-Za-z0-9ΩΔρσεμ_₀-₉²³⁻⁺·.()\/+\-=×÷ ,%°]*[A-Za-z0-9ΩΔρσεμ₀-₉²³)%°]/g;
const lt=h=>String(h).split(/(<[^>]+>)/).map(x=>x[0]=='<'?x:x.replace(LT,m=>{if(!(/[A-Za-zΩΔρσε=]/.test(m)&&!/^\d+$/.test(m)))return m;let t='';while(m.endsWith(')')&&(m.match(/\(/g)||[]).length<(m.match(/\)/g)||[]).length){m=m.slice(0,-1);t+=')'}return '<span class="ltr">'+m+'</span>'+t})).join('');
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const kind=t=>/خطأ|أخطاء|انتبه|تحذير|فخ/.test(t)?['warn','انتبه']:/حيلة|نصيحة|اختصار/.test(t)?['tip','حيلة']:/مثال|تطبيق/.test(t)?['ex','مثال']:/لماذا|علل|سبب|تفسير/.test(t)?['why','لماذا؟']:/امتحان|يأتي|تكرر/.test(t)?['exam','فكرة امتحان']:['info','معلومة'];
window.NBS={PACK:window.NBS_PACK||{},
explain(L,sid,key,para){
 const c=COL[sid]||'#22d3ee';const cl=window.NB_CURRENT_LESSON||{};const pk=sid+'_c'+((cl.i|0)+1)+'l'+((cl.l|0)+1);const P=(window.NBS_PACK||{})[pk]||{};const seen=new Set();let n=0,out='';
 const sumC=['#27C8F0','#F4C65B','#A78BFA','#35D69A'];
 out+=`<div class="nbs" style="--c:${c}"><div class="nbs-hero" style="background:linear-gradient(120deg,${c},#0b1a3a)"><b>${L.t}</b><span>شرح مصمم بالكروت والمخططات${P.photos?' والصور':''}. النص كاملًا كما في الدرس.</span></div>`+(window.NBPDF?NBPDF.row(pk):'');
 out+=(P.top||'');
 const after=i=>(P.after&&P.after[i]||[]).map(x=>x).join('');
 (L.long||[]).forEach((p,i)=>{
  const raw=String(p),st=strip(raw),k=st.replace(/\s+/g,'').slice(0,60);
  const isTable=/^\s*<table/.test(raw);
  if(!isTable&&(seen.has(k)||st.length<45)){out+=after(i);return}
  seen.add(k);n++;const m=raw.match(/<b>([^<]{3,40})<\/b>/);const ti=lt(isTable?'جدول مهم':(m?m[1].replace(/[:：]\s*$/,'').replace(/^\d+\)\s*/,''):'نقطة '+n));
  const sc=PAL[(n-1)%PAL.length]||c;
  out+=`<div class="nbs-sec" style="--sc:${sc}"><div class="h"><i>${n}</i>${ti}</div><div class="b">${lt(para?para(p):'<p>'+raw+'</p>')}${after(i)}</div></div>`;
 });
 out+=(P.end||'');
 return out+'</div>'},
ext(L,para){
 const items=(L.ext||[]);if(!items.length)return '';
 return `<div class="nbs" style="--c:#F4C65B">`+(L.fig||[]).map(f=>`<figure class="nbs-fig">${f.svg}<figcaption>${f.cap||''}</figcaption></figure>`).join('')+items.map(x=>{const raw=String(x);if(/^\s*<table/.test(raw))return para?para(x):raw;const k=kind(strip(raw).slice(0,60));return `<div class="nbs-bx ${k[0]}"><span class="t">${k[1]}</span><div>${lt(para?para(x):raw)}</div></div>`}).join('')+'</div>'},
summary(L,sid){const c=COL[sid]||'#22d3ee';const sumC=['#27C8F0','#F4C65B','#A78BFA','#35D69A'];return `<div class="nbs-sum">${(L.sum||[]).map((s,i)=>`<div style="--k:${sumC[i%4]}"><b>${i+1}. لازم تحفظها</b>${lt(s)}</div>`).join('')}</div>`}
};})();
