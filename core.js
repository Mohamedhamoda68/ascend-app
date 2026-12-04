window.BRAND_NAME="ASCEND";window.BRAND_CREDIT="ASCEND من تطوير محمد حمودة";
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

