/* ===== core.js ===== */
window.BRAND_NAME="ASCEND";window.BRAND_CREDIT="ASCEND من تطوير محمد حموده";
// ASCEND 2027 core: safe storage, settings, migration, dialogs, toast, helpers.
(function(){
const VERSION='2.1.1';
const K={prog:'mh27',tools:'nib_tools',sched:'nib_sched',set:'nib_settings'};
function jget(k,def,ok){try{const r=localStorage.getItem(k);if(r==null)return def();const v=JSON.parse(r);if(v&&typeof v=='object'&&(!ok||ok(v)))return v}catch(e){}
 try{const r=localStorage.getItem(k);if(r!=null&&!Object.keys(localStorage).some(x=>x.indexOf(k+'__corrupt_')==0))localStorage.setItem(k+'__corrupt_'+Date.now(),r)}catch(e){}return def()}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('تعذر الحفظ على هذا الجهاز (المساحة ممتلئة أو التخزين محظور)');return false}}
const defProg=()=>({done:{}}),defTools=()=>({mistakes:{},exam:null,results:[],practice:{seen:0,correct:0,wrong:0}}),defSched=()=>({items:[]}),defSet=()=>({name:'',fs:100,motion:false,theme:'dark'});
const NB={VERSION,K,jget,jset,
 prog:()=>{const p=jget(K.prog,defProg,v=>v.done&&typeof v.done=='object');p.dts=p.dts||{};p.recent=Array.isArray(p.recent)?p.recent:[];return p},
 tools:()=>{const t=jget(K.tools,defTools,v=>v.mistakes&&Array.isArray(v.results));return t},
 sched:()=>{const s=jget(K.sched,defSched,v=>Array.isArray(v.items));return s},
 settings:()=>{const s=Object.assign(defSet(),jget(K.set,defSet));if(!['dark','light','system'].includes(s.theme))s.theme='dark';return s},
 saveProg:p=>jset(K.prog,p),saveTools:t=>jset(K.tools,t),saveSched:s=>jset(K.sched,s),saveSettings:s=>jset(K.set,s)};
window.NB=NB;
const $=s=>document.querySelector(s);
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(toast._t);toast._t=setTimeout(()=>t.className='',3200)}
NB.toast=toast;
// accessible modal; returns nothing, calls cb on confirm
NB.dialog=function(o){const prev=document.activeElement;const w=document.createElement('div');w.className='modal';w.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-label="${(o.title||'').replace(/"/g,'')}"><h3>${o.title||''}</h3><div class="mut">${o.body||''}</div><div class="row" style="margin-top:16px;justify-content:flex-end">${o.cancel===false?'':`<button class="btn" data-x="0">${o.cancelText||'إلغاء'}</button>`}<button class="btn ${o.danger?'danger':'pri'}" data-x="1">${o.okText||'تأكيد'}</button></div></div>`;document.body.appendChild(w);
 const close=ok=>{w.remove();document.removeEventListener('keydown',kd);if(prev&&prev.focus)try{prev.focus()}catch(e){}if(ok&&o.ok)o.ok()};
 const kd=e=>{if(e.key=='Escape')close(false)};document.addEventListener('keydown',kd);
 w.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b)close(b.dataset.x=='1');else if(e.target==w)close(false)});const ok=w.querySelector('[data-x="1"]');ok.focus()};
NB.esc=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
NB.attr=t=>NB.esc(t).replace(/"/g,'&quot;').replace(/'/g,'&#39;');
NB.strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
// Arabic-aware normalisation for search
NB.norm=t=>String(t||'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
NB.copy=function(text){const done=()=>toast('تم النسخ');if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fb)}else fb();function fb(){try{const a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.opacity=0;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove();done()}catch(e){toast('تعذر النسخ')}}};
NB.dayKey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// week starts Saturday (Egypt school week)
NB.weekStart=d=>{d=new Date(d||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return d};
NB.applySettings=function(){const s=NB.settings();document.documentElement.style.setProperty('--fs',(s.fs||100)/100);document.documentElement.classList.toggle('rm',!!s.motion);document.documentElement.dataset.theme=s.theme||'dark';document.documentElement.style.colorScheme=s.theme==='light'?'light':s.theme==='dark'?'dark':'light dark';const meta=document.querySelector('meta[name=theme-color]');if(meta)meta.content=s.theme==='light'?'#F4F7FB':'#081326'};
NB.applySettings();
// migration: older exports / shapes -> current shapes (additive only, no data dropped)
NB.migrate=function(){const p=NB.prog();let ch=false;if(!p.dts){p.dts={};ch=true}if(!Array.isArray(p.recent)){p.recent=[];ch=true}
 const set=NB.settings();if(!['dark','light','system'].includes(set.theme)){set.theme='dark';NB.saveSettings(set)}
 const t0=NB.tools();if(!t0.practice||typeof t0.practice!='object'){t0.practice={seen:0,correct:0,wrong:0};NB.saveTools(t0)}
 const s=NB.sched();let sc=false;s.items.forEach(x=>{if(typeof x.m!='number'||isNaN(x.m)){x.m=45;sc=true}if(!x.id){x.id='t'+Math.random().toString(36).slice(2,9);sc=true}});
 const wk=NB.dayKey(NB.weekStart());if(s.wk!==wk){if(s.wk){s.hist=s.hist||[];s.hist.push({wk:s.wk,done:s.items.filter(x=>x.done).length,total:s.items.length});s.hist=s.hist.slice(-12);s.items.forEach(x=>{x.done=false})}s.wk=wk;sc=true}
 // one-time: physics chapter 2 split into 5 device lessons (lesson keys l>=4 shift by +4)
 if(!p.mig_ph2split){try{const d=p.done||{};Object.keys(d).forEach(function(k){const a=k.split('|');if(a.length===4&&a[0]==='ph'&&a[1]==='u'&&+a[2]===1&&+a[3]>=4){const nk=[a[0],a[1],a[2],+a[3]+4].join('|');if(!(nk in d))d[nk]=d[k];delete d[k]}});if(p.last&&p.last.s==='ph'&&p.last.sec==='u'&&+p.last.i===1&&+p.last.l>=4)p.last.l=+p.last.l+4;p.mig_ph2split=1;ch=true}catch(e){}}
 const t=NB.tools();let tc=false;if(!t.mistakes||typeof t.mistakes!='object'){t.mistakes={};tc=true}
 if(ch)NB.saveProg(p);if(sc)NB.saveSched(s);if(tc)NB.saveTools(t)};
NB.migrate();
NB.exportData=function(){return JSON.stringify({app:'nibras',v:3,version:VERSION,at:new Date().toISOString(),mh27:localStorage.getItem(K.prog),tools:localStorage.getItem(K.tools),sched:localStorage.getItem(K.sched),backlog:localStorage.getItem('nib_backlog'),settings:localStorage.getItem(K.set)})};
// validate before overwriting anything; returns {ok,err,summary,data}
NB.validateBackup=function(txt){let d;try{d=JSON.parse(txt)}catch(e){return{ok:false,err:'الملف ليس JSON صالحًا'}}
 if(!d||typeof d!='object'||Array.isArray(d))return{ok:false,err:'بنية الملف غير معروفة'};
 const parse=(s,chk)=>{if(s==null)return null;try{const v=typeof s=='string'?JSON.parse(s):s;return chk(v)?v:false}catch(e){return false}};
 const p=parse(d.mh27,v=>v&&v.done&&typeof v.done=='object'),t=parse(d.tools,v=>v&&typeof v.mistakes=='object'&&Array.isArray(v.results)),s=parse(d.sched,v=>v&&Array.isArray(v.items)),st=parse(d.settings,v=>v&&typeof v=='object');
 if(p===false||t===false||s===false||st===false)return{ok:false,err:'جزء من الملف تالف أو بصيغة غير متوقعة، لم يتغير شيء'};
 if(p==null&&t==null&&s==null&&st==null)return{ok:false,err:'الملف لا يحتوي بيانات ASCEND'};
 return{ok:true,data:d,summary:{done:p?Object.keys(p.done).filter(k=>p.done[k]).length:0,mistakes:t?Object.keys(t.mistakes).length:0,results:t?t.results.length:0,tasks:s?s.items.length:0,has:{p:p!=null,t:t!=null,s:s!=null,st:st!=null}}}};
NB.applyBackup=function(d){const pre=NB.exportData();try{localStorage.setItem('nib_prebackup',pre)}catch(e){}
 if(d.mh27!=null)localStorage.setItem(K.prog,typeof d.mh27=='string'?d.mh27:JSON.stringify(d.mh27));if(d.tools!=null)localStorage.setItem(K.tools,typeof d.tools=='string'?d.tools:JSON.stringify(d.tools));if(d.backlog!=null)localStorage.setItem('nib_backlog',typeof d.backlog=='string'?d.backlog:JSON.stringify(d.backlog));if(d.sched!=null)localStorage.setItem(K.sched,typeof d.sched=='string'?d.sched:JSON.stringify(d.sched));if(d.settings!=null)localStorage.setItem(K.set,typeof d.settings=='string'?d.settings:JSON.stringify(d.settings))};
window.addEventListener('error',e=>{try{NB.errs=(NB.errs||0)+1}catch(_){}});
})();


;
/* ===== icons.js ===== */
window.IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',book:'<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4z"/><path d="M20 4h-6"/><path d="M20 4v14h-6"/>',exam:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>',bug:'<path d="M12 8v5"/><circle cx="12" cy="16.5" r=".6"/><path d="M10.3 3.9L2.4 17.6A2 2 0 004.1 20.5h15.8a2 2 0 001.7-2.9L13.7 3.9a2 2 0 00-3.4 0z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',file:'<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/>',check:'<path d="M5 12l5 5 9-10"/>',flame:'<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-6-4-8 0 4-4 6-4 12 0 4 3 7 7 7z"/>',trophy:'<path d="M8 4h8v6a4 4 0 01-8 0z"/><path d="M8 6H4v2a3 3 0 003 3M16 6h4v2a3 3 0 01-3 3M12 14v4M8 21h8M10 18h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',flask:'<path d="M9 3h6M10 3v6L4.5 19a2 2 0 001.8 3h11.4a2 2 0 001.8-3L14 9V3"/><path d="M7.5 15h9"/>',dna:'<path d="M6 3c0 6 12 6 12 12s-12 6-12 6M18 3c0 6-12 6-12 12"/><path d="M8 7h8M8 17h8"/>',pen:'<path d="M4 20l1-5L16 4a2.1 2.1 0 013 3L8 18z"/><path d="M14 6l3 3"/>',abc:'<path d="M3 18l4-11 4 11M4.5 14h5M14 7v11M14 10a4 4 0 110 8M14 18h3"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 2 3 3 6 3s6-1 6-3v-5"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',up:'<path d="M5 15l7-7 7 7"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'};
window.ic=n=>`<svg class="ico" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
window.SUBIC={ph:'bolt',ch:'flask',bi:'dna',ar:'pen',en:'abc'};


;
/* ===== pwa.js ===== */
// ASCEND PWA helper: install prompt, connectivity hint, and offline cache registration.
(function(){
  const NBPWA=window.NBPWA={deferred:null,installed:false,ready:false};
  const banner=()=>document.getElementById('net-status');
  function net(){const b=banner();if(!b)return;const online=navigator.onLine!==false;b.hidden=online;b.classList.toggle('offline',!online);b.classList.toggle('online',online);b.textContent=online?'الاتصال بالإنترنت متاح.':'أنت غير متصل بالإنترنت؛ ستظل الملفات المحفوظة متاحة، بينما قد لا تعمل الفيديوهات والروابط الخارجية.'}
  window.addEventListener('online',net);window.addEventListener('offline',net);
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();NBPWA.deferred=e;window.dispatchEvent(new CustomEvent('nibras:pwa-state'))});
  window.addEventListener('appinstalled',()=>{NBPWA.installed=true;NBPWA.deferred=null;if(window.NB)NB.toast('تم تثبيت ASCEND على جهازك');window.dispatchEvent(new CustomEvent('nibras:pwa-state'))});
  NBPWA.install=async function(){if(NBPWA.installed){if(window.NB)NB.toast('ASCEND مثبت بالفعل');return}if(!NBPWA.deferred){if(window.NB)NB.toast('للتثبيت استخدم قائمة المتصفح: إضافة إلى الشاشة الرئيسية، عند توفرها');return}try{NBPWA.deferred.prompt();const choice=await NBPWA.deferred.userChoice;NBPWA.deferred=null;if(window.NB)NB.toast(choice&&choice.outcome==='accepted'?'جارٍ إكمال تثبيت ASCEND':'تم إلغاء التثبيت')}catch(e){if(window.NB)NB.toast('لم يكتمل التثبيت؛ استخدم قائمة المتصفح')}};
  if('serviceWorker' in navigator && location.protocol!=='file:'){
    const hadCtrl=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadCtrl||window.__nbSWReload)return;window.__nbSWReload=true;location.reload()});window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(e){}}).then(reg=>{NBPWA.ready=true;reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller&&window.NB)NB.toast('يتوفر تحديث جديد لASCEND؛ أعد فتح التطبيق لتطبيقه')})})}).catch(()=>{}));
  }
  document.addEventListener('DOMContentLoaded',net);net();
})();


;
