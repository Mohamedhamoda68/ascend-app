// Files & sources: real links only (official book PDFs, external exam pages) + a local PDF library (IndexedDB, stays on this device).
(function(){
const BK='https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/';
window.FILES_DATA=[
{group:'كتب الوزارة (طبعة 2026-2027، الصف الثالث الثانوي، الترم الأول)',note:'الروابط تعمل على الإنترنت فقط. المضيف blob.core.windows.net هو خدمة تخزين وليس نطاق الوزارة نفسه، فتحقق من المصدر عند الحاجة.',items:[
['كتاب الكيمياء (الإنجليزية)',BK+'Chemistry_English_Sec3.pdf','رسمي'],['كتاب الفيزياء (الإنجليزية)',BK+'Physics_English_Sec3.pdf','رسمي'],['كتاب اللغة الإنجليزية (الترم الأول)',BK+'English_language_Sec3_tr1.pdf','رسمي']]},
{group:'النماذج الاسترشادية ومواصفات الامتحان 2027 (مصادر خارجية)',note:'صفحات في مواقع إخبارية وتعليمية تشرح النماذج الاسترشادية أو شكل الامتحان. لم أنسخ محتواها، افتحها للاطلاع عليها وراجع النص الرسمي بنفسك.',items:[
['القاهرة مباشر: رابط النماذج الاسترشادية للصف الثالث الثانوي 2027','https://www.cairomubasher.com/255503','خارجي'],
['كشقول: النماذج الاسترشادية للصف الثالث الثانوي 2027','https://www.kashqol.com/276375','خارجي'],
['نذاكر: 5 نماذج استرشادية لغة عربية بالإجابات (إعداد مستر محمود السني)','https://www.nezakr.net/edu/p/2494/','خارجي'],
['بوابة التعليم: مراجعات نهائية مجانية للثانوية العامة','https://www.eltalim.com/13569','خارجي'],
['ليبرالي: استعدادات امتحانات الثانوية العامة 2027 والنماذج الاسترشادية','https://lbraly.com/archives/46422','خارجي'],
['بلدنا اليوم: مواصفات امتحانات الثانوية العامة 2027 (اختيار من متعدد ومقالي)','https://www.baladnaelyoum.com/1161680','خارجي']]}];
const CATS=['كتاب','امتحان / نموذج','ملخص / ملف مدرس','أخرى'];
const E=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
let db=null,cat='all',viewing=null;
function open(){return new Promise((res,rej)=>{if(db)return res(db);if(!window.indexedDB)return rej(new Error('no idb'));const r=indexedDB.open('nibras_lib',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>{db=r.result;res(db)};r.onerror=()=>rej(r.error)})}
const tx=(m,f)=>open().then(d=>new Promise((res,rej)=>{const t=d.transaction('f',m),s=t.objectStore('f'),q=f(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
const L=window.NBLIB={
render(el){L.el=el;el.innerHTML='<div class="card"><h3 style="margin:0">مكتبة PDF على جهازك</h3><div class="mut" id="lmsg">جارٍ التحميل…</div></div>';tx('readonly',s=>s.getAll()).then(list=>L.draw(list||[])).catch(()=>{el.innerHTML='<div class="warn">مكتبة PDF غير متاحة في هذا المتصفح أو الوضع الخاص (التخزين المحلي محظور).</div>'})},
draw(list){const el=L.el;if(!el)return;const shown=list.filter(f=>cat=='all'||f.cat==cat);
el.innerHTML=`<div class="card"><h3 style="margin:0 0 4px">مكتبة PDF على جهازك</h3><div class="mut">استورد ملفات PDF من جهازك (كتب، امتحانات، ملخصات) لتقرأها داخل التطبيق دون إنترنت. تبقى على هذا الجهاز فقط ولا تدخل في النسخة الاحتياطية.</div>
<div class="row" style="margin-top:12px;gap:10px"><select id="lcat" aria-label="تصنيف الملف الجديد">${CATS.map(c=>`<option>${c}</option>`).join('')}</select><label class="btn pri" tabindex="0">استيراد PDF<input type="file" id="lfile" accept="application/pdf,.pdf" multiple style="display:none"></label></div></div>
<div class="chips" role="group" aria-label="تصفية التصنيف">${['all'].concat(CATS).map(c=>`<button class="chip ${cat==c?'on':''}" aria-pressed="${cat==c}" data-c="${c}">${c=='all'?'الكل':c}</button>`).join('')}</div>
${shown.length?shown.map(f=>`<div class="card" style="padding:14px"><div class="row spread"><div style="min-width:0"><b style="unicode-bidi:plaintext;word-break:break-all">${E(f.name)}</b><div class="mut" style="font-size:13px">${E(f.cat)} • ${(f.size/1048576).toFixed(2)} م.ب • ${new Date(f.at).toLocaleDateString('ar-EG')}</div></div><div class="row"><button class="btn pri" data-o="${f.id}">قراءة</button><button class="btn danger" data-d="${f.id}">حذف</button></div></div></div>`).join(''):'<div class="card mut" style="text-align:center">'+(list.length?'لا ملفات في هذا التصنيف.':'لا توجد ملفات مستوردة بعد.')+'</div>'}
<div id="lview"></div>`;
el.querySelector('#lfile').onchange=ev=>L.add([...ev.target.files]);
el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;L.render(el)});
el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>L.view(+b.dataset.o));
el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>NB.dialog({title:'حذف الملف من مكتبتك؟',body:'يُحذف من هذا الجهاز فقط.',danger:true,okText:'احذف',ok:()=>tx('readwrite',s=>s.delete(+b.dataset.d)).then(()=>L.render(el))}))},
async add(fs){const c=document.querySelector('#lcat').value;let n=0;for(const f of fs){if(!/\.pdf$/i.test(f.name)&&f.type!='application/pdf'){NB.toast('تم تجاهل ملف ليس PDF: '+f.name);continue}if(f.size>150*1048576){NB.toast('الملف أكبر من 150 م.ب: '+f.name);continue}try{await tx('readwrite',s=>s.add({name:f.name,cat:c,size:f.size,at:Date.now(),blob:f}));n++}catch(e){NB.toast('تعذر حفظ '+f.name+' (المساحة ممتلئة؟)')}}if(n)NB.toast('تم استيراد '+n+' ملف');L.render(L.el)},
view(id){tx('readonly',s=>s.get(id)).then(f=>{if(!f)return;if(viewing)URL.revokeObjectURL(viewing);viewing=URL.createObjectURL(f.blob);const v=L.el.querySelector('#lview');v.innerHTML=`<div class="card"><div class="row spread"><b style="unicode-bidi:plaintext">${E(f.name)}</b><div class="row"><a class="btn" href="${viewing}" target="_blank" rel="noopener">فتح في تبويب</a><a class="btn" href="${viewing}" download="${E(f.name)}">تنزيل</a></div></div><iframe class="pdfv" src="${viewing}" title="${E(f.name)}"></iframe><div class="mut" style="font-size:13px;margin-top:6px">إن لم يظهر الملف داخل الصفحة فمتصفحك لا يدعم العرض المدمج، استخدم "فتح في تبويب" أو "تنزيل".</div></div>`;v.scrollIntoView({behavior:'smooth'})})}};
})();

