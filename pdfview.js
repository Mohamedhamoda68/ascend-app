// In-app PDF viewer. PDFs live inside this file; they open on a full-screen reader, no download needed.
(function(){
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const has=p=>!!(window.NB_EMBEDDED&&window.NB_EMBEDDED(p));
let wurl=null,ov=null,cur=null;
function init(){if(!window.pdfjsLib)return false;if(!wurl){const e=document.getElementById('pdfworker');if(e){wurl=URL.createObjectURL(new Blob([e.textContent],{type:'text/javascript'}));pdfjsLib.GlobalWorkerOptions.workerSrc=wurl}else{wurl='lib';pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js'}}return true}
function close(){if(ov){ov.remove();ov=null}if(cur){try{cur.destroy()}catch(e){}cur=null}document.body.style.overflow=''}
function open(path,title,dl){
 const u=window.NB_URL&&window.NB_URL(path);if(!u){if(window.NB&&NB.toast)NB.toast('هذا الملف ليس ضمن هذه النسخة');return}
 close();document.body.style.overflow='hidden';
 ov=document.createElement('div');ov.className='nbpv';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',title||'PDF');
 ov.innerHTML=`<div class="nbpv-h"><button class="nbpv-x" aria-label="إغلاق">✕</button><b>${E(title||'ملف PDF')}</b><span class="nbpv-n"></span><a class="nbpv-d" href="${u}" download="${E(dl||path.split('/').pop())}">تنزيل</a></div><div class="nbpv-b"><div class="nbpv-m">جارٍ فتح الملف…</div></div>`;
 document.body.appendChild(ov);ov.querySelector('.nbpv-x').onclick=close;
 const body=ov.querySelector('.nbpv-b'),msg=ov.querySelector('.nbpv-m'),cnt=ov.querySelector('.nbpv-n');
 const FB=()=>{body.innerHTML='<iframe src="'+u+'" style="width:100%;height:100%;min-height:70vh;border:0;background:#fff"></iframe>'};if(!init()){FB();return}
 pdfjsLib.getDocument({url:u,disableFontFace:true,useSystemFonts:false}).promise.then(doc=>{cur=doc;msg.remove();cnt.textContent=doc.numPages+' صفحة';
  const W=Math.max(280,body.clientWidth-16),dpr=Math.min(2,window.devicePixelRatio||1);
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const c=en.target;if(c._d)return;c._d=1;io.unobserve(c);
    doc.getPage(c._n).then(pg=>{const v0=pg.getViewport({scale:1}),sc=(W/v0.width)*dpr,v=pg.getViewport({scale:sc});c.width=v.width;c.height=v.height;pg.render({canvasContext:c.getContext('2d'),viewport:v})})}),{root:body,rootMargin:'600px 0px'});
  doc.getPage(1).then(p1=>{const v=p1.getViewport({scale:1}),h=W*v.height/v.width;
   for(let i=1;i<=doc.numPages;i++){const c=document.createElement('canvas');c._n=i;c.className='nbpv-c';c.style.width=W+'px';c.style.height=h+'px';c.width=2;c.height=2;body.appendChild(c);io.observe(c)}
   body.querySelectorAll('canvas').forEach(c=>{c.style.height='auto'})})
 }).catch(()=>{FB()})}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&ov)close()});
const KINDS=[['notes','ملزمة الشرح','#27C8F0'],['review','مراجعة سريعة','#F4C65B'],['laws','القوانين','#A78BFA'],['defs','التعريفات','#35D69A'],['questions','أسئلة وتدريبات','#FF8A65'],['answers','إجابات','#F59E0B']];
const EXN={ph:'الفيزياء',ch:'الكيمياء',bi:'الأحياء',ar:'العربية',en:'الإنجليزية'};
window.NBPDF={open,has,
 // row of PDF buttons for one lesson (pk like bi_c1l1); only files that exist inside this file
 row(pk){const f=(window.NBF_DATA||{})[pk]||{};const b=KINDS.filter(k=>f[k[0]]&&has(f[k[0]])).map(k=>`<button class="nbpv-b1" style="background:${k[2]}" onclick="NBPDF.open('${f[k[0]]}','${k[1]}')">📄 ${k[1]}</button>`);
  const m=/^([a-z]+)_c(\d+)l/.exec(pk);if(m){const ex='exams/'+m[1]+'/'+m[1]+'_c'+m[2]+'_exam.pdf';if(has(ex))b.push(`<button class="nbpv-b1" style="background:#FF7AA2" onclick="NBPDF.open('${ex}','امتحان الوحدة')">📝 امتحان الوحدة</button>`);const ea=ex.replace('.pdf','_answers.pdf');if(has(ea))b.push(`<button class="nbpv-b1" style="background:#F59E0B" onclick="NBPDF.open('${ea}','إجابات امتحان الوحدة')">إجابات الامتحان</button>`)}
  return b.length?`<div class="nbpv-row"><div class="nbpv-t">ملفات PDF لهذا الدرس (تُفتح داخل التطبيق)</div><div class="nbpv-bs">${b.join('')}</div></div>`:''}};
})();

