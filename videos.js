// Videos screen. Only files that really ship inside videos/ are listed. Naming: <subj>_c<chapter>l<lesson>.mp4 (one lesson) or <subj>_c<chapter>.mp4 (a whole chapter).

window.NBVFAIL=function(v){try{
var src=v.getAttribute('src')||'',name=src.split('/').pop(),pr=location.protocol;
var why=(pr==='content:'||/^content/.test(location.href))?'التطبيق مفتوح من مدير الملفات مباشرة فلا يقدر يوصل لباقي الملفات بجواره.':(pr==='file:'?'الملف مش موجود في المسار: '+src:'الفيديو لم يُحمَّل.');
var box=document.createElement('div');box.className='card';box.style.cssText='margin-top:8px;border:1px solid #F4C65B';
box.innerHTML='<div style="font-weight:700">تعذّر تشغيل الفيديو تلقائيًا</div><div class="mut" style="margin-top:6px;line-height:1.9">'+why+'<br>الملف المطلوب: <b dir="ltr">'+name+'</b> (داخل مجلد videos).<br>الحل: فك الضغط عن النسخة كاملة في مجلد واحد وافتح index.html منه بمتصفح الموبايل، أو اختر الفيديو يدويًا من هنا:</div>';
var inp=document.createElement('input');inp.type='file';inp.accept='video/mp4,video/*';inp.style.cssText='margin-top:8px;width:100%';
inp.onchange=function(){var f=inp.files&&inp.files[0];if(!f)return;var n=document.createElement('video');n.controls=true;n.setAttribute('playsinline','');n.style.cssText='width:100%;border-radius:12px;background:#000;margin-top:8px';n.src=URL.createObjectURL(f);box.appendChild(n);n.play&&n.play().catch(function(){})};
box.appendChild(inp);v.replaceWith(box)}catch(e){v.outerHTML='<span class=mut>ملف الفيديو غير موجود بجانب التطبيق. ضع مجلد videos بجوار index.html.</span>'}};
(function(){
window.VIDEOS_DATA=[
{file:'videos/bi_c4.mp4',subj:'bi',title:'المناعة في النبات والإنسان (الفصل الرابع كامل)',mins:12,lessons:['bi_c4l1','bi_c4l2','bi_c4l3','bi_c4l4','bi_c4l5'],note:'فيديو واحد يغطي دروس الفصل الخمسة'}
];
const V=window.VIDEOS_DATA;
// attach chapter videos to their lessons (lesson page shows them)
function attach(){V.forEach(v=>v.lessons.forEach(k=>{const m=k.match(/^(ph|ch|bi|ar|en)_c(\d+)l(\d+)$/);if(!m)return;const S={ph:window.SUBJ_PH,ch:window.SUBJ_CH,bi:window.SUBJ_BI,ar:window.SUBJ_AR,en:window.SUBJ_EN}[m[1]];const u=S&&S.units&&S.units[m[2]-1];const L=u&&u.lessons[m[3]-1];if(L&&!L.vid){L.vid=v.file;L.vidNote=v.lessons.length>1?'هذا الفيديو يغطي الفصل كاملًا: '+v.title:''}}))}
attach();
window.NBV={screen(){const nm={ph:'الفيزياء',ch:'الكيمياء',bi:'الأحياء',ar:'اللغة العربية',en:'اللغة الإنجليزية'};const col={ph:'#27C8F0',ch:'#35D69A',bi:'#81D99B',ar:'#F4C65B',en:'#A78BFA'};
const by={};V.forEach(v=>(by[v.subj]=by[v.subj]||[]).push(v));
document.getElementById('main').innerHTML='<div class="card"><h3 style="margin:0">الفيديوهات</h3><div class="mut">كل فيديو هنا موجود فعلًا داخل مجلد videos بجوار index.html. الفيديوهات التي لم تُنتج بعد لا تظهر.</div></div>'+(V.length?Object.keys(by).map(s=>`<div class="card" style="border-inline-start:4px solid ${col[s]}"><b style="color:${col[s]}">${nm[s]}</b>${by[s].map(v=>`<div style="margin-top:10px"><div style="font-weight:700">${v.title}</div><div class="mut" style="font-size:13px">${v.note||''} · نحو ${v.mins} دقيقة</div><video controls preload="none" playsinline style="width:100%;max-height:70vh;border-radius:12px;background:#000;margin-top:6px" src="${v.file}" onerror="NBVFAIL(this)"></video></div>`).join('')}</div>`).join(''):'<div class="warn">لا توجد فيديوهات بعد.</div>')}};
})();
