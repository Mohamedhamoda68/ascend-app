// New in-app sections: lesson files (preview+download), lesson essays, YouTube player, files screen.
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SUBS=[['ph','الفيزياء','SUBJ_PH','#f59e0b'],['ch','الكيمياء','SUBJ_CH','#10b981'],['bi','الأحياء','SUBJ_BI','#81D99B'],['ar','اللغة العربية','SUBJ_AR','#F4C65B'],['en','اللغة الإنجليزية','SUBJ_EN','#A78BFA']];
const KC={'شرح':'#27C8F0','ملخص':'#35D69A','أسئلة':'#FF8A65','إجابات':'#F4C65B','مراجعة':'#A78BFA','ملحق':'#94a3b8','امتحانات':'#FF7AA2'};
const q1=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
function fileRow(f){const c=KC[f.k]||'#94a3b8',name=f.p.split('/').pop();
 return `<div class="nbx-fr"><span class="nbx-k" style="background:${c}">${esc(f.k)}</span><span class="nbx-t">${esc(f.t)}</span>${f.mb!==''?`<span class="nbx-mb">${f.mb} MB</span>`:''}<button class="btn sm" onclick="NBPDF.open('${q1(f.p)}','${q1(f.t)}')">معاينة</button><a class="btn sm" href="${encodeURI(f.p)}" download="${esc(name)}">تنزيل</a></div>`}
function yt(e){if(!e)return'';let src,link;
 if(e.type==='playlist'){src='https://www.youtube.com/embed/videoseries?list='+encodeURIComponent(e.id)+'&rel=0';link='https://www.youtube.com/playlist?list='+encodeURIComponent(e.id)}
 else if(e.type==='channel'){const u='UU'+String(e.id).slice(2);src='https://www.youtube.com/embed/videoseries?list='+encodeURIComponent(u)+'&rel=0';link='https://www.youtube.com/channel/'+encodeURIComponent(e.id)}
 else{src='https://www.youtube.com/embed/'+encodeURIComponent(e.id)+'?rel=0';link='https://www.youtube.com/watch?v='+encodeURIComponent(e.id)}
 return `<div style="margin-top:10px">${e.title?`<div style="font-weight:700">${esc(e.title)}</div>`:''}<div style="position:relative;padding-top:56.25%;margin-top:6px"><iframe src="${src}" title="${esc(e.title||'YouTube')}" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px;background:#000" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><a class="btn sm" style="margin-top:6px;background:#ff0000;color:#fff" href="${link}" target="_blank" rel="noopener">شاهد على يوتيوب</a></div>`}
window.NBYT={lesson(L,sid){const own=(L.yt||[]).map(yt).join('');return own||`<span class="mut">لا توجد فيديوهات يوتيوب لهذا الدرس بعد. قوائم المادة في شاشة «الفيديوهات».</span>`}};
window.NBX={lessonExtra(L,sid){let h='';
 if(L.pdfs&&L.pdfs.length)h+=`<div class="card" id="sec-files" style="margin-top:14px"><b>ملفات الدرس</b><div class="mut" style="margin:4px 0 8px">معاينة داخل التطبيق أو تنزيل. الترتيب: شرح، ملخص، أسئلة، إجابات.</div>${L.pdfs.map(fileRow).join('')}</div>`;
 if(L.es&&L.es.length)h+=`<div class="card" id="sec-es" style="margin-top:14px"><b>أسئلة مقالية (${L.es.length}) بحل ظاهر عند الطلب</b>${L.es.map((e,i)=>`<div style="margin:14px 0;padding-top:10px;border-top:1px solid rgba(128,128,128,.2)"><b style="display:block">${i+1}. ${e.q}</b>${e.s?`<div class="mut">المصدر: ${e.s}</div>`:''}${e.i?`<img src="${esc(e.i)}" alt="شكل السؤال" style="max-width:100%;border-radius:8px;margin:6px 0;background:#fff">`:''}<details style="margin-top:6px"><summary style="cursor:pointer;font-weight:700">أظهر الحل</summary><div style="margin-top:6px">${e.a||'لا يوجد حل مكتوب.'}</div></details></div>`).join('')}</div>`;
 return h}};
// files screen: subject / chapter / lesson, preview + download
window.NBF=window.NBF||{};
let sel='all';window.NBF_SEL=k=>{sel=k;NBF.screen()};
NBF.screen=function(){let tot=0;
 const secs=SUBS.map(([id,nm,gv,col])=>{const S=window[gv];let n=0;
  const OK={notes:'ملزمة الشرح',review:'مراجعة سريعة',laws:'القوانين',defs:'التعريفات',questions:'أسئلة وتدريبات'};const old=(ui,li)=>{const f=(window.NBF_DATA||{})[id+'_c'+(ui+1)+'l'+(li+1)]||{};return Object.keys(OK).filter(k=>f[k]&&window.NBPDF&&NBPDF.has(f[k])).map(k=>({k:OK[k],t:OK[k],p:f[k],mb:''}))};const us=((S&&S.units)||[]).map((u,ui)=>{const ls=(u.lessons||[]).map((L,li)=>{if(!(L.pdfs&&L.pdfs.length)&&(id==='bi'||id==='ar'||id==='en'))L={t:L.t,pdfs:old(ui,li)};return L}).filter(L=>L.pdfs&&L.pdfs.length).map(L=>{n+=L.pdfs.length;return `<div class="nbx-ls"><div style="font-weight:700;font-size:14px">${esc(L.t)}</div>${L.pdfs.map(fileRow).join('')}</div>`}).join('');return ls?`<details class="nbx-ch"><summary>${esc(u.t)}</summary>${ls}</details>`:''}).join('');
  tot+=n;return{id,nm,col,n,us}});
 const chips=[['all','الكل']].concat(secs.map(s=>[s.id,s.nm])).map(([k,t])=>`<button class="chip ${sel===k?'on':''}" onclick="NBF_SEL('${k}')">${t}</button>`).join('');
 const body=secs.filter(s=>sel==='all'||sel===s.id).map(s=>`<div class="card" style="border-inline-start:4px solid ${s.col}"><b style="color:${s.col};font-size:17px">${s.nm}</b> <span class="mut">${s.n} ملف</span>${s.n?`<div style="margin-top:8px">${s.us}</div>`:`<div class="mut" style="margin-top:6px">لا توجد ملفات PDF لهذه المادة بعد. ستظهر هنا تلقائيًا عند إضافتها.</div>`}</div>`).join('');
 document.getElementById('main').innerHTML=`<div class="card"><h3 style="margin:0">الملفات</h3><div class="mut" style="margin-top:4px">${tot} ملف PDF مرتبة بالمادة ثم الباب ثم الدرس. كل ملف له «معاينة» داخل التطبيق و«تنزيل».</div><div class="chips" style="margin-top:10px">${chips}</div></div>${body}`};
// videos screen (YouTube only)
window.NBV={screen(){const D=window.YT_DATA||{};let any=0;
 const h=SUBS.map(([id,nm,gv,col])=>{const a=D[id]||[];any+=a.length;return `<div class="card" style="border-inline-start:4px solid ${col}"><b style="color:${col}">${nm}</b>${a.length?a.map(yt).join(''):`<div class="mut" style="margin-top:6px">لم تُضف قوائم يوتيوب لهذه المادة بعد.</div>`}</div>`}).join('');
 document.getElementById('main').innerHTML=`<div class="card"><h3 style="margin:0">الفيديوهات</h3><div class="mut">شرح المدرسين على يوتيوب فقط، لكل مادة. ${any?'':'لم تُضف أي قوائم بعد.'}</div></div>`+h}};
const st=document.createElement('style');st.textContent=`.nbx-fr{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 0;border-top:1px solid rgba(128,128,128,.18)}.nbx-k{color:#06121f;font-weight:800;font-size:12px;padding:3px 9px;border-radius:9px}.nbx-t{flex:1 1 180px;font-size:13.5px}.nbx-mb{font-size:12px;opacity:.7}.nbx-ch{margin-top:8px;border:1px solid rgba(128,128,128,.25);border-radius:12px;padding:8px 12px}.nbx-ch>summary{cursor:pointer;font-weight:800}.nbx-ls{margin-top:10px}a.btn.sm{text-decoration:none;display:inline-flex;align-items:center}`;document.head.appendChild(st);
if(window.NBS_PACK)Object.keys(window.NBS_PACK).forEach(k=>{if(/^(ph|ch)_/.test(k))delete window.NBS_PACK[k]});
})();
