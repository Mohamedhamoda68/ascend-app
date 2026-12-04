// "ملفاتك كلها هنا": per subject, per lesson in order. Lists only PDFs that exist (files_data.js).
(function(){
const D=window.NBF_DATA||{};
const KINDS=[['notes','ملزمة الشرح','#27C8F0'],['review','مراجعة سريعة','#F4C65B'],['laws','القوانين','#A78BFA'],['defs','التعريفات','#35D69A'],['questions','أسئلة وتدريبات','#FF8A65']];
const SUBS=[['ph','الفيزياء','SUBJ_PH','#27C8F0'],['ch','الكيمياء','SUBJ_CH','#35D69A'],['bi','الأحياء','SUBJ_BI','#81D99B'],['ar','اللغة العربية','SUBJ_AR','#F4C65B'],['en','اللغة الإنجليزية','SUBJ_EN','#A78BFA']];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.NBF={screen(){
 let tot=0;Object.keys(D).forEach(k=>tot+=Object.keys(D[k]).length);
 const open=window.NBF_OPEN=window.NBF_OPEN||{};
 const body=SUBS.map(([id,nm,gv,col])=>{const S=window[gv];if(!S||!S.units)return'';
  let n=0;const us=S.units.map((u,ui)=>{const ls=(u.lessons||[]).map((L,li)=>{const k=id+'_c'+(ui+1)+'l'+(li+1),f=D[k]||{};n+=Object.keys(f).length;
    const has=Object.keys(f).length;
    return `<div style="padding:8px 0;border-top:1px solid rgba(128,128,128,.2)"><div style="font-weight:600;font-size:14px">${esc(L.t)}</div>${has?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${KINDS.filter(x=>f[x[0]]).map(x=>`<a href="#" onclick="NBPDF.open('${f[x[0]]}','${x[1]}');return false" style="text-decoration:none;color:#06121f;background:${x[2]};padding:6px 10px;border-radius:10px;font-size:12.5px;font-weight:700">📄 ${x[1]}</a>`).join('')}</div>`:`<div class="mut" style="font-size:12px;margin-top:2px">ملفات هذا الدرس لم تُجهَّز بعد</div>`}</div>`}).join('');
    return `<div style="margin-top:8px"><div style="font-weight:700;color:${col}">${esc(u.t)}</div>${ls}</div>`}).join('');
  return `<details class="card" style="border-inline-start:4px solid ${col}" ${open[id]||n?'open':''} ontoggle="NBF_OPEN['${id}']=this.open"><summary style="cursor:pointer;font-weight:800;font-size:16px;color:${col}">${nm} <span class="mut" style="font-size:12px;font-weight:400">· ${n} ملف جاهز</span></summary>${us}</details>`}).join('');
 const exb=SUBS.map(([id,nm,gv,col])=>{const S=window[gv];if(!S||!S.units)return'';const bs=S.units.map((u,ui)=>{const p='exams/'+id+'/'+id+'_c'+(ui+1)+'_exam.pdf';return window.NBPDF&&NBPDF.has(p)?`<a href="#" onclick="NBPDF.open('${p}','امتحان الوحدة ${ui+1}');return false" style="text-decoration:none;color:#06121f;background:#FF7AA2;padding:6px 10px;border-radius:10px;font-size:12.5px;font-weight:700">📝 ${esc(u.t)}</a>`:''}).join('');return bs?`<div style="margin-top:8px"><div style="font-weight:700;color:${col}">${nm}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${bs}</div></div>`:''}).join('');
 const unb=SUBS.map(([id,nm,gv,col])=>{const S=window[gv];if(!S||!S.units)return'';const mk=(p,t,c)=>window.NBPDF&&NBPDF.has(p)?`<a href="#" onclick="NBPDF.open('${p}','${t}');return false" style="text-decoration:none;color:#06121f;background:${c};padding:5px 9px;border-radius:10px;font-size:12px;font-weight:700">${t}</a>`:'';
  const rows=S.units.map((u,ui)=>{const b='units/'+id+'/'+id+'_c'+(ui+1)+'_';const bs=mk(b+'book.pdf','📘 ملزمة الباب كاملة','#27C8F0')+mk(b+'review.pdf','مراجعة','#F4C65B')+mk(b+'summary.pdf','ملخص','#35D69A')+mk(b+'qs.pdf','أسئلة','#FF8A65');return bs?`<div style="margin-top:8px"><div style="font-size:13.5px;font-weight:600">${esc(u.t)}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:5px">${bs}</div></div>`:''}).join('');
  const fp='exams/'+id+'/'+id+'_full.pdf';const full=mk(fp,'📝 امتحان شامل على المادة','#FF7AA2');
  return rows||full?`<details class="card" style="border-inline-start:4px solid ${col}"><summary style="cursor:pointer;font-weight:800;font-size:16px;color:${col}">${nm}: مراجعات وملخصات وأسئلة الوحدات</summary>${full?`<div style="margin-top:8px">${full}</div>`:''}${rows}</details>`:''}).join('');
 const exCard=exb?`<details class="card" open><summary style="cursor:pointer;font-weight:800;font-size:16px">امتحانات الوحدات (اختيار من متعدد)</summary>${exb}</details>`:'';
 document.getElementById('main').innerHTML=`<div class="card"><h3 style="margin:0">ملفاتك كلها هنا</h3><div class="mut" style="margin-top:4px">كل مادة، وملفات كل درس بترتيب الدروس: ملزمة شرح منظمة، مراجعة سريعة، قوانين مشروحة، تعريفات مهمة، وأسئلة وتدريبات. ${window.NB_PART?`<b>هذه النسخة تحتوي ملفات PDF لـ: ${esc(window.NB_PART)}</b>. باقي الملفات في النسخ الأخرى. `:''}المعروض هو الملفات الجاهزة فعلًا (${tot} ملف حاليًا). الدروس التي لم تُجهَّز بعد مكتوب عليها ذلك صراحة.</div></div>`+exCard+unb+body}};
})();

