(function(){var S=[["PH","b_phch.js"],["EN","b_en.js"],["BI","b_bi.js?v=1f979af5"],["AR","b_ar.js?v=215f11a7"],["GEO","b_geo.js?v=937fe8c6"]];var A=["new_extra.js?v=abcfe23d","yt_fill.js?v=0ea70d31","ar_why.js","q_why.js","b_tools.js?v=5fa0e1b4","b_rich.js","b_lib.js","ph_old_explain.js?v=7154f1c1","ch_old_explain.js?v=b3b63976"];function one(src,del){return new Promise(function(res){if(del){try{delete window["SUBJ_"+del]}catch(e){}}var s=document.createElement("script");s.src=src;s.async=false;s.onload=function(){res()};s.onerror=function(){res()};(document.body||document.documentElement).appendChild(s)})}function run(i,j){if(i<S.length){one(S[i][1],S[i][0]).then(function(){run(i+1,0)});return}if(j<A.length){one(A[j]).then(function(){run(i,j+1)});return}try{if(window.__YT_RESTORE)window.__YT_RESTORE()}catch(e){}try{if(typeof R==="function")R()}catch(e){}}function start(){var go=function(){run(0,0)};if(window.ASCEND&&window.ASCEND.ready)window.ASCEND.ready(go);else setTimeout(go,2000)}if(document.readyState==="complete")setTimeout(start,200);else window.addEventListener("load",function(){setTimeout(start,200)});})();
;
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

;
window.IC={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',book:'<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4z"/><path d="M20 4h-6"/><path d="M20 4v14h-6"/>',exam:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>',bug:'<path d="M12 8v5"/><circle cx="12" cy="16.5" r=".6"/><path d="M10.3 3.9L2.4 17.6A2 2 0 004.1 20.5h15.8a2 2 0 001.7-2.9L13.7 3.9a2 2 0 00-3.4 0z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>',file:'<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/>',check:'<path d="M5 12l5 5 9-10"/>',flame:'<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-6-4-8 0 4-4 6-4 12 0 4 3 7 7 7z"/>',trophy:'<path d="M8 4h8v6a4 4 0 01-8 0z"/><path d="M8 6H4v2a3 3 0 003 3M16 6h4v2a3 3 0 01-3 3M12 14v4M8 21h8M10 18h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',flask:'<path d="M9 3h6M10 3v6L4.5 19a2 2 0 001.8 3h11.4a2 2 0 001.8-3L14 9V3"/><path d="M7.5 15h9"/>',dna:'<path d="M6 3c0 6 12 6 12 12s-12 6-12 6M18 3c0 6-12 6-12 12"/><path d="M8 7h8M8 17h8"/>',pen:'<path d="M4 20l1-5L16 4a2.1 2.1 0 013 3L8 18z"/><path d="M14 6l3 3"/>',abc:'<path d="M3 18l4-11 4 11M4.5 14h5M14 7v11M14 10a4 4 0 110 8M14 18h3"/>',left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 2 3 3 6 3s6-1 6-3v-5"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',up:'<path d="M5 15l7-7 7 7"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'};
window.ic=n=>`<svg class="ico" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
window.SUBIC={ph:'bolt',ch:'flask',bi:'dna',ar:'pen',en:'abc'};

;
window.VIZ=window.VIZ||{};
VIZ.ohm=function(el){el.innerHTML=`<div class="card">محاكي قانون أوم (حساب حقيقي): V <input type=range min=1 max=24 value=12 id=v> <b id=vv></b> فولت &nbsp; R <input type=range min=1 max=20 value=4 id=r> <b id=rv></b> Ω<div id=o style="font-size:22px"></div></div>`;const u=()=>{const V=+el.querySelector('#v').value,R=+el.querySelector('#r').value;el.querySelector('#vv').textContent=V;el.querySelector('#rv').textContent=R;el.querySelector('#o').textContent='I = V/R = '+(V/R).toFixed(3)+' A'};el.addEventListener('input',u);u()};
VIZ.rcalc=function(el){el.innerHTML=`<div class="card">حاسبة التوالي والتوازي: المقاومات (Ω، بفواصل): <input id=rs value="25,70,85" style="width:50%"> الجهد V: <input id=vv type=number value=45 style="width:70px"><div id=o></div></div>`;const u=()=>{const a=el.querySelector('#rs').value.split(',').map(Number).filter(x=>x>0),V=+el.querySelector('#vv').value;if(!a.length)return;const s=a.reduce((x,y)=>x+y,0),p=1/a.reduce((x,y)=>x+1/y,0);el.querySelector('#o').innerHTML=`<p>توالي: R = ${s.toFixed(3)} Ω ، I = ${(V/s).toFixed(4)} A</p><p>توازي: R = ${p.toFixed(3)} Ω ، التيارات: ${a.map(r=>(V/r).toFixed(3)).join(' + ')} = ${(V/p).toFixed(3)} A</p>`};el.addEventListener('input',u);u()};
VIZ.kirch=function(el){el.innerHTML=`<div class="card"><b>محاكي كيرشوف (دائرة بمسارين):</b><div class="mut">فرعان بطارية في كل منهما (E1,r1+R1) و(E2,r2+R2) وفرع ثالث مقاومته R3 مشترك. التيارات I1 وI2 تدخل النقطة a وI3 يخرج.</div>E1 <input id=e1 type=number value=10 style="width:60px"> R1 <input id=r1 type=number value=2 style="width:60px"> E2 <input id=e2 type=number value=6 style="width:60px"> R2 <input id=r2 type=number value=4 style="width:60px"> R3 <input id=r3 type=number value=8 style="width:60px"><div id=o></div></div>`;const u=()=>{const g=i=>+el.querySelector('#'+i).value,E1=g('e1'),R1=g('r1'),E2=g('e2'),R2=g('r2'),R3=g('r3');
// KCL: I1+I2=I3 ; KVL: E1=I1R1+I3R3 ; E2=I2R2+I3R3 ; solve I3
const d=(1/R1+1/R2+1/R3);const V=(E1/R1+E2/R2)/d;const I1=(E1-V)/R1,I2=(E2-V)/R2,I3=V/R3;
el.querySelector('#o').innerHTML=`<p>I1 = ${I1.toFixed(3)} A ، I2 = ${I2.toFixed(3)} A ، I3 = ${I3.toFixed(3)} A</p><p>تحقق KCL: I1 + I2 = ${(I1+I2).toFixed(3)} = I3 ✓</p><p>تحقق KVL مسار 1: ${E1} = ${(I1*R1+I3*R3).toFixed(3)} ✓</p><p class=mut>الإشارة السالبة = الاتجاه الحقيقي عكس المفروض.</p>`};el.addEventListener('input',u);u()};
window.VIZ=window.VIZ||{};
VIZ.mag=function(el){el.innerHTML=`<div class="card"><b>حاسبة المجال المغناطيسي (حساب حقيقي، μ₀ = 4π×10⁻⁷)</b><div class="row">النوع: <select id=t><option value=w>سلك مستقيم</option><option value=c>ملف دائري</option><option value=s>ملف لولبي</option></select></div><div class="row">I (A) <input id=i type=number value=10 style="width:80px"> d أو r أو L (m) <input id=d type=number value=0.1 step=any style="width:90px"> N <input id=n type=number value=1 style="width:80px"></div><div id=o style="font-size:20px"></div><div class="mut">سلك: B=μ₀I/(2πd). ملف دائري: B=μ₀NI/(2r). لولبي: B=μ₀NI/L.</div></div>`;const u=()=>{const g=i=>+el.querySelector('#'+i).value,t=el.querySelector('#t').value,I=g('i'),d=g('d'),N=g('n'),m=4*Math.PI*1e-7;let B=t=='w'?m*I/(2*Math.PI*d):t=='c'?m*N*I/(2*d):m*N*I/d;el.querySelector('#o').textContent='B = '+B.toExponential(4)+' T'};el.addEventListener('input',u);el.addEventListener('change',u);u()};
VIZ.shunt=function(el){el.innerHTML=`<div class="card"><b>محول الجلفانومتر إلى أميتر أو فولتميتر</b><div class="row">Rg (Ω) <input id=rg type=number value=2 step=any style="width:80px"> Ig (A) <input id=ig type=number value=0.005 step=any style="width:90px"></div><div class="row">أقصى تيار I (A) <input id=I type=number value=10 style="width:80px"> أقصى جهد V (V) <input id=V type=number value=50 style="width:80px"></div><div id=o></div><div class="mut">Rs = Ig·Rg/(I−Ig) على التوازي. Rm = (V−Ig·Rg)/Ig على التوالي.</div></div>`;const u=()=>{const g=i=>+el.querySelector('#'+i).value,Rg=g('rg'),Ig=g('ig'),I=g('I'),V=g('V');let h='';if(I>Ig)h+=`<p>أميتر: Rs = ${(Ig*Rg/(I-Ig)).toPrecision(5)} Ω (توازي)</p>`;else h+='<p>أقصى تيار يجب أن يكون أكبر من Ig</p>';if(V>Ig*Rg)h+=`<p>فولتميتر: Rm = ${((V-Ig*Rg)/Ig).toPrecision(7)} Ω (توالي)</p>`;el.querySelector('#o').innerHTML=h};el.addEventListener('input',u);u()};
VIZ.gen=function(el){el.innerHTML=`<div class="card">محاكي المولد (حساب حقيقي: emf = N B A ω sinθ) <br>N <input type=range min=10 max=500 value=100 id=gn><b id=gnv></b> &nbsp; B(T) <input type=range min=1 max=100 value=10 id=gb><b id=gbv></b>×10⁻² &nbsp; A(m²) <input type=range min=1 max=50 value=21 id=ga><b id=gav></b>×10⁻² &nbsp; f(Hz) <input type=range min=1 max=60 value=50 id=gf><b id=gfv></b><canvas id=gc width=520 height=170 style="width:100%;background:#fff;border-radius:8px"></canvas><div id=go style="font-size:18px"></div></div>`;const q=s=>el.querySelector(s);const u=()=>{const N=+q('#gn').value,B=q('#gb').value/100,A=q('#ga').value/100,f=+q('#gf').value;q('#gnv').textContent=N;q('#gbv').textContent=q('#gb').value;q('#gav').textContent=q('#ga').value;q('#gfv').textContent=f;const w=2*Math.PI*f,E=N*B*A*w;q('#go').textContent='emf_max = '+E.toFixed(2)+' V ، القيمة الفعالة = '+(0.707*E).toFixed(2)+' V ، عند 30°: '+(E*0.5).toFixed(2)+' V';const c=q('#gc'),x=c.getContext('2d');x.clearRect(0,0,520,170);x.strokeStyle='#999';x.beginPath();x.moveTo(0,85);x.lineTo(520,85);x.stroke();x.strokeStyle='#1565c0';x.lineWidth=2;x.beginPath();for(let i=0;i<=520;i++){const th=i/520*4*Math.PI;const y=85-75*Math.sin(th);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke();x.fillStyle='#333';x.fillText('دورتان كاملتان: القمة = emf_max',8,14)};el.addEventListener('input',u);u()};
VIZ.trans=function(el){el.innerHTML=`<div class="card">محاكي المحول: Vp <input type=range min=10 max=500 value=220 id=tv><b id=tvv></b> V &nbsp; Np <input type=range min=50 max=2000 step=10 value=1100 id=tn><b id=tnv></b> &nbsp; Ns <input type=range min=10 max=4000 step=10 value=40 id=ts><b id=tsv></b> &nbsp; كفاءة % <input type=range min=50 max=100 value=100 id=te><b id=tev></b> &nbsp; Ip(A) <input type=range min=1 max=50 value=10 id=ti><b id=tiv></b>×10⁻²<div id=to style="font-size:18px"></div></div>`;const q=s=>el.querySelector(s);const u=()=>{const Vp=+q('#tv').value,Np=+q('#tn').value,Ns=+q('#ts').value,e=q('#te').value/100,Ip=q('#ti').value/100;['v','n','s','e','i'].forEach(k=>q('#t'+k+'v').textContent=q('#t'+k).value);const Vs=Vp*Ns/Np,Is=e*Vp*Ip/Vs;q('#to').innerHTML='Vs = Vp·Ns/Np = '+Vs.toFixed(2)+' V ('+(Ns>Np?'رافع':Ns<Np?'خافض':'متساوٍ')+') ، Is = η·Vp·Ip/Vs = '+Is.toFixed(3)+' A'};el.addEventListener('input',u);u()};
VIZ.rlc=function(el){el.innerHTML=`<div class="card">محاكي دائرة RLC على التوالي (حساب حقيقي)<br>R(Ω) <input type=range min=1 max=200 value=40 id=rr><b id=rrv></b> &nbsp; L(mH) <input type=range min=1 max=1000 value=100 id=rl><b id=rlv></b> &nbsp; C(μF) <input type=range min=1 max=200 value=40 id=rc><b id=rcv></b> &nbsp; f(Hz) <input type=range min=5 max=500 value=50 id=rf><b id=rfv></b> &nbsp; V(volt) <input type=range min=1 max=300 value=100 id=rv><b id=rvv></b><div id=ro style="font-size:17px;line-height:1.9"></div></div>`;const q=s=>el.querySelector(s);const u=()=>{['r','l','c','f','v'].forEach(k=>q('#r'+k+'v').textContent=q('#r'+k).value);const R=+q('#rr').value,L=q('#rl').value/1000,C=q('#rc').value*1e-6,f=+q('#rf').value,V=+q('#rv').value;const w=2*Math.PI*f,XL=w*L,XC=1/(w*C),Z=Math.sqrt(R*R+(XL-XC)**2),I=V/Z,ph=Math.atan2(XL-XC,R)*180/Math.PI,f0=1/(2*Math.PI*Math.sqrt(L*C));q('#ro').innerHTML='X_L = 2πfL = '+XL.toFixed(1)+' Ω ، X_C = 1/(2πfC) = '+XC.toFixed(1)+' Ω<br>Z = √(R²+(X_L−X_C)²) = '+Z.toFixed(1)+' Ω ، I = V/Z = '+I.toFixed(3)+' A<br>زاوية الطور θ = '+ph.toFixed(1)+'° → '+(Math.abs(XL-XC)<0.5?'رنين (الدائرة مقاومة صرفة)':XL>XC?'الدائرة حثية (الجهد يتقدم التيار)':'الدائرة سعوية (الجهد يتأخر عن التيار)')+'<br>تردد الرنين f₀ = 1/(2π√LC) = '+f0.toFixed(1)+' Hz ، القدرة = I²R = '+(I*I*R).toFixed(2)+' W'};el.addEventListener('input',u);u()};
VIZ.pe=function(el){el.innerHTML=`<div class="card">محاكي التأثير الكهروضوئي (معادلة أينشتاين، قيم تجريبية للمحاكاة)<br>دالة الشغل E<sub>w</sub> (eV) <input type=range min=10 max=60 value=23 id=pw><b id=pwv></b>×0.1 &nbsp; تردد الضوء ν (×10¹⁴ Hz) <input type=range min=1 max=20 value=8 id=pf><b id=pfv></b> &nbsp; شدة الضوء <input type=range min=1 max=10 value=5 id=pi><b id=piv></b><div id=po style="font-size:17px;line-height:1.9"></div></div>`;const q=s=>el.querySelector(s);const u=()=>{['w','f','i'].forEach(k=>q('#p'+k+'v').textContent=q('#p'+k).value);const Ew=q('#pw').value/10,nu=q('#pf').value*1e14,I=+q('#pi').value,h=6.625e-34,e=1.6e-19;const E=h*nu/e,nu0=Ew*e/h;let t='طاقة الفوتون hν = '+E.toFixed(2)+' eV ، التردد الحرج ν₀ = E_w/h = '+(nu0/1e14).toFixed(2)+'×10¹⁴ Hz<br>';if(E<Ew)t+='<b>لا تنبعث إلكترونات</b> مهما زادت الشدة (hν < E_w)';else{const KE=E-Ew;t+='الطاقة الحركية العظمى = hν − E_w = '+KE.toFixed(2)+' eV ، السرعة = '+Math.sqrt(2*KE*e/9.1e-31).toExponential(2)+' m/s<br>التيار الضوئي النسبي ∝ الشدة = '+I+' (الشدة لا تغير الطاقة الحركية)'}q('#po').innerHTML=t};el.addEventListener('input',u);u()};
VIZ.bohr=function(el){el.innerHTML=`<div class="card">محاكي ذرة الهيدروجين (E<sub>n</sub> = −13.6/n² eV)<br>المستوى الابتدائي n<sub>i</sub> <input type=range min=2 max=8 value=3 id=bi><b id=biv></b> &nbsp; المستوى النهائي n<sub>f</sub> <input type=range min=1 max=7 value=2 id=bf><b id=bfv></b><svg id=bs viewBox="0 0 300 200" style="width:100%;max-width:420px;background:#fff;border-radius:8px"></svg><div id=bo style="font-size:17px;line-height:1.9"></div></div>`;const q=s=>el.querySelector(s);const u=()=>{const ni=+q('#bi').value,nf=+q('#bf').value;q('#biv').textContent=ni;q('#bfv').textContent=nf;let svg='<circle cx=150 cy=100 r=6 fill=red />';for(let n=1;n<=8;n++){svg+='<circle cx=150 cy=100 r='+(n*n*1.3+8)+' fill=none stroke=#bbb />'}const rr=n=>n*n*1.3+8;if(ni>nf){svg+='<circle cx='+(150+rr(ni))+' cy=100 r=4 fill=#1565c0 /><line x1='+(150+rr(ni))+' y1=100 x2='+(150+rr(nf))+' y2=100 stroke=#e65100 stroke-width=2 stroke-dasharray="4 3" /><circle cx='+(150+rr(nf))+' cy=100 r=4 fill=#2e7d32 />'}q('#bs').innerHTML=svg;if(ni<=nf){q('#bo').textContent='اختر n_i أكبر من n_f لانبعاث فوتون (انتقال لأسفل).';return}const E=13.6*(1/(nf*nf)-1/(ni*ni)),lam=6.625e-34*3e8/(E*1.6e-19)*1e9;const ser={1:'ليمان (فوق بنفسجي)',2:'بالمر (مرئي)',3:'باشن (تحت حمراء)',4:'براكت (تحت حمراء)',5:'فوند (تحت حمراء بعيدة)'}[nf]||'سلسلة أعلى';q('#bo').innerHTML='E_i = '+(-13.6/(ni*ni)).toFixed(3)+' eV ، E_f = '+(-13.6/(nf*nf)).toFixed(3)+' eV<br>طاقة الفوتون hν = E_i − E_f = '+E.toFixed(3)+' eV = '+(E*1.6e-19).toExponential(3)+' J<br>الطول الموجي λ = hc/E = '+lam.toFixed(1)+' nm → سلسلة '+ser};el.addEventListener('input',u);u()};

;
// ASCEND tools: exam engine, mistakes (spaced repetition 1/3/7/14/30), search, schedule + Pomodoro, backup.
(function(){
const $=s=>document.querySelector(s),NB=window.NB,E=NB.esc,A=NB.attr,ic=window.ic;
const ST=()=>NB.tools(),SV=o=>NB.saveTools(o);
const SCOL={ph:'#22d3ee',ch:'#a78bfa',bi:'#34d399',ar:'#fbbf24',en:'#60a5fa',geo:'#C9A227'};
const SUBS=()=>window.ALL_SUBJ()||[];
const col=n=>{const s=SUBS().find(x=>x.name==n);return SCOL[s&&s.id]||'#22d3ee'};
const DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const todayName=()=>DAYS[(new Date().getDay()+1)%7];
const icm=(n,sty)=>ic(n).replace('class="ico"',`class="ico" style="${sty}"`);
function head(icon,title,sub){return `<div class="card"><h3 style="margin:0 0 4px">${icm(icon,'vertical-align:-5px;color:var(--cy)')} ${title}</h3><div class="mut">${sub}</div></div>`}
// question bank (ids unchanged from v1 so saved mistakes keep matching)
function bank(subj){const out=[];SUBS().filter(s=>!subj||s.id==subj).forEach(s=>{const add=(L,where,sec,ui,li)=>{(L.q||[]).forEach((q,i)=>out.push({id:q._id||s.id+'|'+where+'|'+i+'|'+String(q.q||'').slice(0,20),kind:'q',subj:s.name,sid:s.id,where,q:q.q,o:q.o,a:q.a,why:q.why||'',sec,ui,li,lt:L.t,src:'سؤال سريع من إعداد التطبيق (غير رسمي) مرتبط بدرس: '+L.t,lv:0}));(L.qb||[]).forEach((q,i)=>out.push({id:q._id||s.id+'|'+where+'|qb|'+i+'|'+String(q.q||'').slice(0,20),kind:'qb',subj:s.name,sid:s.id,where,q:q.q,o:q.o,a:q.a,why:q.why||'',ox:q.ox||null,sec,ui,li,lt:L.t,src:'بنك أسئلة من إعداد التطبيق (غير رسمي) مرتبط بدرس: '+L.t,lv:Number(q.lv)||0}))};
(s.foundation||[]).forEach((L,i)=>add(L,'تأسيس','f',i,0));(s.units||[]).forEach((u,ui)=>u.lessons.forEach((L,li)=>add(L,u.t,'u',ui,li)))});return out}
const openL=q=>q&&q.sid&&q.sec?`<button class="btn sm" onclick="st={s:'${q.sid}',sec:'${q.sec}',i:${q.ui},l:${q.li}};R()">فتح الدرس</button>`:'';
const T=window.TOOLS={};T.bank=bank;
try{window.AD={bank:bank,SUBS:SUBS,state:function(){try{return st||{}}catch(e){return window.st||{}}}}}catch(e){}
// ---------------- exam ----------------
T.examHome=function(){const subs=SUBS(),t=ST(),res=t.results.slice(-5).reverse(),lastO=T._opt||{};const total=bank('').length;
$('#main').innerHTML=head('exam','الامتحان','أسئلة التدريب السريع وبنك الأسئلة المتدرج داخل الدروس. جميعها من إعداد التطبيق وليست أسئلة وزارة أو امتحانات رسمية. مؤقت، علامة مراجعة، حفظ تلقائي، وتحليل النتيجة.')+
(t.exam?`<div class="card cont2"><div class="row spread"><div><b>امتحان غير منتهٍ</b><div class="mut">سؤال ${t.exam.i+1} من ${t.exam.qs.length} • أُجيب ${Object.keys(t.exam.ans).length} • محفوظ تلقائيًا</div></div><div class="row"><button class="btn pri" onclick="TOOLS.resumeExam()">${ic('play')} متابعة</button><button class="btn danger" onclick="TOOLS.discardExam()">إلغاء الامتحان</button></div></div></div>`:'')+
`<div class="card"><h3 style="margin-top:0">امتحان جديد</h3><div class="row" style="gap:14px;align-items:flex-end"><label class="mut">المادة<br><select id=xs onchange="TOOLS.xsum()"><option value="">كل المواد</option>${subs.map(s=>`<option value="${s.id}" ${lastO.sid==s.id?'selected':''}>${s.name}</option>`).join('')}</select></label><label class="mut">عدد الأسئلة<br><select id=xc onchange="TOOLS.xsum()">${[10,20,30,50].map(n=>`<option ${(lastO.cnt||20)==n?'selected':''}>${n}</option>`).join('')}</select></label><label class="mut">المدة بالدقائق<br><input id=xm type=number min=1 max=300 value="${lastO.mins||20}" style="width:90px"></label></div><div id="xinfo" class="mut" style="margin-top:10px"></div>
<ul class="mut" style="margin:10px 0"><li>تُسحب الأسئلة من التدريب السريع وبنك الأسئلة المتدرج (سهل ومتوسط وصعب وتحدٍّ)، بحسب المتاح في الدروس المكتملة داخل التطبيق.</li><li>يمكنك التنقل بين الأسئلة ووضع علامة مراجعة، وكل إجابة تُحفظ فورًا.</li><li>عند نهاية الوقت يُنهى الامتحان تلقائيًا. إن أغلقت التطبيق يتوقف العدّاد ويُستأنف عند المتابعة.</li><li>الإجابات الخاطئة تدخل دفتر الأخطاء للمراجعة المتباعدة.</li></ul><button class="btn pri" onclick="TOOLS.start()">${ic('play')} ابدأ الامتحان</button></div>`+
(res.length?`<h3 class="sec">آخر النتائج</h3>`+res.map(r=>{const p=Math.round(100*r.c/r.n);return `<div class="card" style="padding:14px"><div class="row spread"><span class="mut">${new Date(r.d).toLocaleDateString('ar-EG')}</span><b>${r.c} / ${r.n} (${p}%)</b></div><div class="bar ${p>=80?'g':p>=50?'':'e'}" style="margin-top:8px"><i style="width:${p}%"></i></div></div>`}).join(''):'');T.xsum()};
T.xsum=function(){const e=$('#xinfo');if(!e)return;const n=bank($('#xs').value).length,c=+$('#xc').value;e.innerHTML=n?`المتاح في هذا الاختيار: <b>${n}</b> سؤال${n<c?` (أقل من المطلوب، سيُستخدم المتاح كله)`:''}.`:'<span style="color:var(--bad)">لا توجد أسئلة متاحة لهذه المادة بعد.</span>'};
T.start=function(o){o=o||{sid:$('#xs').value,cnt:+$('#xc').value||20,mins:+$('#xm').value||20};o.mins=Math.max(1,Math.min(300,o.mins));const pool=bank(o.sid);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}const count=Math.max(1,Math.min(50,parseInt(o.cnt,10)||20));const b=pool.slice(0,count);
if(!b.length){NB.toast('لا توجد أسئلة كافية بعد');return}T._opt=o;const t=ST();t.exam={qs:b,ans:{},flag:{},end:Date.now()+o.mins*60000,start:Date.now(),i:0,mins:o.mins,sid:o.sid,cnt:count};SV(t);T.run()};
T.resumeExam=function(){const t=ST(),e=t.exam;if(!e)return T.examHome();if(e.left!=null){e.end=Date.now()+e.left;delete e.left;SV(t)}window.st={tool:'run'};R()};
T.discardExam=function(){NB.dialog({title:'إلغاء الامتحان؟',body:'سيُحذف الامتحان الحالي بإجاباته دون تسجيل نتيجة.',danger:true,okText:'نعم، ألغِه',ok:()=>{const t=ST();t.exam=null;SV(t);T.examHome()}})};
T.run=function(){const t=ST(),e=t.exam;if(!e){window.st={tool:'examHome'};return T.examHome()}if(e.left!=null){e.end=Date.now()+e.left;delete e.left;SV(t)}const q=e.qs[e.i];const left=Math.max(0,Math.round((e.end-Date.now())/1000));if(left<=0)return T.doFinish();
const done=Object.keys(e.ans).length;
$('#main').innerHTML=`<div class="card" style="padding:16px"><div class="row spread"><b>سؤال ${e.i+1} / ${e.qs.length}</b><span class="timer" id=tm role="timer" aria-label="الوقت المتبقي">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</span></div><div class="bar" style="margin-top:10px"><i style="width:${Math.round(100*(e.i+1)/e.qs.length)}%"></i></div><div class="mut" style="margin-top:6px">تمت الإجابة على ${done} من ${e.qs.length}${Object.values(e.flag).filter(Boolean).length?' • للمراجعة: '+Object.values(e.flag).filter(Boolean).length:''}</div></div>
<div class="card"><span class="tag">${E(q.subj)}</span><span class="tag g">من إعداد التطبيق</span><h3 class="en" style="text-align:right;font-size:19px;margin:12px 0">${E(q.q)}</h3><div role="radiogroup" aria-label="الخيارات">${q.o.map((o,j)=>`<button class="opt en ${e.ans[e.i]===j?'sel':''}" role="radio" aria-checked="${e.ans[e.i]===j}" style="text-align:left" onclick="TOOLS.pick(${j})"><b style="color:var(--cy)">${'ABCD'[j]||j+1})</b> ${E(o)}</button>`).join('')}</div>
<div class="nav2" style="margin-top:14px"><button class="btn" onclick="TOOLS.go(-1)" ${e.i?'':'disabled'}>${ic('right')} السابق</button><button class="btn ${e.flag[e.i]?'gold':''}" aria-pressed="${!!e.flag[e.i]}" onclick="TOOLS.flag()">${ic('flag')} مراجعة</button><button class="btn pri" onclick="TOOLS.go(1)" ${e.i<e.qs.length-1?'':'disabled'}>التالي ${ic('left')}</button></div></div>
<div class="card"><div class="qn">${e.qs.map((_,k)=>`<button aria-label="سؤال ${k+1}${e.ans[k]!=null?' مجاب':''}${e.flag[k]?' للمراجعة':''}" class="${k==e.i?'cur':e.ans[k]!=null?'ans':''} ${e.flag[k]?'flg':''}" onclick="TOOLS.jump(${k})">${k+1}</button>`).join('')}</div><div style="margin-top:14px"><button class="btn pri" style="width:100%;justify-content:center" onclick="TOOLS.finish()">${ic('check')} إنهاء الامتحان</button></div></div>`;
clearInterval(T._t);T._t=setInterval(()=>{const ee=ST().exam,el=$('#tm');if(!ee||!el){clearInterval(T._t);return}if(ee.left!=null)return;const l=Math.round((ee.end-Date.now())/1000);if(l<=0){clearInterval(T._t);T.doFinish()}else el.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0')},1000)};
const mut=f=>{const t=ST();if(!t.exam)return;f(t.exam);SV(t);T.run()};
T.pick=j=>mut(e=>{e.ans[e.i]=j});T.go=d=>mut(e=>{e.i=Math.max(0,Math.min(e.qs.length-1,e.i+d))});T.jump=k=>mut(e=>{e.i=k});T.flag=()=>mut(e=>{e.flag[e.i]=!e.flag[e.i]});
T.finish=function(){const e=ST().exam;if(!e)return;const un=e.qs.filter((_,i)=>e.ans[i]==null).length,fl=Object.values(e.flag).filter(Boolean).length;
NB.dialog({title:'إنهاء الامتحان؟',body:(un?`<b style="color:var(--gold)">لم تُجب عن ${un} سؤال.</b> `:'أجبت عن كل الأسئلة. ')+(fl?`لديك ${fl} سؤال بعلامة مراجعة. `:'')+'بعد الإنهاء تظهر النتيجة ولا يمكن تعديل الإجابات.',okText:'أنهِ وأظهر النتيجة',cancelText:'ارجع للامتحان',ok:T.doFinish})};
T.doFinish=function(){clearInterval(T._t);const t=ST(),e=t.exam;if(!e)return;window.st={tool:'run'};let c=0;const per={};e.qs.forEach((q,i)=>{const ok=e.ans[i]===q.a;per[q.subj]=per[q.subj]||[0,0];per[q.subj][1]++;if(ok){c++;per[q.subj][0]++}else{const m=t.mistakes[q.id]||{q:q,box:0};m.box=0;m.due=Date.now()+864e5;m.q=q;t.mistakes[q.id]=m}});
t.results.push({d:Date.now(),c:c,n:e.qs.length,per:per,sid:e.sid||'',mins:e.mins,elapsed:Math.max(0,Math.round((Date.now()-(e.start||Date.now()))/1000)),answered:Object.keys(e.ans||{}).length});t.exam=null;SV(t);T._opt={sid:e.sid||'',cnt:e.cnt||e.qs.length,mins:e.mins||20};
const p=Math.round(100*c/e.qs.length),skipped=e.qs.filter((_,i)=>e.ans[i]==null).length,wrong=e.qs.length-c-skipped;
$('#main').innerHTML=`<div class="card res"><div class="mut">نتيجتك</div><div class="ring" style="--p:${p}"><b>${p}%</b></div><div class="row" style="justify-content:center"><span class="tag g">${c} من ${e.qs.length}</span><span class="tag e">${c} صحيحة</span><span class="tag bad">${wrong} خاطئة</span><span class="tag">${skipped} بلا إجابة</span></div>
<div class="bars">${Object.entries(per).map(([k,v])=>{const pp=Math.round(100*v[0]/v[1]);return `<div class="r"><span>${E(k)}</span><div class="bar ${pp>=80?'g':pp>=50?'':'e'}"><i style="width:${pp}%"></i></div><b>${v[0]}/${v[1]}</b></div>`}).join('')}</div><div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" onclick="TOOLS.start(TOOLS._opt)">${ic('play')} إعادة الامتحان بأسئلة جديدة</button><button class="btn" onclick="st={tool:'examHome'};R()">رجوع</button>${c<e.qs.length?`<button class="btn" onclick="st={tool:'mistakes'};R()">دفتر الأخطاء</button>`:''}</div></div><h3 class="sec">مراجعة الإجابات</h3><div class="mut" style="margin:0 4px 10px">كل الأسئلة من إعداد التطبيق وليست من أسئلة الوزارة.</div>`+
e.qs.map((q,i)=>{const ok=e.ans[i]===q.a;return `<div class="card rv ${ok?'ok':'no'}"><b class="en" style="display:block;text-align:right">${i+1}. ${E(q.q)}</b><div class="en ans ${ok?'g':'b'}">إجابتك: ${e.ans[i]!=null?E(q.o[e.ans[i]]):'— (بلا إجابة)'} ${ok?'(صحيحة)':'(خاطئة)'}</div>${ok?'':`<div class="en ans g">الصحيحة: ${E(q.o[q.a])}</div>`}<div class="mut" style="font-size:13px;margin-top:6px">${q.why?`التفسير: ${q.why}`:'التفسير التفصيلي غير مضاف لهذا السؤال؛ راجع الدرس المرتبط.'}${q.ox?`<ul style="margin:6px 0 0;padding-inline-start:20px">${q.ox.map((x,k)=>`<li>${['أ','ب','ج','د'][k]}: ${E(x)}</li>`).join('')}</ul>`:''} • ${E(q.where)} • ${E(q.src)}</div><div style="margin-top:8px">${openL(q)}</div></div>`}).join('')};
// ---------------- mistakes ----------------
T.mistakes=function(){const t=ST(),L0=Object.values(t.mistakes),L=L0.filter(m=>!(T._mf&&T._mf.s)||m.q.subj==T._mf.s),now=Date.now(),due=L.filter(m=>m.due<=now),up=L.filter(m=>m.due>now&&m.box<4),mastered=L.filter(m=>m.box>=4&&m.due>now);
const rs=t.results,imp=rs.length>=2?Math.round(100*rs[rs.length-1].c/rs[rs.length-1].n)-Math.round(100*rs[0].c/rs[0].n):null;
const fb=T._fb;T._fb=null;const mf=T._mf||{s:'',st:'all'};T._mf=mf;const allL=L0.length;const subsIn=[...new Set(L0.map(m=>m.q.subj))];
let h=head('bug','دفتر الأخطاء (مراجعة متباعدة)','عند الإجابة الصحيحة يتأخر موعد المراجعة: 1 ثم 3 ثم 7 ثم 14 ثم 30 يومًا. الخطأ يعيد السؤال لغدٍ.')+(fb?`<div class="card" role="status" style="border-color:${fb.ok?'var(--em)':'var(--bad)'}">${fb.ok?'صحيح. المراجعة القادمة بعد '+fb.days+' يوم':'خطأ. الصحيحة: <b class="en">'+E(fb.correct)+'</b>. تعود غدًا.'}</div>`:'')+
`<div class="stats mstats"><div class="stat c"><b>${L.length}</b><span>إجمالي الأخطاء</span></div><div class="stat g"><b>${due.length}</b><span>مستحقة اليوم</span></div><div class="stat"><b>${up.length}</b><span>قادمة</span></div><div class="stat e"><b>${mastered.length}</b><span>أُتقنت</span></div></div>`+
(imp!=null?`<div class="card" style="padding:14px">التحسن بين أول وآخر امتحان: <b style="color:${imp>=0?'var(--em)':'var(--bad)'}">${imp>=0?'+':''}${imp}%</b> (من ${Math.round(100*rs[0].c/rs[0].n)}% إلى ${Math.round(100*rs[rs.length-1].c/rs[rs.length-1].n)}%)</div>`:'');
if(allL){const chip=(on,lab,js)=>`<button class="chip ${on?'on':''}" aria-pressed="${on}" onclick="${js}">${lab}</button>`;h+=`<div class="chips" role="group" aria-label="تصفية الأخطاء">${chip(!mf.s,'كل المواد',"TOOLS._mf.s='';TOOLS.mistakes()")}${subsIn.map(n=>chip(mf.s==n,E(n),"TOOLS._mf.s=this.textContent;TOOLS.mistakes()")).join('')}</div><div class="chips">${[['all','الكل'],['due','مستحقة'],['up','قادمة'],['ok','مُتقَنة']].map(x=>chip(mf.st==x[0],x[1],"TOOLS._mf.st='"+x[0]+"';TOOLS.mistakes()")).join('')}</div>`}
if(!L.length)h+=allL?'<div class="card" style="text-align:center">لا أخطاء تطابق هذا الفلتر.</div>':'<div class="card" style="text-align:center">لا أخطاء مسجلة بعد. أخطاء الامتحانات تظهر هنا تلقائيًا.</div>';else if(!due.length)h+='<div class="card" style="text-align:center">لا شيء مستحق اليوم. يمكنك إعادة محاولة أي سؤال أدناه.</div>';
const card=m=>`<div class="card" style="padding:16px"><b class="en" style="display:block;text-align:right">${E(m.q.q)}</b><span class="tag" style="margin-top:8px">المستوى ${m.box+1} من 5</span><span class="tag ${m.due<=now?'g':'e'}">${m.due<=now?'مستحق الآن':'المراجعة بعد '+Math.max(1,Math.ceil((m.due-now)/864e5))+' يوم'}</span>${m.q.o.map((o,j)=>`<button class="opt en" style="text-align:left" onclick="TOOLS.rev('${m.q.id.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;')}',${j})">${E(o)}</button>`).join('')}<div class="mut" style="font-size:13px">${E(m.q.where)}${m.q.lt?' › '+E(m.q.lt):''}</div>${openL(m.q)}</div>`;
const grp=(arr,title)=>{if(!arr.length)return'';const g={};arr.forEach(m=>{(g[m.q.subj]=g[m.q.subj]||{});(g[m.q.subj][m.q.where]=g[m.q.subj][m.q.where]||[]).push(m)});let o=`<h3 class="sec">${title} (${arr.length})</h3>`;Object.keys(g).forEach(sj=>{o+=`<div class="mgrp" style="color:${col(sj)}">${E(sj)}</div>`;Object.keys(g[sj]).forEach(w=>{o+=`<div class="mut" style="margin:0 6px 6px;font-weight:700">${E(w)}</div>`+g[sj][w].map(card).join('')})});return o};
const sf=mf.st;h+=(sf=='all'||sf=='due'?grp(due,'مستحقة اليوم'):'')+(sf=='all'||sf=='up'?grp(up,'قادمة'):'')+(mastered.length&&(sf=='all'||sf=='ok')?`<details class="card"><summary><b>قائمة المُتقَن (${mastered.length})</b></summary>${mastered.map(m=>`<div class="mut en" style="margin-top:8px;text-align:left">✓ ${m.q.q}</div>`).join('')}</details>`:'')+(L.length?`<div style="margin-top:16px"><button class="btn danger" onclick="TOOLS.clearM()">${ic('trash')} مسح سجل الأخطاء</button></div>`:'');
$('#main').innerHTML=h};
T.rev=function(id,j){const t=ST(),m=t.mistakes[id];if(!m)return;const ok=j===m.q.a,days=[1,3,7,14,30];if(ok){m.box=Math.min(m.box+1,4);m.due=Date.now()+days[m.box]*864e5}else{m.box=0;m.due=Date.now()+864e5}SV(t);T._fb={ok,days:days[m.box],correct:m.q.o[m.q.a]};T.mistakes()};
T.clearM=function(){const n=Object.keys(ST().mistakes).length;NB.dialog({title:'مسح سجل الأخطاء؟',body:`سيُحذف ${n} سؤالًا من دفتر الأخطاء وتاريخ مراجعتها. نتائج الامتحانات لا تتأثر.`,danger:true,okText:'نعم، امسح',ok:()=>{const t=ST();t.mistakes={};SV(t);T.mistakes();NB.toast('تم مسح السجل')}})};
// ---------------- search ----------------
function nmap(s){let n='';const map=[];for(let i=0;i<s.length;i++){const c=NB.norm(s[i]);for(const ch of c){n+=ch;map.push(i)}}return{n,map}}
function hlText(txt,q){const nm=nmap(txt),i=nm.n.indexOf(q);if(i<0)return E(txt);const a=nm.map[i],b=nm.map[i+q.length-1]+1;return E(txt.slice(0,a))+'<mark>'+E(txt.slice(a,b))+'</mark>'+E(txt.slice(b))}
function snip(plain,q){const nm=nmap(plain),k=nm.n.indexOf(q);if(k<0)return'';const a=nm.map[k],s=Math.max(0,a-45),e=Math.min(plain.length,nm.map[k+q.length-1]+80);return(s?'…':'')+plain.slice(s,e)+(e<plain.length?'…':'')}
T.search=function(){const f=T._sf||{s:'',u:'',ty:'all',q:''};T._sf=f;const subs=SUBS(),sub=subs.find(x=>x.id==f.s);
$('#main').innerHTML=`<div class="sbox">${ic('search')}<input id=sq type="search" aria-label="بحث" placeholder="اكتب كلمة (مثال: كيرشوف، passive، أوم)" value="${A(f.q)}" oninput="TOOLS.sdeb()"></div>
<div class="row" style="margin-top:12px;gap:10px"><select id=sf1 aria-label="المادة" onchange="TOOLS._sf.s=this.value;TOOLS._sf.u='';TOOLS.search();TOOLS.doSearch()"><option value="">كل المواد</option>${subs.map(s=>`<option value="${s.id}" ${f.s==s.id?'selected':''}>${s.name}</option>`).join('')}</select>
<select id=sf2 aria-label="الباب أو الوحدة" ${sub?'':'disabled'} onchange="TOOLS._sf.u=this.value;TOOLS.doSearch()"><option value="">كل الأبواب</option>${sub?(sub.units||[]).map((u,i)=>`<option value="${i}" ${f.u===String(i)?'selected':''}>${E(u.t).slice(0,50)}</option>`).join(''):''}</select>
<select id=sf3 aria-label="نوع النتيجة" onchange="TOOLS._sf.ty=this.value;TOOLS.doSearch()">${[['all','دروس وأسئلة'],['l','دروس فقط'],['q','أسئلة فقط']].map(x=>`<option value="${x[0]}" ${f.ty==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div><div id=sr style="margin-top:16px" aria-live="polite"></div>`;const i=$('#sq');if(i){i.focus();const v=i.value;i.value='';i.value=v}T.doSearch(f.q)};
T.sfill=function(w){const i=$('#sq');if(i){i.value=w;T.doSearch(w)}};T.sclr=function(){const t=ST();t.recent=[];SV(t);T.doSearch('')};
T.sdeb=function(){clearTimeout(T._sd);T._sd=setTimeout(()=>{const i=$('#sq');if(i)T.doSearch(i.value)},220)};
T.doSearch=function(v){const f=T._sf||{s:'',u:'',ty:'all'};if(v==null){const i=$('#sq');v=i?i.value:''}f.q=v;const raw=v.trim(),q=NB.norm(raw);const el=$('#sr');if(!el)return;if(q.length<2){const rc=(ST().recent||[]),sg=[];SUBS().forEach(s=>{const u=(s.units||[])[0];if(u&&u.lessons[0])sg.push(u.lessons[0].t)});const chip=w=>`<button class="chip" onclick="TOOLS.sfill(this.textContent)">${E(w)}</button>`;el.innerHTML=(rc.length?`<div class="row spread"><b>عمليات بحث سابقة</b><button class="btn sm" onclick="TOOLS.sclr()">مسح</button></div><div class="chips">${rc.map(chip).join('')}</div>`:'')+(sg.length?`<b>اقتراحات: أول دروس المواد</b><div class="chips">${sg.map(chip).join('')}</div>`:'')+'<div class="mut" style="text-align:center;margin-top:10px">اكتب حرفين على الأقل. البحث يتجاوز التشكيل وهمزات الألف.</div>';return}
if(raw){const t0=ST();t0.recent=[raw].concat((t0.recent||[]).filter(x=>x!=raw)).slice(0,6);clearTimeout(T._rs);T._rs=setTimeout(()=>SV(t0),900)}
let h='',nl=0,nq=0;SUBS().filter(s=>!f.s||s.id==f.s).forEach(s=>{let out=[];
if(f.ty!='q'){const scan=(L,sec,ui,li)=>{if(f.u!==''&&f.u!=null&&(sec=='f'||String(ui)!==f.u))return;const plain=NB.strip(L.t+' . '+L.long.join(' . ')+' . '+L.sum.join(' . '));const n=NB.norm(plain);if(n.includes(q)){out.push(`<a class="lrow" href="#" style="flex-wrap:wrap" onclick="st={s:'${s.id}',sec:'${sec}',i:${ui},l:${li}};R();return false"><span style="unicode-bidi:plaintext;min-width:60%"><span class="tag">درس</span> <b>${hlText(L.t,q)}</b><br><span class="mut" style="font-size:13px">${hlText(snip(plain,q),q)}</span><br><small class="mut">${sec=='f'?'تأسيس':E(s.units[ui].t)}</small></span>${ic('left')}</a>`);nl++}};(s.foundation||[]).forEach((L,i)=>scan(L,'f',i,0));(s.units||[]).forEach((u,ui)=>u.lessons.forEach((L,li)=>scan(L,'u',ui,li)))}
if(f.ty!='l'){bank(s.id).forEach(b=>{if(f.u!==''&&f.u!=null&&(b.sec=='f'||String(b.ui)!==f.u))return;const plain=NB.strip(b.q+' '+b.o.join(' '));if(NB.norm(plain).includes(q)){out.push(`<a class="lrow" href="#" style="flex-wrap:wrap" onclick="st={s:'${b.sid}',sec:'${b.sec}',i:${b.ui},l:${b.li}};R();return false"><span style="unicode-bidi:plaintext;min-width:60%"><span class="tag g">سؤال (من إعداد التطبيق)</span> <span class="en" style="display:block;text-align:left">${hlText(NB.strip(b.q),q)}</span><small class="mut">درس: ${E(b.lt)}</small></span>${ic('left')}</a>`);nq++}})}
if(out.length)h+=`<div class="mgrp" style="color:${SCOL[s.id]||'#22d3ee'}">${s.name} <span class="tag">${out.length}</span></div>`+out.slice(0,20).join('')+(out.length>20?`<div class="mut" style="margin:6px">… و${out.length-20} نتيجة أخرى. ضيّق البحث بالباب.</div>`:'')});
el.innerHTML=(h?`<div class="mut" style="margin:0 4px 6px">${nl} درس • ${nq} سؤال</div>`+h:'<div class="card" style="text-align:center"><b>لا نتائج</b><div class="mut">جرّب كلمة أقصر أو بدون تشكيل، أو غيّر المادة والباب إلى "كل".</div></div>')};
// ---------------- schedule ----------------
const SC=()=>NB.sched(),SSV=s=>NB.saveSched(s);
const subjNames=()=>SUBS().map(s=>s.name).concat(['الأحياء','اللغة العربية'].filter(n=>!SUBS().some(s=>s.name==n)));
const fmt=m=>m>=60?Math.floor(m/60)+' س'+(m%60?' '+(m%60)+' د':''):m+' د';
T.sched=function(){const S=SC(),items=S.items.map((x,i)=>({...x,i})),ed=T._ed!=null?items.find(x=>x.i==T._ed):null,td=todayName();
const dn=items.filter(x=>x.done),pm=items.reduce((a,x)=>a+(+x.m||0),0),dm=dn.reduce((a,x)=>a+(+x.m||0),0),pc=items.length?Math.round(100*dn.length/items.length):0;
const pdn=(S.pomo||{})[NB.dayKey()]||0;
$('#main').innerHTML=head('cal','جدول المذاكرة الأسبوعي','يبدأ الأسبوع السبت وتُصفَّر علامات الإنجاز تلقائيًا كل أسبوع جديد مع حفظ إحصاء الأسابيع السابقة.')+
`<div class="card" style="padding:14px"><div class="row spread"><b>إحصاء هذا الأسبوع</b><span class="tag e">${dn.length} من ${items.length} ${pl(items.length)} (${pc}%)</span></div><div class="bar e" style="margin:8px 0"><i style="width:${pc}%"></i></div><div class="mut">وقت مخطط: ${fmt(pm)} • وقت منجز: ${fmt(dm)} • جلسات بومودورو اليوم: ${pdn}</div>${(S.hist||[]).length?`<div class="mut" style="margin-top:6px;font-size:13px">أسابيع سابقة: ${S.hist.slice(-4).map(h=>`${h.done}/${h.total}`).join(' • ')}</div>`:''}</div>`+
DAYS.map(d=>{const mine=items.filter(x=>x.d==d).sort((a,b)=>(a.t||'').localeCompare(b.t||''));const tm=mine.reduce((a,x)=>a+(+x.m||0),0);return `<div class="dayg ${d==td?'today':''}"><div class="row spread"><b>${d}${d==td?' (اليوم)':''}</b><span class="mut" style="font-size:13px">${mine.length?mine.length+' مهام • '+fmt(tm):'—'}</span></div>${mine.map(x=>`<div class="task" style="--c:${col(x.s)}"><span class="tm">${E(x.t||'')}</span><div style="flex:1;min-width:0"><b>${E(x.s)}</b><div class="mut" style="font-size:13px">${fmt(+x.m||0)}${x.note?' • '+E(x.note):''}</div></div>${x.p&&x.p!='m'?`<span class="tag ${x.p=='h'?'g':''}">${x.p=='h'?'عالية':'منخفضة'}</span>`:''}<button class="chk ${x.done?'on':''}" onclick="TOOLS.togS(${x.i})" aria-label="${x.done?'إلغاء الإنجاز':'تعليم كمنتهية'}" aria-pressed="${!!x.done}">${x.done?ic('check'):''}</button><button class="ibtn sm" onclick="TOOLS.editS(${x.i})" aria-label="تعديل">${ic('pen')}</button><button class="ibtn sm" onclick="TOOLS.delS(${x.i})" aria-label="حذف">${ic('trash')}</button></div>`).join('')}</div>`}).join('')+
`<div class="card" id="sform"><h3 style="margin-top:0">${ed?'تعديل المهمة':'إضافة مهمة'}</h3><div class="row" style="gap:10px"><select id=sd aria-label="اليوم">${DAYS.map(d=>`<option ${d==(ed?ed.d:T._day||td)?'selected':''}>${d}</option>`).join('')}</select><input id=st type=time aria-label="الوقت" value="${ed?ed.t:'16:00'}"><select id=ss aria-label="المادة">${subjNames().map(n=>`<option ${ed&&ed.s==n?'selected':''}>${E(n)}</option>`).join('')}</select><select id=sp aria-label="الأولوية">${[['h','أولوية عالية'],['m','أولوية متوسطة'],['l','أولوية منخفضة']].map(x=>`<option value="${x[0]}" ${(ed?ed.p||'m':'m')==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select><label class="mut"><input id=sm type=number min=5 max=600 value="${ed?ed.m:45}" style="width:80px"> دقيقة</label></div><div class="row" style="margin-top:10px"><input id=sn type=text maxlength=80 placeholder="ملاحظة (اختياري)، مثل: درس قانون أوم" value="${A(ed?ed.note||'':'')}" style="flex:1;min-width:200px"><button class="btn pri" onclick="TOOLS.addS()">${ed?'حفظ التعديل':'أضف'}</button>${ed?'<button class="btn" onclick="TOOLS._ed=null;TOOLS.sched()">إلغاء</button>':''}</div></div>
<div class="card" style="text-align:center"><div class="mut">مؤقت بومودورو <span id="pmode"></span></div><div class="big" style="color:var(--cy)" id=pt>25:00</div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" id="pgo" onclick="TOOLS.pomo()"></button><button class="btn" onclick="TOOLS.pomoReset()">إعادة</button><button class="btn" onclick="TOOLS.pomoMode()">تبديل (تركيز 25 / راحة 5)</button></div></div>`;T.pshow();
if(ed){const f=$('#sform');if(f)f.scrollIntoView({block:'center'})}};
T.togS=function(i,from){const S=SC();if(!S.items[i])return;S.items[i].done=!S.items[i].done;SSV(S);from=='home'?R():T.sched()};
T.editS=function(i){T._ed=i;T.sched()};
T.addS=function(){const S=SC(),it={d:$('#sd').value,t:$('#st').value||'16:00',s:$('#ss').value,m:Math.max(5,Math.min(600,+$('#sm').value||45)),note:($('#sn').value||'').trim(),p:$('#sp').value||'m'};T._day=it.d;
const dup=S.items.findIndex((x,i)=>i!==T._ed&&x.d==it.d&&x.t==it.t&&x.s==it.s);if(dup>=0){NB.toast('هذه المهمة موجودة بالفعل في نفس اليوم والوقت');return}
if(T._ed!=null&&S.items[T._ed]){const o=S.items[T._ed];S.items[T._ed]={...o,...it}}else S.items.push({...it,id:'t'+Math.random().toString(36).slice(2,9)});T._ed=null;SSV(S);T.sched();NB.toast('تم الحفظ')};
T.delS=function(i){const S=SC(),x=S.items[i];if(!x)return;NB.dialog({title:'حذف المهمة؟',body:`${E(x.d)} ${E(x.t||'')} — ${E(x.s)}`,danger:true,okText:'احذف',ok:()=>{const S2=SC();S2.items.splice(i,1);SSV(S2);if(T._ed==i)T._ed=null;T.sched()}})};
// Pomodoro (timestamp based; keeps running while you browse)
const PM=T._pm=T._pm||{mode:'f',left:1500,run:false,end:0};
const plen=m=>m=='f'?1500:300;
T.pleft=()=>PM.run?Math.max(0,Math.round((PM.end-Date.now())/1000)):PM.left;
T.pshow=function(){const el=$('#pt');if(!el)return;const l=T.pleft();el.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0');const g=$('#pgo');if(g)g.innerHTML=ic('clock')+(PM.run?' إيقاف مؤقت':' ابدأ');const m=$('#pmode');if(m)m.textContent='— '+(PM.mode=='f'?'جلسة تركيز':'راحة')};
T.pomo=function(){if(PM.run){PM.left=T.pleft();PM.run=false;clearInterval(T._p)}else{PM.run=true;PM.end=Date.now()+PM.left*1000;clearInterval(T._p);T._p=setInterval(()=>{if(T.pleft()<=0){clearInterval(T._p);PM.run=false;if(PM.mode=='f'){const S=SC();S.pomo=S.pomo||{};S.pomo[NB.dayKey()]=(S.pomo[NB.dayKey()]||0)+1;SSV(S);NB.toast('انتهت جلسة التركيز. خذ راحة 5 دقائق');PM.mode='b'}else{NB.toast('انتهت الراحة');PM.mode='f'}PM.left=plen(PM.mode);if($('#pt'))T.sched()}else T.pshow()},500)}T.pshow()};
T.pomoReset=function(){clearInterval(T._p);PM.run=false;PM.left=plen(PM.mode);T.pshow()};
T.pomoMode=function(){clearInterval(T._p);PM.run=false;PM.mode=PM.mode=='f'?'b':'f';PM.left=plen(PM.mode);T.pshow()};
// ---------------- backup / settings ----------------
T.backup=function(){const pre=localStorage.getItem('nib_prebackup');$('#main').innerHTML=head('save','نسخة احتياطية','تصدير تقدمك وأخطاءك ونتائجك وجدولك وإعداداتك إلى ملف، واستيراده على جهاز آخر. يُفحص الملف قبل أي تغيير.')+`<div class="warn">ملاحظة: ملفات PDF التي استوردتها إلى المكتبة محفوظة بشكل منفصل في IndexedDB على هذا الجهاز، ولا تدخل في ملف JSON الاحتياطي.</div>`+`<div class="card"><div class="row" style="gap:14px"><button class="btn pri" onclick="TOOLS.exp()">${ic('save')} تصدير</button><label class="btn" tabindex="0">استيراد ملف<input type=file id=imp accept=".json,application/json" onchange="TOOLS.imp(this)" style="display:none"></label></div><div id="impmsg" class="mut" style="margin-top:10px" aria-live="polite"></div></div>`+(pre?`<div class="card"><b>استرجاع ما قبل آخر استيراد</b><div class="mut">عند كل استيراد تُحفظ نسخة من بياناتك السابقة تلقائيًا على هذا الجهاز.</div><button class="btn" style="margin-top:8px" onclick="TOOLS.undoImp()">استرجع بياناتي السابقة</button></div>`:'')};
T.exp=function(){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([NB.exportData()],{type:'application/json'}));a.download='ascend-backup-'+NB.dayKey()+'.json';document.body.appendChild(a);a.click();a.remove();NB.toast('تم تجهيز ملف النسخة الاحتياطية')}catch(e){NB.toast('تعذر التصدير')}};
T.imp=function(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onerror=()=>NB.toast('تعذر قراءة الملف');r.onload=()=>{const v=NB.validateBackup(r.result),m=$('#impmsg');if(!v.ok){if(m)m.innerHTML='<span style="color:var(--bad)">'+E(v.err)+'. لم يتغير شيء.</span>';inp.value='';return}const s=v.summary;
NB.dialog({title:'استيراد هذه النسخة؟',body:`الملف يحتوي: ${s.done} درسًا مكتملًا، ${s.mistakes} خطأً، ${s.results} نتيجة امتحان، ${s.tasks} مهمة. سيستبدل الأقسام الموجودة فيه بياناتك الحالية (تُحفظ نسخة منها للاسترجاع).`,okText:'استورد',ok:()=>{NB.applyBackup(v.data);NB.toast('تم الاستيراد');setTimeout(()=>location.reload(),500)}});inp.value=''};r.readAsText(f)};
T.undoImp=function(){const v=NB.validateBackup(localStorage.getItem('nib_prebackup')||'');if(!v.ok){NB.toast('لا نسخة صالحة للاسترجاع');return}NB.dialog({title:'استرجاع البيانات السابقة؟',body:'سيُستبدل ما لديك الآن بما كان قبل آخر استيراد.',okText:'استرجع',ok:()=>{const d=v.data;['mh27','nib_tools','nib_sched','nib_settings'].forEach(k=>{});NB.applyBackup(d);setTimeout(()=>location.reload(),300)}})};
T.settings=function(){window.settings()};
window.addEventListener('pagehide',()=>{try{const t=ST();if(t.exam&&t.exam.end){t.exam.left=Math.max(0,t.exam.end-Date.now());SV(t)}}catch(e){}});
document.addEventListener('visibilitychange',()=>{try{if(document.hidden){const t=ST();if(t.exam&&t.exam.end){t.exam.left=Math.max(0,t.exam.end-Date.now());SV(t)}}else if(window.st&&st.tool=='run'){const t=ST();if(t.exam&&t.exam.left!=null){t.exam.end=Date.now()+t.exam.left;delete t.exam.left;SV(t)}}}catch(e){}});
})();

;
// ASCEND exam v2: scope (subject/chapter/lesson/full mock), difficulty, shuffled options, no repeats, history + comparison, weak-lesson report.
(function(){
const T=window.TOOLS,NB=window.NB,E=NB.esc,$=s=>document.querySelector(s),ic=window.ic;
const ST=()=>NB.tools(),SV=o=>NB.saveTools(o);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LV=['كل المستويات','سهل','متوسط','صعب','تحدٍّ'];
function scoped(f){let p=T.bank(f.sid||'');if(f.unit)p=p.filter(q=>q.where==f.unit);if(f.lesson)p=p.filter(q=>q.lt==f.lesson);if(f.lv)p=p.filter(q=>q.lv==f.lv);return p}
function structure(sid){const m={};T.bank(sid).forEach(q=>{(m[q.where]=m[q.where]||new Set()).add(q.lt)});return m}
function pick(f){const t=ST(),seen=(t.seen||{});let pool=scoped(f);const fresh=pool.filter(q=>!seen[q.id]),old=pool.filter(q=>seen[q.id]);
 let chosen;if(f.full){const by={};(f.avoid===false?pool:fresh).forEach(q=>(by[q.sid]=by[q.sid]||[]).push(q));Object.values(by).forEach(shuf);const ks=Object.keys(by);chosen=[];let k=0;while(chosen.length<f.cnt&&ks.some(s=>by[s].length)){const s=ks[k++%ks.length];if(by[s].length)chosen.push(by[s].pop())}
  if(chosen.length<f.cnt){const rest=shuf(pool.filter(q=>!chosen.includes(q)));chosen=chosen.concat(rest.slice(0,f.cnt-chosen.length))}}
 else{chosen=f.avoid===false?shuf(pool.slice()):shuf(fresh.slice()).concat(shuf(old.slice()))}
 chosen=shuf(chosen.slice(0,f.cnt));
 const repeats=chosen.filter(q=>seen[q.id]).length;
 // shuffle options per exam (explanations follow their option)
 chosen=chosen.map(q=>{const n=q.o.length,idx=shuf([...Array(n).keys()]);return Object.assign({},q,{o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),ox:q.ox?idx.map(i=>q.ox[i]):null})});
 return{chosen,repeats,avail:pool.length,fresh:fresh.length}}
T.start=function(o){o=o||{};const f={sid:o.sid||'',unit:o.unit||'',lesson:o.lesson||'',lv:+o.lv||0,cnt:Math.max(1,Math.min(100,parseInt(o.cnt,10)||20)),avoid:o.avoid!==false,full:!!o.full};
 const mins=Math.max(1,Math.min(300,+o.mins||20)),r=pick(f);if(!r.chosen.length){NB.toast('لا توجد أسئلة كافية لهذا الاختيار بعد');return}
 T._opt=Object.assign({},f,{mins});const t=ST();t.exam={qs:r.chosen,ans:{},flag:{},end:Date.now()+mins*60000,start:Date.now(),i:0,mins,sid:f.sid,cnt:r.chosen.length,scope:{unit:f.unit,lesson:f.lesson,lv:f.lv,full:f.full}};SV(t);
 if(r.repeats)NB.toast('تكرر '+r.repeats+' سؤال لأن الأسئلة الجديدة غير كافية');T.run()};
const origHome=T.examHome;
T.examHome=function(){origHome();const main=$('#main');if(!main)return;const subs=(window.ALL_SUBJ()||[]),t=ST(),o=T._opt||{};
 const card=document.createElement('div');card.className='card';card.id='xnew2';
 const optS='<option value="">كل المواد</option>'+subs.map(s=>`<option value="${s.id}" ${o.sid==s.id?'selected':''}>${E(s.name)}</option>`).join('');
 card.innerHTML=`<h3 style="margin-top:0">امتحان مخصّص</h3><div class="row" style="gap:12px;align-items:flex-end;flex-wrap:wrap"><label class="mut">المادة<br><select id=x2s>${optS}</select></label><label class="mut">الفصل / الباب<br><select id=x2u style="max-width:100%"><option value="">كل الفصول</option></select></label><label class="mut" style="flex:1 1 100%">الدرس<br><select id=x2l style="width:100%"><option value="">كل الدروس</option></select></label><label class="mut">المستوى<br><select id=x2v>${LV.map((n,i)=>`<option value="${i}" ${(o.lv||0)==i?'selected':''}>${n}</option>`).join('')}</select></label><label class="mut">الأسئلة<br><input id=x2c type=number min=1 max=100 value="${o.cnt||20}" style="width:80px"></label><label class="mut">الدقائق<br><input id=x2m type=number min=1 max=300 value="${o.mins||20}" style="width:80px"></label></div><label class="mut" style="display:block;margin-top:10px"><input type=checkbox id=x2a ${o.avoid===false?'':'checked'}> تجنّب الأسئلة التي ظهرت في امتحانات سابقة</label><div id=x2i class="mut" style="margin:10px 0"></div><div class="row"><button class="btn pri" id=x2go>${ic('play')} ابدأ</button><button class="btn gold" id=x2full>امتحان تجريبي شامل (كل المواد، موزّع بالتساوي)</button></div>`;
 main.insertBefore(card,main.children[1]||null);
 const val=()=>({sid:$('#x2s').value,unit:$('#x2u').value,lesson:$('#x2l').value,lv:+$('#x2v').value,cnt:+$('#x2c').value,mins:+$('#x2m').value,avoid:$('#x2a').checked});
 const info=()=>{const f=val(),p=scoped(f),seen=ST().seen||{},fr=p.filter(q=>!seen[q.id]).length;$('#x2i').innerHTML=p.length?`المتاح: <b>${p.length}</b> سؤال • جديد لم يظهر لك: <b>${fr}</b>${f.cnt>p.length?' • (سيُستخدم المتاح كله)':''}`:'<span style="color:var(--bad)">لا توجد أسئلة لهذا الاختيار بعد.</span>'};
 const fillU=()=>{const st=structure($('#x2s').value),u=$('#x2u');u.innerHTML='<option value="">كل الفصول</option>'+Object.keys(st).map(k=>`<option value="${E(k)}" ${o.unit==k?'selected':''}>${E(k)}</option>`).join('');fillL()};
 const fillL=()=>{const st=structure($('#x2s').value),u=$('#x2u').value,l=$('#x2l'),set=new Set();Object.keys(st).filter(k=>!u||k==u).forEach(k=>st[k].forEach(x=>set.add(x)));l.innerHTML='<option value="">كل الدروس</option>'+[...set].map(k=>`<option value="${E(k)}">${E(k)}</option>`).join('');info()};
 $('#x2s').onchange=()=>{o.unit='';fillU()};$('#x2u').onchange=fillL;['x2l','x2v','x2c','x2a'].forEach(i=>$('#'+i).onchange=info);
 $('#x2go').onclick=()=>T.start(val());$('#x2full').onclick=()=>T.start({full:true,cnt:50,mins:90,avoid:$('#x2a').checked});fillU();
 // history
 const res=t.results.slice().reverse();if(res.length){const pc=r=>Math.round(100*r.c/r.n);const h=document.createElement('div');h.innerHTML=`<h3 class="sec">سجل الامتحانات (${res.length})</h3>`+res.slice(0,15).map((r,i)=>{const p=pc(r),prev=res[i+1],d=prev?p-pc(prev):null;return `<div class="card" style="padding:12px"><div class="row spread"><span class="mut">${new Date(r.d).toLocaleDateString('ar-EG')} • ${r.n} سؤال${r.elapsed?' • '+Math.round(r.elapsed/60)+' د':''}${r.full?' • شامل':''}</span><b>${p}%${d==null?'':` <span style="color:${d>=0?'var(--ok,#35D69A)':'var(--bad)'};font-size:13px">${d>=0?'▲':'▼'} ${Math.abs(d)}</span>`}</b></div></div>`}).join('')+(res.length>1?`<div class="mut" style="margin:6px 4px">الأسهم تقارن كل نتيجة بما قبلها. المتوسط: ${Math.round(res.reduce((a,r)=>a+pc(r),0)/res.length)}%.</div>`:'');main.appendChild(h)}};
const origFin=T.doFinish;
T.doFinish=function(){const t0=ST(),e=t0.exam;if(!e)return origFin();const snap={qs:e.qs,ans:e.ans,scope:e.scope};origFin();
 const t=ST(),r=t.results[t.results.length-1];if(!r)return;t.seen=t.seen||{};const les={};
 snap.qs.forEach((q,i)=>{t.seen[q.id]=1;const k=q.subj+'|'+q.lt;les[k]=les[k]||[0,0,q.sid,q.sec,q.ui,q.li,q.lt];les[k][1]++;if(snap.ans[i]===q.a)les[k][0]++});
 r.les=Object.entries(les).map(([k,v])=>({s:k.split('|')[0],t:v[6],c:v[0],n:v[1],sid:v[2],sec:v[3],ui:v[4],li:v[5]}));r.full=!!(snap.scope&&snap.scope.full);
 const lvs={};snap.qs.forEach((q,i)=>{const l=q.lv||0;lvs[l]=lvs[l]||[0,0];lvs[l][1]++;if(snap.ans[i]===q.a)lvs[l][0]++});r.lvs=lvs;SV(t);
 const prev=t.results[t.results.length-2],p=Math.round(100*r.c/r.n),weak=r.les.filter(x=>x.c/x.n<.6).sort((a,b)=>a.c/a.n-b.c/b.n).slice(0,6);
 const div=document.createElement('div');div.className='card';div.innerHTML=`<h3 style="margin-top:0">تقرير تفصيلي</h3>${prev?`<div class="mut">مقارنة بالامتحان السابق: ${Math.round(100*prev.c/prev.n)}% ← ${p}%</div>`:''}${r.elapsed?`<div class="mut">الزمن المستغرق: ${Math.floor(r.elapsed/60)} دقيقة و${r.elapsed%60} ثانية</div>`:''}<div class="bars" style="margin-top:10px">${Object.entries(lvs).map(([l,v])=>`<div class="r"><span>${l==0?'تدريب سريع':LV[l]}</span><div class="bar"><i style="width:${Math.round(100*v[0]/v[1])}%"></i></div><b>${v[0]}/${v[1]}</b></div>`).join('')}</div>${weak.length?`<b style="display:block;margin-top:12px">دروس تحتاج مراجعة</b>`+weak.map(x=>`<div class="row spread" style="margin-top:6px"><span>${E(x.s)}: ${E(x.t)} (${x.c}/${x.n})</span>${x.sec?`<button class="btn sm" onclick="st={s:'${x.sid}',sec:'${x.sec}',i:${x.ui},l:${x.li}};R()">فتح</button>`:''}</div>`).join(''):'<div class="mut" style="margin-top:10px">لا توجد دروس ضعيفة في هذا الامتحان.</div>'}`;
 const m=$('#main'),first=m&&m.children[1];if(m)m.insertBefore(div,first||null)};
})();

;
// Per-option explanation overrides. FIX(question text, {optionIndex:'explanation'}); ids and answers are untouched.
(function(){const M=window.__FIXES=window.__FIXES||[];window.FIX=function(q,o){M.push([q,o])};
window.applyFixes=function(){const idx={};const each=L=>{['q','qb'].forEach(k=>(L[k]||[]).forEach(x=>{(idx[x.q]=idx[x.q]||[]).push(x)}))};
(window.ALL_SUBJ?ALL_SUBJ():[window.SUBJ_PH,window.SUBJ_CH,window.SUBJ_BI,window.SUBJ_AR,window.SUBJ_EN]).filter(Boolean).forEach(S=>{(S.foundation||[]).forEach(each);(S.units||[]).forEach(u=>u.lessons.forEach(each))});
M.forEach(([q,o])=>(idx[q]||Object.keys(idx).filter(k=>k.indexOf(q)===0).reduce((a,k)=>a.concat(idx[k]),[])).forEach(x=>{if(!Array.isArray(x.ox))return;Object.keys(o).forEach(i=>{if(+i!==x.a)x.ox[i]=o[i]})}));M.length=0}})();

;
// ASCEND tools 3: stats, flashcards (from lesson summaries), essay practice (self-marked). Additive keys inside nib_tools: fc, es.
(function(){
const $=s=>document.querySelector(s),NB=window.NB,E=NB.esc,ic=window.ic,T=window.TOOLS;
const ST=()=>NB.tools(),SV=o=>NB.saveTools(o);
const SUBS=()=>window.ALL_SUBJ()||[];
const SCOL={ph:'#27C8F0',ch:'#35D69A',bi:'#81D99B',ar:'#F4C65B',en:'#A78BFA',geo:'#C9A227'};
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').trim();
function lessons(sid){const out=[];SUBS().filter(s=>!sid||s.id==sid).forEach(s=>{const add=(L,u,k)=>{const sm=(L.sum||[]).map(strip).filter(x=>x.length>6);if(sm.length)out.push({k:s.id+'|'+k,sid:s.id,subj:s.name,u:u,t:strip(L.t),sum:sm})};(s.foundation||[]).forEach((L,i)=>add(L,'تأسيس','f'+i));(s.units||[]).forEach((un,ui)=>un.lessons.forEach((L,li)=>add(L,strip(un.t),'u'+ui+'_'+li)))});return out}
const head=(t,sub)=>`<div class="card"><h3 style="margin:0 0 4px">${t}</h3><div class="mut">${sub}</div></div>`;
const chips=(cur,list,fn)=>`<div class="chips" role="group">${list.map(x=>`<button class="chip ${cur==x[0]?'on':''}" aria-pressed="${cur==x[0]}" onclick="${fn}('${x[0]}')">${E(x[1])}</button>`).join('')}</div>`;
const subjChips=(cur,fn)=>chips(cur,[['','كل المواد']].concat(SUBS().map(s=>[s.id,s.name])),fn);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ---- stats
T.stats=function(){const t=ST(),P=NB.prog(),pr=t.practice||{seen:0,correct:0,wrong:0},rs=t.results||[];
const rows=SUBS().map(s=>{let n=0,d=0;const cnt=L=>{n++;if(P.done[s.id+'|'+L]){}};return s});
let per={};rs.forEach(r=>Object.entries(r.per||{}).forEach(([k,v])=>{per[k]=per[k]||[0,0];per[k][0]+=v[0];per[k][1]+=v[1]}));
const doneN=Object.keys(P.done||{}).filter(k=>P.done[k]).length;
const fc=t.fc||{},es=t.es||{};const fcN=Object.keys(fc).length,esN=Object.keys(es).length;
const pct=(a,b)=>b?Math.round(100*a/b):0;
const bars=Object.keys(per).length?Object.entries(per).map(([k,v])=>{const p=pct(v[0],v[1]);return `<div class="r"><span>${E(k)}</span><div class="bar ${p>=80?'g':p>=50?'':'e'}"><i style="width:${p}%"></i></div><b>${p}%</b></div>`}).join(''):'<div class="mut">لا توجد نتائج امتحانات بعد. أنهِ امتحانًا لتظهر نسبك لكل مادة.</div>';
const last=rs.slice(-8).map(r=>pct(r.c,r.n));
const spark=last.length>1?`<div class="mut" style="margin-top:8px">آخر ${last.length} امتحانات (٪): ${last.join(' ← ')}</div>`:'';
$('#main').innerHTML=head('إحصائياتي','كل الأرقام محسوبة من نشاطك على هذا الجهاز فقط.')+
`<div class="card"><b>الأداء العام</b><div class="mut" style="margin-top:8px">دروس مكتملة: <b>${doneN}</b><br>إجابات التدريب داخل الدروس: <b>${pr.seen||0}</b> (صحيحة ${pr.correct||0}، خاطئة ${pr.wrong||0}، الدقة ${pct(pr.correct||0,pr.seen||0)}%)<br>امتحانات منتهية: <b>${rs.length}</b><br>أسئلة في دفتر الأخطاء: <b>${Object.keys(t.mistakes||{}).length}</b><br>بطاقات تمت مراجعتها: <b>${fcN}</b> • أسئلة مقالية قيّمتها: <b>${esN}</b></div></div>`+
`<div class="card"><b>الدقة في الامتحانات حسب المادة</b><div class="bars" style="margin-top:10px">${bars}</div>${spark}</div>`};
// ---- flashcards
const FB=[1,2,4,8,16];
T._f={s:'',i:0,show:0,q:null};
T.cards=function(){const f=T._f,t=ST();t.fc=t.fc||{};const all=lessons(f.s),now=Date.now();
if(!f.q||f.q.s!=f.s){f.q={s:f.s,list:sh(all.filter(l=>!t.fc[l.k]||t.fc[l.k].due<=now).concat([])).map(l=>l.k)};f.i=0;f.show=0}
const dueN=all.filter(l=>!t.fc[l.k]||t.fc[l.k].due<=now).length;
const cur=f.q.list[f.i],L=all.find(l=>l.k==cur);
let body;
if(!L)body=`<div class="card"><b>أنهيت بطاقات اليوم</b><div class="mut" style="margin-top:6px">لا توجد بطاقات مستحقة الآن في هذا الاختيار. ارجع لاحقًا أو غيّر المادة.</div></div>`;
else body=`<div class="card" style="min-height:190px"><span class="tag" style="background:${SCOL[L.sid]}22;color:${SCOL[L.sid]}">${E(L.subj)}</span><span class="tag g">من إعداد التطبيق</span><div class="mut" style="margin-top:8px">${E(L.u)}</div><h3 style="margin:12px 0">${E(L.t)}</h3><div class="mut">ما أهم ما تتذكره عن هذا الدرس؟ قل الأفكار بصوت عالٍ ثم اكشف.</div>${f.show?`<ul style="margin-top:12px">${L.sum.map(x=>`<li style="margin-bottom:6px">${E(x)}</li>`).join('')}</ul>`:''}</div>
<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">${f.show?`<button class="btn" onclick="TOOLS.cr(0)">لم أتذكر</button><button class="btn" onclick="TOOLS.cr(1)">تذكرت جزءًا</button><button class="btn pri" onclick="TOOLS.cr(2)">تذكرت جيدًا</button>`:`<button class="btn pri" onclick="TOOLS._f.show=1;TOOLS.cards()">اكشف الملخص</button>`}</div>`;
$('#main').innerHTML=head('بطاقات المراجعة',`${dueN} بطاقة مستحقة. كل بطاقة هي ملخص درس؛ التقييم يحدد موعد عودتها (١ و٢ و٤ و٨ و١٦ يومًا).`)+subjChips(f.s,'TOOLS.cs')+body};
T.cs=function(v){T._f.s=v;T._f.q=null;T.cards()};
T.cr=function(r){const f=T._f,t=ST();t.fc=t.fc||{};const k=f.q.list[f.i];const o=t.fc[k]||{box:0};o.box=r==2?Math.min(4,o.box+1):r==1?o.box:0;o.due=Date.now()+(r==0?0.01:FB[o.box])*864e5;t.fc[k]=o;SV(t);f.i++;f.show=0;T.cards()};
// ---- essay practice
T._e={s:'',k:null,show:0,mode:0};
const PR=['اشرح بأسلوبك أهم أفكار درس','لخّص في فقرة قصيرة ما درسته في','اذكر النقاط الرئيسية في درس'];
T.essay=function(){const e=T._e,t=ST();t.es=t.es||{};const all=lessons(e.s);
let L=all.find(l=>l.k==e.k);if(!L&&all.length){L=all[Math.floor(Math.random()*all.length)];e.k=L.k;e.show=0}
const prompt=L?PR[L.k.length%3]+' «'+L.t+'»':'';
const body=!L?'<div class="card">لا توجد دروس بملخصات لهذه المادة.</div>':`<div class="card"><span class="tag" style="background:${SCOL[L.sid]}22;color:${SCOL[L.sid]}">${E(L.subj)}</span><span class="tag g">من إعداد التطبيق</span><h3 style="margin:12px 0">${E(prompt)}</h3><textarea id=essa rows=7 aria-label="إجابتك" style="width:100%" placeholder="اكتب إجابتك هنا قبل أن تكشف النقاط المرجعية">${E(e.txt||'')}</textarea>
<div class="mut" style="margin-top:6px">الإجابة تُكتب للتدريب فقط ولا تُحفظ بعد الانتقال لسؤال آخر.</div>
${e.show?`<div class="card" style="margin-top:10px"><b>نقاط مرجعية (ملخص الدرس)</b><ul style="margin-top:8px">${L.sum.map(x=>`<li style="margin-bottom:6px">${E(x)}</li>`).join('')}</ul></div><div class="mut" style="margin:10px 0">قارن إجابتك بالنقاط ثم قيّم نفسك بصدق:</div><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" onclick="TOOLS.er(0)">ناقصة</button><button class="btn" onclick="TOOLS.er(1)">جيدة</button><button class="btn pri" onclick="TOOLS.er(2)">ممتازة</button></div>`:`<button class="btn pri" style="margin-top:10px" onclick="TOOLS._e.txt=document.getElementById('essa').value;TOOLS._e.show=1;TOOLS.essay()">اكشف النقاط المرجعية</button>`}</div>`;
const rated=Object.values(t.es),pc=rated.length?Math.round(100*rated.filter(x=>x==2).length/rated.length):0;
$('#main').innerHTML=head('تدريب الأسئلة المقالية',`نصف الامتحان مقالي. اكتب إجابتك بنفسك ثم قارنها بملخص الدرس. قيّمت ${rated.length} سؤالًا، منها ${pc}% ممتازة.`)+subjChips(e.s,'TOOLS.esub')+body};
T.esub=function(v){T._e={s:v,k:null,show:0,txt:''};T.essay()};
T.er=function(r){const e=T._e,t=ST();t.es=t.es||{};t.es[e.k]=r;SV(t);T._e={s:e.s,k:null,show:0,txt:''};T.essay()};
})();

;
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

;
// ASCEND 2027 app shell: home, subjects, lesson page, settings, navigation. Data keys: mh27, nib_tools, nib_sched, nib_settings.
const $=s=>document.querySelector(s),NBx=window.NB;
let S=NBx.prog();const save=()=>NBx.saveProg(S);
const esc=NBx.esc,ATTR=NBx.attr;
window.ALL_SUBJ=()=>{try{if(window.__SYNCALL)window.__SYNCALL();if(window.SUBJ_GEO&&!ALL.some(s=>s.id==='geo'))ALL.push(window.SUBJ_GEO);}catch(e){}return ALL;};
const ALL=[window.SUBJ_PH,window.SUBJ_CH,window.SUBJ_BI,window.SUBJ_AR,window.SUBJ_EN,window.SUBJ_GEO].filter(Boolean);
window.__SYNCALL=function(){try{['PH','CH','BI','AR','EN','GEO'].forEach(function(k){var S=window['SUBJ_'+k];if(!S)return;var j=-1;for(var q=0;q<ALL.length;q++){if(ALL[q]&&ALL[q].id===S.id){j=q;break}}if(j>=0){if(ALL[j]!==S)ALL[j]=S}else{ALL.push(S)}})}catch(e){}};
/* ===== تحميل محتوى المواد الكامل (أسئلة/شرح) بعد أول رسم ثم إعادة بناء ALL =====
   الملفات دي بتتأخر عن الإقلاع عشان الحجم، وبعض الدروس بتوصل من غير qb/q.
   هنا بنحمّلها مرة واحدة عند الحاجة وبنعيد بناء ALL عليها. */
(function(){
  var FILES={ph:'b_phch.js?v=0af256a3',en:'b_en.js',bi:'b_bi.js?v=1f979af5',ar:'b_ar.js?v=215f11a7'};
  var GLB={ph:'SUBJ_PH',en:'SUBJ_EN',bi:'SUBJ_BI',ar:'SUBJ_AR'};
  function full(id){var s=window[GLB[id]];if(!s||!s.units)return false;
    for(var i=0;i<s.units.length;i++){var ls=s.units[i].lessons||[];for(var j=0;j<ls.length;j++){var L=ls[j];if(L&&((L.qb&&L.qb.length)||(L.q&&L.q.length)))return true}}
    return false}
  function one(src){return new Promise(function(res){var s=document.createElement('script');s.src=src;s.async=false;s.onload=function(){res(1)};s.onerror=function(){res(0)};(document.body||document.documentElement).appendChild(s)})}
  function rebuild(){try{ALL.splice(0,ALL.length,...[window.SUBJ_PH,window.SUBJ_CH,window.SUBJ_BI,window.SUBJ_AR,window.SUBJ_EN,window.SUBJ_GEO].filter(Boolean))}catch(e){}}
  var busy=null,done=false;
  window.AD_LOAD_CONTENT=function(){
    if(done)return Promise.resolve(true);
    if(busy)return busy;
    var ids=Object.keys(FILES).filter(function(k){return !full(k)});
    if(!ids.length){done=true;return Promise.resolve(true)}
    busy=ids.reduce(function(p,k){return p.then(function(){return one(FILES[k])})},Promise.resolve())
      .then(function(){rebuild();done=true;busy=null;return true})
      .catch(function(){busy=null;return false});
    return busy;
  };
  window.AD_CONTENT_READY=function(){return done||Object.keys(FILES).every(full)};
})();

// >>> reconcile type claims with the real file list
(function(){
 var LX='شرح هذا الدرس في ملف PDF داخل قسم «ملفات الدرس» بالأسفل (معاينة داخل التطبيق وتنزيل).';
 var LN='لا يوجد ملف شرح لهذا الدرس بعد. الملفات المتاحة له (أسئلة وإجابات) في قسم «ملفات الدرس» بالأسفل.';
 var SX='ملخص الدرس موجود كملف PDF بالأسفل.';
 var SN='لا يوجد ملف ملخص لهذا الدرس بعد.';
 function has(L,k){var ps=L.pdfs||[];for(var i=0;i<ps.length;i++){var f=ps[i];if(f.k===k||String(f.t||'').indexOf(k)>=0||String(f.p||'').indexOf(k)>=0)return true}return false}
 function fixL(L){
  if(!L)return;
  var lg=L.long||[],sm=L.sum||[];
  if(lg.length===1&&(lg[0]===LX||lg[0]===LN))L.long=[has(L,'شرح')?LX:LN];
  if(sm.length===1&&(sm[0]===SX||sm[0]===SN))L.sum=[has(L,'ملخص')?SX:SN];
 }
 function run(){try{ALL.forEach(function(s){(s.foundation||[]).forEach(fixL);(s.units||[]).forEach(function(u){(u.lessons||[]).forEach(fixL)})})}catch(e){console.error('reconcile',e)}}
 run();window.NB_RECONCILE=run;
 window.addEventListener('load',function(){run();setTimeout(run,300);setTimeout(run,900);setTimeout(run,1800)});
})();
const PENDING=[['bi','الأحياء'],['ar','اللغة العربية']].filter(p=>!ALL.find(s=>s.id==p[0]));
const SC={ph:'#27C8F0',ch:'#35D69A',bi:'#81D99B',ar:'#F4C65B',en:'#A78BFA',geo:'#8FA3B8'};
const INK={ph:'#1B6E86',ch:'#177A55',bi:'#3F7A4E',ar:'#8A6413',en:'#5B4BA8',geo:'#5A6E85'};
// content status per subject (honest, not derived from progress)
const STAT={ph:['full','كل دروس المنهج فيها ملفات'],ch:['full','كل دروس المنهج فيها ملفات — بقي قسم التأسيس'],en:['full','كل دروس المنهج فيها ملفات (مع ثغرات مذكورة داخل الدروس)']};
const stOf=s=>STAT[s.id]||['partial','جزئي'];
const STAG={full:['e','المحتوى جاهز'],partial:['g','محتوى جزئي'],prep:['','قيد الإعداد']};
let st={s:null,sec:null,i:null,l:null},LF='all',_last='';
const key=(s,sec,i,l)=>[s,sec,i,l].join('|');
const DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const todayName=()=>DAYS[(new Date().getDay()+1)%7];
const isExtraRow=L=>/^(أسئلة وامتحانات|بنك أسئلة)/.test(String((L&&L.t)||''));
const unitsOf=s=>{const L0=window['SUBJ_'+String(s.id||'').toUpperCase()];return (L0&&L0.units&&L0.units.length===(s.units||[]).length)?L0.units:s.units};
const realIdx=u=>(u.lessons||[]).map((L,l)=>l).filter(l=>!isExtraRow(u.lessons[l]));
const realLessons=u=>realIdx(u).map(l=>u.lessons[l]);
function prog(s){let d=0,n=0;(unitsOf(s)||[]).forEach((u,i)=>realIdx(u).forEach(l=>{n++;if(S.done[key(s.id,'u',i,l)])d++}));return[d,n,n?Math.round(100*d/n):0]}
function annotateFiles(){try{const LK=window.NB_PDF_LINKS||{};ALL.forEach(s=>{(unitsOf(s)||[]).forEach((u,ui)=>{(u.lessons||[]).forEach((L,li)=>{if(!L||((L.pdfs||[]).length))return;const f=LK[s.id+'_c'+(ui+1)+'l'+(li+1)];if(f&&f.length)L.pdfs=f.map(x=>({k:x.k,p:x.p,t:String(L.t||'').replace(/^الدرس\s+[^:]+:\s*/,'')+' — '+x.k}))})})})}catch(e){}}
function annotateFiles(){try{const D=window.NBF_DATA||{};if(!D||window.__nbfA)return;window.__nbfA=1;ALL.forEach(s=>{(unitsOf(s)||[]).forEach((u,ui)=>{realIdx(u).forEach(li=>{const L=u.lessons[li];if(!L||((L.pdfs||[]).length))return;const f=D[s.id+'_c'+(ui+1)+'l'+(li+1)];if(!f)return;let n=0;Object.keys(f).forEach(k=>{const q=f[k];if(q&&(!window.NBPDF||!NBPDF.has||NBPDF.has(q)))n++});if(n)L._nbf=n})})})}catch(e){}}
function built(s){let f=0,n=0;(unitsOf(s)||[]).forEach(u=>realLessons(u).forEach(L=>{n++;if(((L.pdfs||[]).length)||L._nbf)f++}));return[f,n,n?Math.round(100*f/n):0]}
function covStats(s){const us=(unitsOf(s)||[]);let files=0,les=0,sum=0;us.forEach(u=>{try{const t=u2stats(u);files+=t.f;les+=t.n;sum+=t.done}catch(e){}});return{files:files,lessons:les,pct:us.length?Math.round(sum/us.length):0}}
function uprog(s,i){const u=(unitsOf(s)||[])[i]||{};const ix=realIdx(u);const d=ix.filter(l=>S.done[key(s.id,'u',i,l)]).length;return[d,ix.length,ix.length?Math.round(100*d/ix.length):0]}
function ubuilt(s,i){const u=(unitsOf(s)||[])[i]||{};const ls=realLessons(u);let f=0;ls.forEach(L=>{if(((L.pdfs||[]).length)||L._nbf)f++});return[f,ls.length]}
const lessonCount=s=>(unitsOf(s)||[]).reduce((a,u)=>a+realLessons(u).length,0);
function seq(s){const a=[];(s.foundation||[]).forEach((f,i)=>a.push(['f',i,0]));(s.units||[]).forEach((u,i)=>u.lessons.forEach((_,l)=>a.push(['u',i,l])));return a}
const getL=(s,sec,i,l)=>sec=='f'?(s.foundation||[])[i]:((s.units||[])[i]||{lessons:[]}).lessons[l];
const isDone=(s,x)=>S.done[key(s.id,x[0],x[1],x[2])];
const goStr=(sid,x)=>`st={s:'${sid}',sec:'${x[0]}',i:${x[1]},l:${x[2]}};R()`;
function nextUndone(s){return seq(s).find(x=>!isDone(s,x))}
const tools=()=>NBx.tools();
function achievements(){const A=[],T=tools(),tot=ALL.reduce((a,s)=>a+prog(s)[0],0);
if(tot>=1)A.push(['check','أول درس مكتمل','e']);if(tot>=10)A.push(['flame','10 دروس مكتملة','g']);if(tot>=25)A.push(['trophy','25 درسًا مكتملًا','g']);if(tot>=50)A.push(['trophy','50 درسًا مكتملًا','g']);
if(T.results.length)A.push(['exam','أول امتحان','c']);if(T.results.some(r=>r.n&&r.c/r.n>=.8))A.push(['target','نتيجة 80% فأكثر','g']);
ALL.forEach(s=>{const p=prog(s);if(p[1]&&p[0]==p[1])A.push(['trophy','أنهيت '+s.name,'g'])});return A}
const sbar=(p,c)=>`<div class="bar ${c||''}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const icm=(n,sty)=>ic(n).replace('class="ico"',`class="ico" style="${sty}"`);
function statusTag(s,pct){const k=(pct==null?stOf(s)[0]:(pct>=100?'full':(pct>0?'partial':'prep'))),g=STAG[k];return `<span class="tag ${g[0]}">${g[1]}</span>`}
const arPl=(n,a,b,c,d)=>{n=Math.abs(n);return n===1?a:n===2?b:(n>=3&&n<=10?c:d)};
const P_UNIT={'باب':['باب','بابان','أبواب','بابًا'],'فصل':['فصل','فصلان','فصول','فصلًا'],'وحدة':['وحدة','وحدتان','وحدات','وحدة']};
const unitPlural=(w,n)=>{const f=P_UNIT[w]||[w,w,w,w];return arPl(n,f[0],f[1],f[2],f[3])};
const lesPl=n=>arPl(n,'درس','درسان','دروس','درسًا');
const filePl=n=>arPl(n,'ملف','ملفان','ملفات','ملفًا');
function subCard(s){const b=built(s),cv=covStats(s),n=(s.units||[]).length,ar=x=>String(x);if(s.exams&&!n)return `<button class="card sc" style="--c:${SC[s.id]||'#22d3ee'}" onclick="st={s:'${s.id}'};R()"><div class="sic">${ic(SUBIC[s.id]||'book')}</div><b>${s.name}</b><div class="mut">${ar(s.exams)} امتحان • ${ar(s.examQs)} سؤال</div><div class="row spread" style="margin-top:10px"><span class="mut">الامتحانات الإلكترونية جاهزة</span><b style="font-size:15px">${ar(s.exams)}</b></div><div style="margin-top:8px"><span class="tag e">امتحانات</span></div></button>`;return `<button class="card sc" style="--c:${SC[s.id]||'#22d3ee'}" onclick="st={s:'${s.id}'};R()"><div class="sic">${ic(SUBIC[s.id]||'book')}</div><b>${s.name}</b><div class="mut"><bdi>${ar(n)}</bdi> ${unitPlural(s.unitWord||'وحدة',n)} • <bdi>${ar(lessonCount(s))}</bdi> ${lesPl(lessonCount(s))}</div><div class="row spread" style="margin-top:10px;align-items:baseline"><b style="font-size:17px">${ar(cv.files)} ${filePl(cv.files)}</b><span class="mut" style="font-size:12.5px" dir="ltr">${ar(cv.pct)}% من الملفات الكاملة</span></div>${sbar(cv.pct)}<div style="margin-top:8px">${(b[1]&&b[0]===b[1])?`<span class="tag e">كل الدروس عندها ملفات</span>`:statusTag(s,cv.pct)}</div></button>`}
function pendCard(p){return `<div class="card sc soon" style="--c:${SC[p[0]]}"><div class="sic">${ic(SUBIC[p[0]])}</div><b>${p[1]}</b><div class="mut">قيد الإعداد: لم يُبنَ محتواها بعد</div><div style="margin-top:10px"><span class="tag">قيد الإعداد</span></div></div>`}
function topbar(){$('#top').innerHTML=`<button class="brand" onclick="st={};R()" aria-label="الرئيسية"><div class="logo"><img class="v3logo" src="assets/logo.svg" alt="ASCEND"></div><div><h1>ASCEND <span style="font-size:13px;color:var(--cy);font-weight:700;letter-spacing:1px">2027</span></h1><small class="devname">من تطوير <b>محمد حموده</b></small></div></button><div class="row" style="flex-wrap:nowrap"><button class="ibtn" onclick="st={tool:'search'};R()" aria-label="بحث">${ic('search')}</button><button class="ibtn" onclick="st={tool:'settings'};R()" aria-label="الإعدادات">${ic('gear')}</button></div>`}
function bnav(){const cur=st.play?'play':st.tool=='mistakes'?'bug':st.tool=='settings'?'me':st.subjects||st.s||st.tool=='examHome'||st.tool=='run'||st.tool=='sched'?'book':!st.tool&&!st.files&&!st.videos&&!st.myfiles&&!st.backlog?'home':'';$('#bnav').innerHTML=[['home','الرئيسية',"st={}"],['book','المواد',"st={subjects:1}"],['play','العب',"st={play:1}"],['bug','أخطائي',"st={tool:'mistakes'}"],['me','حسابي',"st={tool:'settings'}"]].map(x=>`<button class="${x[0]==cur?'on':''}" ${x[0]==cur?'aria-current="page"':''} onclick="${x[2]};R()">${ic(x[0])}${x[1]}</button>`).join('')}
const TN={examHome:'الامتحان',run:'الامتحان',exams:'امتحانات السنين',mistakes:'دفتر الأخطاء',search:'بحث',sched:'الجدول',backup:'نسخ احتياطي',settings:'الإعدادات'};
function crumb(){topbar();bnav();const c=[`<a href="#" onclick="st={};R();return false">الرئيسية</a>`];if(st.subjects)c.push('<span>المواد</span>');
if(st.s){const s=ALL.find(x=>x.id==st.s);if(s){c.push(`<a href="#" onclick="st={subjects:1};R();return false">المواد</a>`);c.push(st.sec?`<a href="#" onclick="st={s:'${st.s}'};R();return false">${s.name}</a>`:`<span>${s.name}</span>`);if(st.sec&&st.sec!='f'&&s.units[st.i])c.push(`<span>${esc(s.units[st.i].t)}</span>`)}}
if(st.tool)c.push('<span>'+(TN[st.tool]||'')+'</span>');if(st.files)c.push('<span>الملفات</span>');if(st.videos)c.push('<span>الفيديوهات</span>');if(st.backlog)c.push('<span>تراكمات الطالب</span>');if(st.myfiles)c.push('<span>ملفاتك كلها هنا</span>');
$('#crumb').innerHTML=(st.s||st.subjects||st.tool||st.files||st.videos||st.myfiles||st.backlog)?c.join(' › '):''}
// ---------- schedule helpers shared with home ----------
function pl(n){const a=Math.abs(+n||0)%100;if(a===1)return 'مهمة';if(a===2)return 'مهمتان';if(a>=3&&a<=10)return 'مهام';return 'مهمة'}
function seedPlan(){try{if(localStorage.getItem('nib_sched_seed'))return;const S=NB.sched();if(!S.items.length){const td=todayName(),times=['16:00','17:00','18:00'],mins=[45,40,30];let k=0;for(const s of ALL){if(k>=3)break;const x=nextUndone(s);if(!x)continue;const L=getL(s,x[0],x[1],x[2]);if(!L)continue;S.items.push({d:td,t:times[k],s:s.name,m:mins[k],note:String(L.t||'').slice(0,80),p:'m',id:'seed'+k});k++}if(k)NB.saveSched(S)}localStorage.setItem('nib_sched_seed','1')}catch(e){}}
function schedInfo(){const sc=NBx.sched(),t=todayName(),ti=DAYS.indexOf(t);const items=sc.items.map((x,i)=>({...x,i}));return{items,today:items.filter(x=>x.d==t).sort((a,b)=>(a.t||'').localeCompare(b.t||'')),overdue:items.filter(x=>!x.done&&DAYS.indexOf(x.d)>=0&&DAYS.indexOf(x.d)<ti)}}
function weekBars(){const ws=NBx.weekStart().getTime(),cnt=Array(7).fill(0);Object.values(S.dts||{}).forEach(ts=>{if(ts>=ws&&ts<ws+7*864e5)cnt[Math.floor((ts-ws)/864e5)]++});const ex=Array(7).fill(0);tools().results.forEach(r=>{if(r.d>=ws&&r.d<ws+7*864e5)ex[Math.floor((r.d-ws)/864e5)]++});return{cnt,ex,total:cnt.reduce((a,b)=>a+b,0),exams:ex.reduce((a,b)=>a+b,0)}}
function home(){try{seedPlan()}catch(e){}document.body.classList.add('v3home');document.body.classList.remove('home-light');const T=tools(),sset=NBx.settings(),tot=ALL.reduce((a,s)=>a+prog(s)[1],0),dn=ALL.reduce((a,s)=>a+prog(s)[0],0),pc=tot?Math.round(100*dn/tot):0,A=achievements(),si=schedInfo(),wb=weekBars();
// continue / start
let cta='',tgt=null;if(S.last){const s=ALL.find(x=>x.id==S.last.s);const L=s&&getL(s,S.last.sec,S.last.i,S.last.l);if(L)tgt={s,x:[S.last.sec,S.last.i,S.last.l],L,cont:1}}
if(!tgt){for(const s of ALL){const x=nextUndone(s);if(x){tgt={s,x,L:getL(s,x[0],x[1],x[2])};break}}}
const best=T.results.length?Math.max(...T.results.map(r=>Math.round(100*r.c/r.n))):0;
const avg=T.results.length?Math.round(T.results.reduce((a,r)=>a+100*r.c/r.n,0)/T.results.length):0;
const due=Object.values(T.mistakes).filter(m=>m.due<=Date.now()).length;
const startGo=tgt?goStr(tgt.s.id,tgt.x):"st={subjects:1}";
const cont=tgt?`<button class="v3cont" onclick="${goStr(tgt.s.id,tgt.x)}"><span class="v3cimg"></span><span class="v3ctx"><b>${tgt.cont?'كمّل من حيث توقفت':'ابدأ المذاكرة'}</b><span class="v3cl">${esc(tgt.L.t)}</span><small>${tgt.s.name}</small></span><span class="v3cgo">${ic('play')}</span></button>`:'';
const plan=si.today.length?si.today.map(x=>{const sid=(ALL.find(s=>s.name==x.s)||{}).id||'';return `<div class="v3row ${x.done?'done':''}" style="--c:${SC[sid]||'#2F7BFF'}"><span class="v3tile">${ic(SUBIC[sid]||'book')}</span><div class="v3rt"><b>${esc(x.s)}</b><small>${esc(x.note||((x.m||0)+' دقيقة'))}</small></div>${x.t?`<span class="v3tm">${esc(x.t)}</span>`:''}<button class="v3chk ${x.done?'on':''}" onclick="TOOLS.togS(${x.i},'home')" aria-label="${x.done?'إلغاء الإنجاز':'تعليم كمنتهية'}" aria-pressed="${!!x.done}">${x.done?ic('check'):''}</button></div>`}).join(''):`<div class="v3empty">يوم راحة اليوم. <a href="#" onclick="st={tool:'sched'};R();return false">افتح الخطة</a></div>`;
const recent=(S.recent||[]).map(r=>{const s=ALL.find(x=>x.id==r.s),L=s&&getL(s,r.sec,r.i,r.l);return L?`<a class="lrow" href="#" onclick="${goStr(s.id,[r.sec,r.i,r.l])};return false"><span>${esc(L.t)}<br><small class="mut">${s.name}</small></span>${ic('left')}</a>`:''}).filter(Boolean).slice(0,4).join('');
const maxb=Math.max(1,...wb.cnt);
$('#main').innerHTML=`<div class="v3home-wrap">
<div class="v3hero"><div class="v3hero-art"></div><div class="v3hero-txt"><div class="v3hi">مرحباً بك في</div><div class="v3brand">ASCEND</div><div class="v3tag">رحلتك نحو التفوق تبدأ من هنا ..</div><button class="v3cta" onclick="${startGo}">${ic('play')} ابدأ الرحلة</button></div></div>
<div class="v3stats">
<div class="v3st">${ic('check')}<b>${dn}</b><span>درس مكتمل</span></div>
<div class="v3st">${ic('trophy')}<b>${A.length}</b><span>إنجازات</span></div>
<div class="v3st">${ic('exam')}<b>${T.results.length?best+'%':'—'}</b><span>أفضل امتحان</span></div>
<div class="v3ring" style="--p:${pc}"><i><b>${pc}%</b></i><span>نسبة التقدم</span></div>
</div>
${cont}
<div class="v3plan"><div class="v3plan-h"><b>خطة اليوم (${todayName()})</b><span class="v3badge">${si.today.filter(x=>x.done).length}/${si.today.length}</span></div>${plan}${si.overdue.length?`<div class="v3empty" style="padding:0 14px 12px">مهام متأخرة: ${si.overdue.length} <a href="#" onclick="st={tool:'sched'};R();return false">افتح الجدول</a></div>`:''}</div>
<div class="v3promo"><span class="v3promo-ic">${ic('trophy')}</span><span class="v3promo-t"><b>مع ASCEND.. أنت أقرب إلى حلمك</b><small>${wb.total} درس و${wb.exams} امتحان منذ السبت</small></span><button class="v3promo-b" onclick="st={tool:'stats'};R()">مستمر في التقدم</button></div>
${recent?`<h3 class="v3sec">آخر الدروس المفتوحة</h3><div class="card">${recent}</div>`:''}
<div class="v3stats" style="grid-template-columns:1fr 1fr;margin-top:4px"><div class="v3st" style="padding:14px 8px">${ic('bug')}<b>${due}</b><span>أخطاء للمراجعة</span></div><div class="v3st" style="padding:14px 8px">${ic('flame')}<b>${wb.total}</b><span>دروس هذا الأسبوع</span></div></div>
</div>`;
topbar();}
function subjects(){$('#main').innerHTML=`<div class="v3quick"><button class="v3q" onclick="st={tool:'examHome'};R()">${ic('exam')}<b>الامتحان</b><small>تدريب ونتائج</small></button><button class="v3q" onclick="st={tool:'sched'};R()">${ic('cal')}<b>الجدول</b><small>خطة الأسبوع</small></button></div><h3 class="v3sec" style="margin-top:4px">كل المواد</h3><div class="sgrid">${ALL.map(subCard).join('')}${PENDING.map(pendCard).join('')}</div><div class="mut" style="margin-top:12px">كل بطاقة بتقول تلات حاجات مختلفة ومش متعارضة: عدد الملفات، ونسبة الملفات الكاملة (شرح وملخص وأسئلة وإجابات ومراجعة — نفس الرقم اللي جوه صفحة المادة بالحرف)، وشارة «كل الدروس عندها ملفات» لما كل درس يبقى عنده ملف واحد على الأقل. نسبة أقل من 100% معناها الملفات ناقصة، مش إن المنهج ناقص. و«محتوى جزئي» مش معناها إنك خلّصت المادة.</div>`}
function lrow(s,sec,i,j,t){const ok=S.done[key(s.id,sec,i,j)];return `<a class="lrow ${ok?'ok':''}" href="#" onclick="st.sec='${sec}';st.i=${i};st.l=${j};R();return false"><div class="dot">${ok?ic('check'):''}</div><span>${t}</span><b style="color:var(--cy);font-size:13px">${ok?'مكتمل':'افتح'}</b></a>`}

function subjOld(){const s=ALL.find(x=>x.id==st.s);if(!s){st={subjects:1};return subjects()}const p=prog(s),b=built(s),c=SC[s.id]||'#22d3ee',nx=nextUndone(s);
const flt=(sec,i,j)=>LF=='all'||(LF=='done')==!!S.done[key(s.id,sec,i,j)];
let h=`<div class="card" style="--c:${c}"><div class="row" style="flex-wrap:nowrap;gap:14px"><div class="sic" style="margin:0">${ic(SUBIC[s.id]||'book')}</div><div style="flex:1"><h2 style="margin:0;font-size:22px">${s.name}</h2><div class="mut">${(s.units||[]).length} ${unitPlural(s.unitWord||'وحدة',(s.units||[]).length)} • ${lessonCount(s)} ${lesPl(lessonCount(s))} • ${b[2]}% • المتبقي ${b[1]-b[0]}</div></div></div>${sbar(b[2])}<div style="margin-top:10px">${statusTag(s,b[2])} <span class="mut">${stOf(s)[1]}</span></div>${s.note?`<div class="mut" style="margin-top:10px">${s.note}</div>`:''}${nx?`<button class="btn pri" style="margin-top:12px" onclick="${goStr(s.id,nx)}">${ic('play')} ${p[0]?'التالي: ':'ابدأ: '}${esc(getL(s,...nx).t).slice(0,60)}</button>`:''}</div>
<div class="chips" role="group" aria-label="تصفية الدروس">${[['all','الكل'],['todo','غير المكتمل'],['done','المكتمل']].map(f=>`<button class="chip ${LF==f[0]?'on':''}" aria-pressed="${LF==f[0]}" onclick="LF='${f[0]}';R()">${f[1]}</button>`).join('')}</div>`;
const nxu=nx&&nx[0]=='u'?nx[1]:-1;
if(s.foundation&&s.foundation.length){const rows=s.foundation.map((f,i)=>flt('f',i,0)?lrow(s,'f',i,0,f.t):'').join('');if(rows)h+=`<h3 class="sec">تأسيسي — خارج عدد دروس المنهج</h3><div class="card chap">${rows}</div>`}
const T=s.units&&s.units[0]&&s.units[0].term?[1,2]:[0];(s.units||[]).length&&T.forEach(tm=>{const us=s.units.map((u,i)=>[u,i]).filter(x=>tm==0||x[0].term==tm);if(us.length)h+=`<h3 class="sec">${tm?'الجزء '+(tm==1?'الأول':'الثاني'):(s.unitWord=='فصل'?'الفصول':'الأبواب')}</h3>`+us.map(([u,i])=>{const q=uprog(s,i),bu=ubuilt(s,i);const rows=u.lessons.map((l,j)=>flt('u',i,j)?lrow(s,'u',i,j,l.t):'').join('');if(!rows&&LF!='all')return '';return `<details class="card chap ${q[2]==100?'done':''}" ${(i==nxu||LF!='all'||(nxu<0&&i==0&&!q[0]))?'open':''}><summary class="hd"><div class="num">${i+1}</div><div style="flex:1;min-width:0"><b style="unicode-bidi:plaintext">${u.t}</b><div class="mut" style="font-size:13.5px">${u.outcomes||''}</div><div class="row spread" style="margin-top:6px"><span class="tag ${q[2]==100?'e':''}">${q[2]==100?'مكتمل':q[0]?'قيد التقدم':'لم يبدأ'}</span><span class="mut">ملفات ${bu[0]}/${bu[1]} • تقدّمك: ${q[0]}/${q[1]} • ${q[2]}%</span></div>${sbar(q[2],q[2]==100?'e':'')}</div><span class="chev">${ic('right')}</span></summary>${(window.NBPDF&&NBPDF.has('units/'+s.id+'/'+s.id+'_c'+(i+1)+'_book.pdf'))?`<div class="row" style="padding:8px 0 4px"><button class="btn pri" onclick="NBPDF.open('units/${s.id}/${s.id}_c${i+1}_book.pdf','ملزمة الفصل كاملة — نسخة معاد تصميمها')">📘 ملزمة الفصل كاملة (نسخة معاد تصميمها)</button></div>`:''}${rows}</details>`}).join('')});
$('#main').innerHTML=h}
// ---------- v2 design: subject page + chapter page ----------
const U2K=['شرح','ملخص','مراجعة','أسئلة','إجابات'];
const u2bank=t=>/بنك أسئلة/.test(t||'');
const u2full=t=>!u2bank(t)&&/كاملًا/.test(t||'');
function __bk(L){try{if(L.q&&L.q.length)return L.q.length;if(L.qb&&L.qb.length)return L.qb.length;var B=window.V2BANK||{};for(var k in B){var a=B[k];if(a&&a.length&&a[0]&&a[0].sr&&a[0].sr.k===L.t)return a.length;}return 0}catch(e){return 0}}
function u2stats(u){const ALLS=u.lessons||[],L=ALLS.filter(l=>!u2bank(l.t)&&!u2full(l.t)),B=ALLS.filter(l=>u2bank(l.t));let f=0,sh=0,qa=0,have=0;L.forEach(l=>{const ks=(l.pdfs||[]).map(p=>p.k);const nf=ks.length||l._nbf||0;f+=nf;have+=nf;if(ks.indexOf('شرح')>=0)sh++;if((ks.indexOf('أسئلة')>=0&&ks.indexOf('إجابات')>=0)||__bk(l)>0)qa++});let bankFiles=0;B.forEach(l=>bankFiles+=(((l.pdfs||[]).length)||l._nbf||0));have+=bankFiles;const n=L.length||1,exp=n*5+(B.length?2:0),pct=exp?Math.round(have*100/exp):0;return{n:L.length,f:f+bankFiles,sh:Math.round(sh*100/n),qa:Math.round(qa*100/n),done:Math.min(pct,100),exp:exp,have:have}}
function u2card(u,i,c){const t=u2stats(u),d=t.done,num=String(i+1).padStart(2,'0');
return `<button class="ch2" style="--c:${c}" onclick="st.u=${i};st.sec=null;st.i=0;st.l=0;R()"><div class="cn">${num}</div><div class="cb"><div class="ct">${esc(u.t)}</div><div class="cm"><span>${t.n} ${lesPl(t.n)}</span><span>${t.f} ${filePl(t.f)}</span></div><div class="br"><span class="bl">شرح</span><span class="bt"><span class="bf" style="width:${t.sh}%;display:block"></span></span><span class="bp">${t.sh}%</span></div><div class="br"><span class="bl">أسئلة</span><span class="bt"><span class="bf q" style="width:${t.qa}%;display:block"></span></span><span class="bp">${t.qa}%</span></div><div class="cp"><span>اكتمال الباب</span><span>${d}%</span></div></div></button>`}
function u2row(u,i,j,c,label){const L=u.lessons[j],have=(L.pdfs||[]).map(p=>p.k);if(__bk(L)>0&&have.indexOf('أسئلة')<0)have.push('أسئلة');const nm=String(L.t).replace(new RegExp('^'+label+'\\s*'),'');
const tags=U2K.map(k=>have.indexOf(k)>=0?`<span class="tg">${k}</span>`:`<span class="tg miss">${k} ناقص</span>`).join('');
return `<button class="lr2" style="--c:${c}" onclick="st.sec='u';st.i=${i};st.l=${j};R()"><div class="ln">${label}</div><div class="lm"><div class="lt">${esc(nm)}</div><div class="lk">${tags}</div></div><span class="lv">‹</span></button>`}
function u2css(){if(document.getElementById('u2css'))return;const st2=document.createElement('style');st2.id='u2css';
st2.textContent=`.ch2{background:var(--glass,rgba(255,255,255,.055));border:1px solid var(--line,rgba(255,255,255,.10));border-radius:18px;padding:13px;margin:0 0 11px;position:relative;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.05);width:100%;text-align:right;font-family:inherit;cursor:pointer;display:block}
.ch2 .cn{position:absolute;inset-inline-start:0;top:0;bottom:0;width:54px;display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:800;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--c,#22d3ee) 22%,transparent);color:color-mix(in srgb,var(--c,#22d3ee) 55%,#fff)}
.ch2 .cb{margin-inline-start:60px}.ch2 .ct{font-size:15px;font-weight:800;line-height:1.35}
.ch2 .cm{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}.ch2 .cm span{border:1px solid var(--line,#e7eaf0);border-radius:8px;padding:2px 7px;font-size:11px;color:var(--mut,#8ea3c7);background:transparent}
.ch2 .br{display:flex;align-items:center;gap:8px;margin-top:9px}.ch2 .bl{font-size:11px;color:var(--mut,#8ea3c7);width:34px;flex:none}
.ch2 .bt{flex:1;height:7px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}.ch2 .bf{height:100%;border-radius:99px;background:var(--c,#22d3ee)}
.ch2 .bf.q{opacity:.45}.ch2 .bp{font-size:10.5px;color:var(--mut,#8ea3c7);width:32px;flex:none;text-align:left;font-variant-numeric:tabular-nums}
.ch2 .cp{display:flex;justify-content:space-between;font-size:11px;color:var(--mut,#8ea3c7);margin-top:7px}
.lr2{display:flex;align-items:center;gap:10px;background:var(--glass,rgba(255,255,255,.055));border:1px solid var(--line,rgba(255,255,255,.10));border-radius:14px;padding:11px 12px;margin-bottom:9px;width:100%;text-align:right;font-family:inherit;cursor:pointer}
.lr2 .ln{width:38px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11.5px;flex:none;background:color-mix(in srgb,var(--c,#22d3ee) 22%,transparent);color:color-mix(in srgb,var(--c,#22d3ee) 55%,#fff)}
.lr2 .lm{flex:1;min-width:0}.lr2 .lt{font-size:13px;font-weight:700;line-height:1.35}.lr2 .lk{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}.lr2 .lv{color:#98a2b3;font-size:15px;flex:none}
.tg{font-size:10px;padding:2px 6px;border-radius:7px;background:color-mix(in srgb,var(--c,#22d3ee) 22%,transparent);color:color-mix(in srgb,var(--c,#22d3ee) 55%,#fff)}
.tg.miss{background:rgba(251,113,133,.18);color:#fb7185;text-decoration:line-through}
.bnk{display:flex;gap:11px;align-items:center;border:1.5px dashed var(--c,#22d3ee);border-radius:16px;padding:12px;margin:4px 0 11px;background:var(--glass,rgba(255,255,255,.055));width:100%;text-align:right;font-family:inherit;cursor:pointer}
.bnk .bi{width:38px;height:38px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;font-size:17px;background:color-mix(in srgb,var(--c,#22d3ee) 22%,transparent);color:color-mix(in srgb,var(--c,#22d3ee) 55%,#fff)}
.bnk b{font-size:13px}.bnk .bm{font-size:11px;color:var(--mut,#8ea3c7);margin-top:3px}
.dv2{display:flex;align-items:center;gap:8px;margin:14px 2px 10px;font-size:11.5px;color:var(--mut,#8ea3c7)}.dv2:before,.dv2:after{content:"";height:1px;background:var(--line,#e7eaf0);flex:1}`;
document.head.appendChild(st2)}

function u3css(){if(document.getElementById('u3css'))return;var d=document.createElement('style');d.id='u3css';
d.textContent=`
.u3hdr{background:var(--c);color:#fff;border-radius:0 0 22px 22px;padding:12px 16px 10px;margin:-2px -14px 14px;box-shadow:0 6px 18px rgba(16,24,40,.12)}
.u3bc{font-size:12px;opacity:.85}
.u3nm{font-size:30px;font-weight:800;margin:8px 0 4px;letter-spacing:-.5px}
.u3sub{font-size:12.5px;opacity:.9}
.u3stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0 2px}
.u3st{background:rgba(255,255,255,.18);color:#fff;border-radius:14px;padding:9px 4px;text-align:center;border:1px solid rgba(255,255,255,.22)}
.u3st b{display:block;font-size:17px;font-weight:800;line-height:1.2}
.u3st span{font-size:10.5px;opacity:.9}
.u3sec{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px;font-weight:800;font-size:16px}
.u3sec i{font-style:normal;font-size:11.5px;color:var(--mut,#94a3b8);font-weight:600}
.u3c{display:flex;gap:10px;width:100%;text-align:right;background:#fff;border:1px solid var(--line,rgba(15,23,42,.08));border-radius:16px;padding:10px;margin:0 0 10px;font-family:inherit;cursor:pointer;align-items:stretch}
.u3num{flex:0 0 52px;border-radius:12px;background:color-mix(in srgb,var(--c) 12%,#fff);color:var(--c);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800}
.u3body{flex:1;min-width:0}
.u3t{font-weight:800;font-size:15.5px;margin-bottom:6px;color:#0f172a}
.u3chips{display:flex;gap:6px;margin-bottom:8px}
.u3chips span{border:1px solid var(--line,rgba(15,23,42,.12));border-radius:9px;padding:1px 7px;font-size:11px;color:#475569}
.u3pr{display:flex;align-items:center;gap:6px;margin:5px 0}
.u3pl{flex:0 0 62px;font-size:11.5px;color:#475569}
.u3pb{flex:1;height:7px;border-radius:99px;background:color-mix(in srgb,var(--c) 12%,#eef2f7);overflow:hidden}
.u3pb>span{display:block;height:100%;border-radius:99px;background:var(--c)}
.u3pb>span.q{background:color-mix(in srgb,var(--c) 45%,#fff)}
.u3pb>span.d{background:color-mix(in srgb,var(--c) 30%,#cbd5e1)}
.u3pp{flex:0 0 34px;text-align:left;font-size:11px;color:#64748b;font-variant-numeric:tabular-nums}
.u3note{margin:6px 0 18px;padding:10px 12px;border:1px solid var(--line,rgba(15,23,42,.10));border-radius:12px;font-size:11.5px;line-height:1.7;color:#64748b}
`;document.head.appendChild(d)}

function u3crumb(){try{document.querySelectorAll('.crumb,#crumb,.bc,#bc').forEach(function(e){e.style.display='none'})}catch(e){}}
function u3card(u,i,c){const t=u2stats(u),d=t.done,num=String(i+1).padStart(2,'0');
const nm=String(u.t||'').replace(/^الباب\s+[^:]+:\s*/,'');
return `<button class="u3c" style="--c:${c}" onclick="st.u=${i};st.sec=null;st.i=0;st.l=0;R()"><div class="u3num">${num}</div><div class="u3body"><div class="u3t">${esc(nm)}</div><div class="u3chips"><span>${t.n} دروس</span><span>${t.f} ملف</span></div><div class="u3pr"><span class="u3pl">شرح</span><span class="u3pb"><span style="width:${t.sh}%"></span></span><span class="u3pp">${t.sh}%</span></div><div class="u3pr"><span class="u3pl">أسئلة</span><span class="u3pb"><span class="q" style="width:${t.qa}%"></span></span><span class="u3pp">${t.qa}%</span></div><div class="u3pr"><span class="u3pl">اكتمال الباب</span><span class="u3pb"><span class="d" style="width:${d}%"></span></span><span class="u3pp">${d}%</span></div></div></button>`}


function u4css(){if(document.getElementById('u4css'))return;var d=document.createElement('style');d.id='u4css';
d.textContent=`
.u3stats3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.u3chips span.miss{border-color:#ef4444;color:#ef4444;background:#fef2f2}
.u4bank{display:flex;gap:10px;width:100%;text-align:right;background:#fff;border:1.5px dashed color-mix(in srgb,var(--c) 55%,#fff);border-radius:16px;padding:10px;margin:0 0 10px;font-family:inherit;cursor:pointer;align-items:center}
.u4full{display:flex;gap:10px;width:100%;text-align:right;background:#fff;border:1px solid var(--line,rgba(15,23,42,.08));border-radius:16px;padding:10px;margin:0 0 10px;font-family:inherit;cursor:pointer;align-items:center}
.u3c .lv,.u4bank .lv,.u4full .lv{flex:0 0 14px;color:#94a3b8;font-size:16px;align-self:center}
`;document.head.appendChild(d)}

function u4chips(L){const have=((L.pdfs)||[]).map(x=>x.k);if(__bk(L)>0&&have.indexOf('أسئلة')<0)have.push('أسئلة');
return U2K.map(k=>have.indexOf(k)>=0?`<span>${k}</span>`:`<span class="miss">${k} ناقص</span>`).join('')}

function u4row(u,i,j,c,label){const L=u.lessons[j];
const nm=String(L.t||'').replace(/^الدرس\s+[^:]+:\s*/,'');
return `<button class="u3c" style="--c:${c}" onclick="st.sec='u';st.i=${i};st.l=${j};R()"><div class="u3num">${label}</div><div class="u3body"><div class="u3t">${esc(nm)}</div><div class="u3chips">${u4chips(L)}</div></div><span class="lv">‹</span></button>`}

function subj(){const s=ALL.find(x=>x.id==st.s);if(!s){st={subjects:1};return subjects()}if(window.EXI&&st.pane==='ideas')return EXI.ideas(s,st.ch||1);if(window.EXI&&(st.pane==='exam'||!st.sect)){if(st.exl)return EXI.open(st.s,st.exl,st.ch,st.exk);if(st.pane==='exam')return st.ch?EXI.chapter(s,st.ch):EXI.index(s);if(st.pane!=='study'&&st.u==null)return EXI.pick(s)}u2css();
const c=SC[s.id]||'#22d3ee',L0=window['SUBJ_'+String(s.id).toUpperCase()],UN=(L0&&L0.units&&L0.units.length===(s.units||[]).length)?L0.units:s.units,us=UN.map((u,i)=>[u,i]).filter(x=>x[0]&&x[0].lessons);
if(st.u===undefined||st.u===null){const tl=us.reduce((a,x)=>a+u2stats(x[0]).n,0),tf=us.reduce((a,x)=>a+u2stats(x[0]).f,0);
const dn=us.length?Math.round(us.reduce((a,x)=>a+u2stats(x[0]).done,0)/us.length):0;
u3css();u3crumb();$('#main').innerHTML=`<div class="u3hdr" style="--c:${c}"><div class="u3bc">الرئيسية ›</div><div class="u3nm">${esc(s.name)}</div><div class="u3sub">الصف الثالث الثانوي · 2027</div><div class="u3stats"><div class="u3st"><b>${us.length}</b><span>أبواب</span></div><div class="u3st"><b>${tl}</b><span>درس</span></div><div class="u3st"><b>${tf}</b><span>ملف</span></div><div class="u3st"><b>${dn}%</b><span>مكتمل</span></div></div></div><div class="u3sec"><span>${s.unitWord=='فصل'?'الفصول':'الأبواب'}</span><i>${us.length} ${s.unitWord=='فصل'?'فصول':'أبواب'}</i></div>`+us.map(x=>u3card(x[0],x[1],c)).join('')+'<div class="u3note">الشريط الذهبي الفاتح = الشرح المتاح، والذهبي الغامق = الأسئلة، والبرونزي = اكتمال الباب. الملفات الناقصة مبينة بكلمة «ناقص».</div>';return}
const u=UN[st.u],AU=s.units[st.u];if(!u||!AU){st.u=null;return subj()}const t=u2stats(AU),uA=AU.lessons||[],uB=u.lessons||[];
const bank=uB.map((l,j)=>[l,j]).filter(x=>u2bank(x[0].t));
const full=uA.map((l,j)=>[l,j]).filter(x=>u2full(x[0].t));
const rows=uA.map((l,j)=>[l,j]).filter(x=>!u2bank(x[0].t)&&!u2full(x[0].t));
u4css();u3crumb();
let h=`<div class="u3hdr" style="--c:${c}"><div class="u3bc"><a href="#" onclick="st.u=null;st.sec=null;R();return false" style="color:#fff;text-decoration:none">${esc(s.name)} ›</a></div><div class="u3sub" style="margin-bottom:2px">الباب ${String(st.u+1).padStart(2,'0')} من ${String(us.length).padStart(2,'0')}</div><div class="u3nm">${esc(String(u.t||'').replace(/^الباب\s+[^:]+:\s*/,''))}</div><div class="u3sub">${t.n} دروس · ${t.f} ملف درس${bank.length?' + بنك أسئلة الباب':''}</div>@@STATS@@</div>`;
const nb=bank.reduce((a,x)=>a+(((u.lessons[x[1]]||{}).pdfs||[]).length),0);
h=h.replace('@@STATS@@','<div class="u3stats" style="display:flex"><div class="u3st" style="flex:1"><b>'+t.n+'</b><span>دروس</span></div>'+(nb?'<div class="u3st" style="flex:1"><b>'+nb+'</b><span>ملفات البنك</span></div>':'')+'<div class="u3st" style="flex:1"><b>'+t.done+'%</b><span>مكتمل</span></div></div>');
h+=`<div class="u3sec"><span>دروس الباب</span><i>شرح · ملخص · مراجعة · أسئلة · إجابات</i></div>`;
h+=rows.map(x=>u4row(u,st.u,x[1],c,String(st.u+1)+'-'+(x[1]+1))).join('');
if(bank.length||full.length){h+='<div class="u3sec" style="margin-top:14px"><span>على مستوى الباب</span><i></i></div>';
h+=bank.map(x=>{const F=(uB[x[1]].pdfs)||[];return F.map(pp=>`<button class="u4bank" style="--c:${c}" onclick="NBPDF.open('${pp.p}','${esc(pp.t).replace(/'/g,'')}')"><div class="u3num">▦</div><div class="u3body"><div class="u3t">${esc(uB[x[1]].t)}</div><div class="u3chips"><span>${esc(pp.k)}</span><span>${pp.mb?pp.mb+' م.ب':''}</span></div></div><span class="lv">‹</span></button>`).join('')}).join('');
h+=full.map(x=>`<button class="u4full" style="--c:${c}" onclick="st.sec='u';st.i=${st.u};st.l=${x[1]};R()"><div class="u3num">★</div><div class="u3body"><div class="u3t">ملفات الباب كاملًا</div><div class="u3chips">${u4chips(uA[x[1]])}</div></div><span class="lv">‹</span></button>`).join('')}
$('#main').innerHTML=h}
// ---------- lesson page ----------
const LTXT=[];
function boxKind(p){const t=NBx.strip(p).slice(0,34);if(/^(القانون|القوانين|جدول القوانين|قانون|المعادلة|الاشتقاق)/.test(t))return['law','قانون / معادلة'];if(/^(التعريف|تعريف|ما هو|المقصود)/.test(t))return['def','تعريف'];if(/^(تنبيه|ملاحظة|ملحوظة|استثناء|مهم|N\.?\s?B|تذكر)/i.test(t))return['note','ملاحظة مهمة'];if(/^(مثال|الحل)/.test(t))return['ex','مثال'];if(/^(تدريب|تمرين)/.test(t))return['dr','تدريب'];return null}
const FM=/([A-Za-z0-9\u0370-\u03FF][A-Za-z0-9 ×÷=+\-−\/^()·.²³⁻⁺₀-₉⁰-⁹Ωμ°%√→⇌,\u0370-\u03FF]*[A-Za-z0-9²³)°%₀-₉\u0370-\u03FF])/g;
function fmt(h){if(st.s=='en')return h;return String(h).split(/(<[^>]+>)/).map((x,i)=>{if(i%2||!/[A-Za-z]/.test(x))return x;const ent=[];x=x.replace(/&\w+;|&#\d+;/g,m=>{ent.push(m);return '\u0001'+(ent.length-1)+'\u0002'});x=x.replace(FM,m=>{let t='';while(m.endsWith(')')&&(m.match(/\(/g)||[]).length<(m.match(/\)/g)||[]).length){m=m.slice(0,-1);t+=')'}return '<bdi dir="ltr">'+m+'</bdi>'+t});return x.replace(/\u0001(\d+)\u0002/g,(_,n)=>ent[n])}).join('')}
function para(p){const raw0=String(p);const raw=/^\s*<table/.test(raw0)?raw0:fmt(raw0);if(/^\s*<table/.test(raw))return `<div class="tblw" tabindex="0" role="region" aria-label="جدول">${raw}</div>`;const k=boxKind(raw0);if(!k)return `<p>${raw}</p>`;const n=LTXT.push(NBx.strip(raw0))-1;return `<div class="box ${k[0]}"><div class="bh"><span>${k[1]}</span><button class="cp" onclick="NB.copy(LTXT[${n}])" aria-label="نسخ النص">نسخ</button></div><div class="bt">${raw}</div></div>`}
function lessonOld(){try{if(window.__SYNCALL)window.__SYNCALL()}catch(e){}const s=ALL.find(x=>x.id==st.s),L=s&&getL(s,st.sec,st.i,st.l);if(!L){st={s:st.s};return R()}window.NB_CURRENT_LESSON={s:s.id,sec:st.sec,i:st.i,l:st.l,subject:s.name,lesson:L,unit:st.sec=='f'?'تأسيس':(s.units[st.i]||{}).t||''};const k=key(s.id,st.sec,st.i,st.l);S.last={s:s.id,sec:st.sec,i:st.i,l:st.l};S.recent=[{s:s.id,sec:st.sec,i:st.i,l:st.l,t:Date.now()}].concat((S.recent||[]).filter(r=>key(r.s,r.sec,r.i,r.l)!=k)).slice(0,6);save();LTXT.length=0;
const sq=seq(s),pos=sq.findIndex(x=>x[0]==st.sec&&x[1]==st.i&&x[2]==(st.sec=='f'?0:st.l)),pv=sq[pos-1],nx=sq[pos+1];
const go=x=>`st.sec='${x[0]}';st.i=${x[1]};st.l=${x[2]};R()`;const hasQ=L.q&&L.q.length;
const hasX=L.ext&&L.ext.length,hasB=L.qb&&L.qb.length,CK=chkOf(L,s);const toc=[['sec-exp','الشرح'],['sec-sum','الملخص']].concat(hasX?[['sec-ext','ما بعد الكتاب']]:[]).concat(L.viz?[['sec-viz','المحاكاة']]:[]).concat(hasQ?[['sec-dr','التدريب']]:[]).concat(hasB?[['sec-qb','بنك الأسئلة']]:[]).concat([['sec-chk','قائمة الاكتمال']]);
let h=`<div class="lesson s-${s.id}"><span class="tag">${st.sec=='f'?'تأسيس':esc(s.units[st.i].t)}</span>${S.done[k]?'<span class="tag e">مكتمل</span>':''}${L.full?'<span class="tag">شرح موسّع بترتيب الكتاب</span>':''}<span class="tag g" dir="ltr">${pos+1} / ${sq.length}</span><h2 class="en" style="text-align:right">${L.t}</h2>${sbar(Math.round(100*(pos+1)/sq.length))}
<div class="ltools"><nav class="chips" aria-label="محتويات الدرس">${toc.map(t=>`<button class="chip" onclick="jumpTo('${t[0]}')">${t[1]}</button>`).join('')}</nav><div class="row" style="flex-wrap:nowrap"><button class="btn sm" onclick="fsz(-10)" aria-label="تصغير الخط">A−</button><button class="btn sm" onclick="fsz(10)" aria-label="تكبير الخط">A+</button></div></div>
<div id="sec-exp">${window.NBS?NBS.explain(L,s.id,key(s.id,st.sec,st.i,st.l),para):`<div class="card" style="margin-top:14px">${L.long.map(para).join('')}</div>`}</div>
<div class="sum" id="sec-sum"><b>${icm('check','vertical-align:-5px;color:var(--em)')} الملخص</b>${window.NBS?NBS.summary(L,s.id):`<ul>${L.sum.map(x=>`<li>${x}</li>`).join('')}</ul>`}</div>`;
h+=window.NBX?NBX.lessonExtra(L,s.id):'';if(L.viz)h+='<div id="sec-viz" class="simwrap"><h3 class="sec">محاكاة تفاعلية (حسابات حقيقية)</h3><div id="viz"></div></div>';
if(hasX)h+=`<div class="card" id="sec-ext" style="margin-top:14px"><h3 class="sec" style="margin-top:0">ما بعد الكتاب: حيل وأخطاء شائعة وأفكار امتحان</h3><div class="warn" style="margin-bottom:10px">إن اختلف أي شيء هنا مع المنهج فالكتاب هو المعتمد.</div>${window.NBS?NBS.ext(L,para):(L.fig||[]).map(f=>`<div class="figw">${f.svg}<small>${f.cap}</small></div>`).join('')+L.ext.map(para).join('')}</div>`;
if(hasQ)h+=`<div class="card" id="sec-dr" style="margin-top:14px"><b>${icm('pen','vertical-align:-5px;color:var(--cy)')} تدريب سريع (من إعداد التطبيق، ليس من أسئلة الوزارة)</b>${L.q.map((q,i)=>`<div class="practice-q" data-kind="q" data-index="${i}" style="margin:14px 0"><b class="en" style="display:block;text-align:right">${i+1}. ${q.q}</b>${q.o.map((o,j)=>`<button class="opt en" style="text-align:left" onclick="ans(this,${j},${q.a},${i})">${o}</button>`).join('')}<div class="why" hidden style="margin-top:8px"><b>التفسير:</b> ${q.why||`الإجابة الصحيحة: ${q.o[q.a]}`}</div></div>`).join('')}</div>`;
if(hasB)h+=`<div class="card" id="sec-qb" style="margin-top:14px"><b>${icm('pen','vertical-align:-5px;color:var(--cy)')} ${s.id=='ph'||s.id=='ch'?'بنك الأسئلة (مصدر كل سؤال مكتوب فوقه)':'بنك الأسئلة (مصدر كل سؤال مكتوب فوقه، وغير الموثق يُكتب بدون مصدر موثق)'}</b><div class="chips" style="margin:8px 0"><button class="chip on" data-f="0" onclick="qbl(0)">الكل</button>${['سهل','متوسط','صعب','تحدٍّ'].map((n,i)=>`<button class="chip" data-f="${i+1}" onclick="qbl(${i+1})">${n}</button>`).join('')}</div>${window.NBSR?NBSR.chips(L.qb):''}${L.qb.map((q,i)=>`<div class="qi practice-q" data-kind="qb" data-index="${i}" data-lv="${q.lv}" data-sk="${q.sr?q.sr.k:''}" style="margin:14px 0"><span class="tag g">${['','سهل','متوسط','صعب','تحدٍّ'][q.lv]||'غير مصنف'}</span>${window.NBSR?NBSR.badge(q.sr):''}<b style="display:block">${i+1}. ${q.q}</b>${q.img?`<img src="${q.img}" alt="شكل السؤال" style="max-width:100%;border-radius:8px;margin:6px 0;background:#fff">`:''}${q.o.map((o,j)=>`<button class="opt" onclick="qans(this,${j},${q.a},${i})">${o}</button>`).join('')}<div class="why" hidden style="margin-top:6px"><b>الشرح:</b> ${q.why||`الإجابة الصحيحة: ${q.o[q.a]}`}${q.ox?`<ul style="margin:6px 0 0;padding-inline-start:20px">${q.ox.map((x,k)=>`<li>${["أ","ب","ج","د"][k]}: ${x}</li>`).join("")}</ul>`:""}</div></div>`).join('')}</div>`;
const _ytHTML=hasVid(L,s)?(NBYT.lesson(L,s.id)||''):'';
if(_ytHTML)h+=`<div class="card" id="sec-vid"><b>شرح يوتيوب</b><div>${_ytHTML}</div></div>`;
h+=`<div class="card" id="sec-chk"><b>قائمة الاكتمال: ${CK.p}%</b>${sbar(CK.p)}<ul style="margin:8px 0 0;padding-inline-start:20px">${CK.it.map(x=>`<li>${x[1]?'✔':'✘'} ${x[0]}</li>`).join('')}</ul><p class="src" style="margin:6px 0 0">النسبة محسوبة من هذه القائمة فقط. لا يُعدّ الدرس مكتملًا قبل مراجعة كل بنودها.</p></div>`;
h+=`<div class="row" style="margin-bottom:12px"><button class="btn ${S.done[k]?'':'pri'}" style="flex:1;justify-content:center" onclick="toggleDone('${k}')">${ic('check')} ${S.done[k]?'تم (إلغاء)':'علّم كمنتهي'}</button></div><div class="nav2"><button class="btn" ${pv?`onclick="${go(pv)}"`:'disabled'}>${ic('right')} السابق</button><button class="btn" onclick="st.sec=null;R()">القائمة</button><button class="btn pri" ${nx?`onclick="${go(nx)}"`:'disabled'}>التالي ${ic('left')}</button></div></div>`;
$('#main').innerHTML=h;if(L.viz){try{if(window.VIZ&&window.VIZ[L.viz])window.VIZ[L.viz]($('#viz'));else $('#viz').innerHTML='<div class="warn">المحاكاة غير متاحة.</div>'}catch(e){$('#viz').innerHTML='<div class="warn">تعذر تشغيل المحاكاة.</div>'}}}



function u5head(secs){
 try{
  const s=ALL.find(x=>x.id==st.s); if(!s) return;
  const u=(s.units||[])[st.i]; if(!u) return;
  const L=(u.lessons||[])[st.l]; if(!L) return;
  const c=SC[s.id]||'#22d3ee';
  const main=$('#main'); if(!main||main.querySelector('.u3hdr')) return;
  u3crumb();
  const ls=(u.lessons||[]);
  const isBundle=isExtraRow;
  const realN=realIdx(u).length||ls.length;
  const NN=String(st.l+1).padStart(2,'0'), TT=String(realN).padStart(2,'0');
  const line=String(secs||'');
  const title=String(L.t||'').replace(/^الدرس\s+[^:]+:\s*/,'');
  const html='<div class="u3hdr" style="--c:'+c+'"><div class="u3bc">'+esc(s.name)+' · '+esc(String(u.t||'').replace(/^الباب\s+[^:]+:\s*/,''))+'</div>'
   +'<div class="u3sub" style="margin-bottom:2px">'+(isBundle(L)?(/^بنك أسئلة/.test(String(L.t||''))?'بنك أسئلة الباب':'ملفات الباب كاملًا'):'الدرس '+NN+' من '+TT)+'</div>'
   +'<div class="u3nm" style="font-size:25px">'+esc(title)+'</div>'
   +'<div class="u3sub">'+line+'</div></div>';
  main.insertAdjacentHTML('afterbegin', html);
  const les=main.querySelector('.lesson');
  if(les){['span.tag','h2.en','div.bar','div.ltools'].forEach(function(q){les.querySelectorAll(':scope > '+q).forEach(function(e){e.style.display='none'})})}
  const bar=main.querySelector('.u2tabs'); if(bar) bar.style.setProperty('--c',c);
 }catch(e){console.error('u5head',e)}
}
// ---------- v2 lesson page ----------
const U5K=[['شرح','شرح'],['ملخص','ملخص'],['مراجعة','مراجعة'],['أسئلة الدرس','أسئلة']];
function u5files(L){return ((L&&L.pdfs)||[]).filter(function(f){return f&&f.p})}
function u5tname(k){return k=='شرح'?'شرح الدرس':k=='ملخص'?'ملخص الدرس':k=='مراجعة'?'مراجعة الدرس':k=='أسئلة'?'أسئلة الدرس':'إجابات الدرس'}
function u5txt(el){return ((el&&el.textContent)||'').replace(/\s+/g,' ').trim()}
function u5css(){
 if(!document.getElementById('u5pad')){var _p=document.createElement('style');_p.id='u5pad';_p.textContent='.app{padding-bottom:calc(132px + env(safe-area-inset-bottom))!important}html{scroll-padding-bottom:calc(132px + env(safe-area-inset-bottom))}';document.head.appendChild(_p)}
 if(document.getElementById('u5css'))return;
 const st=document.createElement('style');st.id='u5css';
 st.textContent='.u5wrap{margin:0 0 14px}'
 +'.u2tabs{display:flex;gap:6px;background:var(--glass,rgba(255,255,255,.055));border:1px solid var(--line,rgba(255,255,255,.10));border-radius:14px;padding:5px;margin:12px 0}'
 +'.u2tab{flex:1;text-align:center;font-size:12px;font-weight:700;color:var(--mut,#8ea3c7);padding:9px 2px;border-radius:10px;background:transparent;border:0;font-family:inherit;cursor:pointer;white-space:nowrap}'
 +'.u2tab.on{background:var(--c,var(--cy,#22d3ee));color:#fff}'
 +'.u5panel{display:none}.u5panel.on{display:block}'
 +'.u5cards{display:flex;flex-direction:column;gap:10px;margin:0 0 10px}'
 +'.u5card{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid rgba(15,23,42,.09);border-radius:16px;padding:10px 12px}'
 +'.u5ic{flex:0 0 42px;height:42px;border-radius:12px;background:#eef4fb;display:flex;align-items:center;justify-content:center;color:#334155}'
 +'.u5b{flex:1;min-width:0;text-align:right}.u5t{font-weight:800;font-size:15px;color:#0f172a}.u5d{font-size:12px;color:#64748b;margin-top:2px}'
 +'.u5open{border:1.5px solid var(--c,#22d3ee);color:var(--c,#22d3ee);background:#fff;border-radius:12px;padding:7px 16px;font-family:inherit;font-weight:800;font-size:13px;cursor:pointer}'
 +'.u5open.on{background:var(--c,#22d3ee);color:#fff}'
 +'.u5none{margin:8px 0 0;font-size:12.5px;color:#94a3b8}'
 +'.u5miss{display:inline-block;margin:0 0 6px;padding:2px 8px;border-radius:8px;background:rgba(251,113,133,.18);color:#fb7185;font-size:11px;font-weight:700}';
 document.head.appendChild(st);
}
function lesson(){
 lessonOld();
 try{
  const main=$('#main'); if(!main) return;
  const s=ALL.find(function(x){return x.id==st.s}); if(!s) return;
  const L=(s.units[st.i]||{}).lessons[st.l]; if(!L) return;
  const c=SC[s.id]||'#22d3ee';
  u5css();
  const files=u5files(L),byK={};
  files.forEach(function(f){byK[f.k]=(byK[f.k]||[]).concat([f])});
  const labs=['شرح','ملخص','مراجعة','أسئلة','إجابات'].filter(function(k){return byK[k]});
  u5head(files.length+' ملفات'+(labs.length?' · '+labs.join(' و'):''));
  const expEl=document.getElementById('sec-exp'),sumEl=document.getElementById('sec-sum'),filEl=document.getElementById('sec-files');
  if(expEl){expEl.querySelectorAll('.nbs-hero').forEach(function(e){e.remove()})}
  if(filEl){const hb=filEl.querySelector('b');if(hb&&!/بقية ملفات الدرس/.test(hb.textContent))hb.textContent='بقية ملفات الدرس'}
  const DOC='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
  const card=function(f){const t=String(f.t||'').replace(/'/g,'');
   return '<div class="u5card" style="--c:'+c+'"><div class="u5ic">'+DOC+'</div><div class="u5b"><div class="u5t">'+esc(u5tname(f.k))+'</div><div class="u5d">'+(f.pg?f.pg+' صفحات · ':'')+'تُفتح داخل التطبيق</div></div><button class="u5open" onclick="NBPDF.open(\''+String(f.p).replace(/'/g,'')+'\',\''+t+'\')">افتح</button></div>'};
  const kinds=U5K.filter(function(x){return x[0]!='أسئلة الدرس'||byK['أسئلة']||byK['إجابات']||u5txt(filEl).length>40});
  const wrap=document.createElement('div');wrap.className='u5wrap';
  const bar=document.createElement('div');bar.className='u2tabs';
  bar.innerHTML=kinds.map(function(x,k){return '<button class="u2tab'+(k==0?' on':'')+'" data-k="'+k+'">'+x[0]+'</button>'}).join('');
  const panels=document.createElement('div');panels.className='u5panels';
  kinds.forEach(function(x,k){
   const pn=document.createElement('div');pn.className='u5panel'+(k==0?' on':'');
   let moved=0;
   if(x[0]=='شرح'&&expEl){Array.prototype.slice.call(expEl.childNodes).forEach(function(n){pn.appendChild(n);moved++});expEl.style.display='none';
    Array.prototype.slice.call(pn.querySelectorAll('*')).forEach(function(n){var tx=(n.textContent||'').replace(/\s+/g,' ').trim();if(/^ملفات PDF لهذا الدرس/.test(tx)&&tx.length<400)n.remove()})}
   if(x[0]=='ملخص'&&sumEl){
    Array.prototype.slice.call(sumEl.childNodes).forEach(function(n){
     if(n.nodeType===1&&/^B$/.test(n.tagName)&&!n.querySelector('svg')){n.style.display='none';return}
     pn.appendChild(n);moved++});
    sumEl.style.display='none';
    if(u5txt(pn).length<20){pn.innerHTML='';moved=0}
   }
   const fl=(x[0]=='أسئلة الدرس'?((byK['أسئلة']||[]).concat(byK['إجابات']||[])):(byK[x[1]]||[]));
   if(fl.length){const cd=document.createElement('div');cd.className='u5cards';cd.innerHTML=fl.map(card).join('');pn.appendChild(cd);moved++}
   if(!moved){const bd=document.createElement('span');bd.className='u5miss';bd.textContent='ناقص';const pp=document.createElement('p');pp.className='u5none';pp.textContent='لسه مفيش '+x[0].replace('أسئلة الدرس','أسئلة')+' للدرس ده. هيتضاف قريب.';pn.appendChild(bd);pn.appendChild(pp)}
   panels.appendChild(pn);
  });
  wrap.appendChild(bar);wrap.appendChild(panels);
  if(expEl)expEl.insertAdjacentElement('beforebegin',wrap); else main.appendChild(wrap);
  bar.querySelectorAll('.u2tab').forEach(function(b){b.onclick=function(){
   bar.querySelectorAll('.u2tab').forEach(function(o){o.classList.remove('on')});b.classList.add('on');
   panels.querySelectorAll('.u5panel').forEach(function(o,q){o.classList.toggle('on',q==+b.dataset.k)});
   const op=panels.querySelectorAll('.u5panel.on .u5open');if(op.length)op[0].classList.add('on');
  }});
  const op=panels.querySelectorAll('.u5panel.on .u5open');if(op.length)op[0].classList.add('on');
  const GK={'شرح':['شرح'],'ملخص':['ملخص'],'مراجعة':['مراجعة'],'أسئلة الدرس':['أسئلة','إجابات']};
  const applyRest=function(nm){
   if(!filEl)return;
   const hide=GK[nm]||[];let vis=0;
   filEl.querySelectorAll('.nbx-fr').forEach(function(r){const k=r.getAttribute('data-k')||'';const off=hide.indexOf(k)>=0;r.style.display=off?'none':'';if(!off)vis++});
   let note=filEl.querySelector('.u5nore');
   if(!vis){if(!note){note=document.createElement('p');note.className='u5none u5nore';note.textContent='مفيش ملفات تانية للدرس ده.';filEl.appendChild(note)}}
   else if(note)note.remove();
  };
  applyRest(kinds[0][0]);
  bar.querySelectorAll('.u2tab').forEach(function(b){b.addEventListener('click',function(){applyRest(kinds[+b.dataset.k][0])})});
 }catch(e){console.error('u5lesson',e)}
}
function ytArr(L,s){try{var a=(L.yt&&L.yt.length)?L.yt:(((window.YT_LESSON||{})[s.id]||{})[L.t]||[]);if((!a||!a.length)&&window.YT_FILL)a=((window.YT_FILL[s.id]||{})[L.t])||[];return a||[]}catch(e){return []}}
function hasVid(L,s){return !!(window.NBYT&&ytArr(L,s).length)}
function chkOf(L,s){if(s&&(s.id=='ph'||s.id=='ch')){const K=new Set((L.pdfs||[]).map(p=>p.k));const it=[['ملف شرح PDF',K.has('شرح')],['ملف ملخص PDF',K.has('ملخص')],['ملف أسئلة PDF',K.has('أسئلة')],['ملف إجابات PDF',K.has('إجابات')],['ملف مراجعة PDF',K.has('مراجعة')]];const d=it.filter(x=>x[1]).length;return{it,d,p:Math.round(100*d/it.length)}}const lv=new Set((L.qb||[]).map(q=>q.lv));const it=[['شرح بترتيب المنهج',!!L.full],['ملخص',!!(L.sum&&L.sum.length)],['قسم ما بعد الكتاب (حيل وأخطاء وأفكار امتحان)',!!(L.ext&&L.ext.length)],['تدريب سريع',!!(L.q&&L.q.length)],['بنك أسئلة بالمستويات الأربعة مع شرح الخطأ',lv.size>=4],['فيديو الشرح',!!L.vid&&hasVid(L,s)]];const d=it.filter(x=>x[1]).length;return{it,d,p:Math.round(100*d/it.length)}}
let QBL=0;function qbl(n,b){QBL=n;window.QBL=n;const g=window.NBSR?NBSR.group(window.QBS):null;[...document.querySelectorAll('#sec-qb .qi')].forEach(e=>{e.style.display=((!n||e.dataset.lv==n)&&(!g||g.includes(e.dataset.sk)))?'':'none'});[...document.querySelectorAll('#sec-qb .chip[data-f]')].forEach(e=>e.classList.toggle('on',e.dataset.f==n))}
function qans(b,j,a,i){const p=b.closest('.practice-q')||b.parentElement;if(p.dataset.answered==='1')return;p.dataset.answered='1';[...p.querySelectorAll('.opt')].forEach((x,n)=>{x.classList.remove('ok','bad');x.disabled=true;if(n==a)x.classList.add('ok');else if(x==b)x.classList.add('bad')});const w=p.querySelector('.why');if(w)w.hidden=false;trackPractice('qb',i,j)}
function toggleDone(k){S.done[k]=!S.done[k];if(S.done[k])S.dts[k]=Date.now();else delete S.dts[k];save();R()}
function jumpTo(id){const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:NBx.settings().motion?'auto':'smooth',block:'start'})}
function fsz(d){const s=NBx.settings();s.fs=Math.max(80,Math.min(160,(s.fs||100)+d));NBx.saveSettings(s);NBx.applySettings();NBx.toast('حجم الخط '+s.fs+'%')}
function ans(b,j,a,i){const p=b.closest('.practice-q')||b.parentElement;if(p.dataset.answered==='1')return;p.dataset.answered='1';[...p.querySelectorAll('.opt')].forEach((x,n)=>{x.classList.remove('ok','bad');x.disabled=true;if(n==a)x.classList.add('ok');else if(x==b)x.classList.add('bad')});const w=p.querySelector('.why');if(w)w.hidden=false;trackPractice('q',i,j)}
function trackPractice(kind,index,chosen){const c=window.NB_CURRENT_LESSON;if(!c||!c.lesson)return;const q=(c.lesson[kind]||[])[index];if(!q)return;const t=NBx.tools();t.practice=t.practice||{seen:0,correct:0,wrong:0};t.practice.seen=(t.practice.seen||0)+1;const ok=chosen===q.a;if(ok)t.practice.correct=(t.practice.correct||0)+1;else{t.practice.wrong=(t.practice.wrong||0)+1;const where=c.unit||'تأسيس',id=q._id?q._id:kind==='q'?c.s+'|'+where+'|'+index+'|'+String(q.q||'').slice(0,20):c.s+'|'+where+'|qb|'+index+'|'+String(q.q||'').slice(0,20);const bankQ={id,q:q.q,o:q.o,a:q.a,subj:c.subject,sid:c.s,sec:c.sec,ui:c.i,li:c.l,lt:c.lesson.t,where,src:'سؤال تدريبي من إعداد التطبيق — '+c.lesson.t,why:q.why||''};t.mistakes[id]={q:bankQ,box:0,due:Date.now()+864e5}}NBx.saveTools(t);const tag=document.createElement('span');tag.className='tag '+(ok?'e':'bad');tag.textContent=ok?'إجابة صحيحة':'إجابة غير صحيحة — أُضيفت إلى دفتر الأخطاء';const p=document.querySelector(`.practice-q[data-kind="${kind}"][data-index="${index}"]`);if(p)p.appendChild(tag)}
// ---------- files ----------
function files(){const F=window.FILES_DATA||[];$('#main').innerHTML=`<div class="card"><h3 style="margin:0">${icm('file','vertical-align:-5px;color:var(--cy)')} الملفات والمصادر</h3><div class="mut">روابط حقيقية فقط. كل رابط موسوم بنوعه: رسمي (كتاب الوزارة) أو خارجي (موقع إخباري/تعليمي). لم أحمّل محتواها داخل التطبيق.</div></div>`+(F.length?F.map(g=>`<div class="card"><b>${g.group}</b><div class="mut" style="font-size:13px">${g.note||''}</div><div>${g.items.map(i=>`<a class="lrow" href="${ATTR(i[1])}" target="_blank" rel="noopener"><span>${i[0]}</span><span class="tag ${i[2]=='رسمي'?'e':'g'}" style="flex:none">${i[2]||'خارجي'}</span>${ic('left')}</a>`).join('')}</div></div>`).join(''):'<div class="warn">غير متوفر: لا توجد ملفات مضافة بعد.</div>')+'<div id="lib"></div>';if(window.NBLIB)window.NBLIB.render($('#lib'));else $('#lib').innerHTML='<div class="warn">مكتبة PDF غير متاحة في هذا المتصفح.</div>'}
// ---------- settings ----------
function settings(){const s=NBx.settings();let used=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(mh27|nib_)/.test(k))used+=(localStorage.getItem(k)||'').length}}catch(e){}
const P=NBx.prog(),T=tools();
$('#main').innerHTML=`<div class="card"><h3 style="margin-top:0">${icm('gear','vertical-align:-5px;color:var(--cy)')} الإعدادات</h3>
<label class="mut" for="nm">اسم الطالب (يظهر في الرئيسية)</label><div class="row" style="margin:6px 0 14px"><input id="nm" type="text" maxlength="30" value="${ATTR(s.name)}" placeholder="اكتب اسمك"><button class="btn pri" onclick="saveName()">حفظ الاسم</button></div>
<div class="mut">حجم الخط: <b id="fsv">${s.fs}%</b></div><div class="row" style="margin:6px 0 14px"><button class="btn" onclick="fsz(-10);settings()">A−</button><button class="btn" onclick="fsz(10);settings()">A+</button><button class="btn" onclick="setFs(100)">الافتراضي</button></div>
<label class="row" style="margin-bottom:10px"><input type="checkbox" id="rm" ${s.motion?'checked':''} onchange="setMotion(this.checked)"> <span>تقليل الحركة (إيقاف الرسوم المتحركة)</span></label><label class="mut" for="themeMode">المظهر</label><div class="row" style="margin-top:6px"><select id="themeMode" onchange="setTheme(this.value)"><option value="dark" ${s.theme==='dark'?'selected':''}>داكن</option><option value="light" ${s.theme==='light'?'selected':''}>فاتح</option><option value="system" ${s.theme==='system'?'selected':''}>حسب الجهاز</option></select><button class="btn" onclick="window.NBPWA&&window.NBPWA.install?window.NBPWA.install():NBx.toast('التثبيت غير متاح في هذا المتصفح')">تثبيت التطبيق</button></div><div class="mut" style="font-size:13px;margin-top:8px">يمكن تثبيت ASCEND كتطبيق عند فتحه من متصفح يدعم التثبيت وعلى اتصال آمن (HTTPS أو localhost).</div></div>
<div class="card"><b>البيانات المحفوظة على هذا الجهاز</b><div class="mut" style="margin-top:6px">دروس مكتملة: ${Object.keys(P.done).filter(k=>P.done[k]).length} • أخطاء: ${Object.keys(T.mistakes).length} • امتحانات: ${T.results.length} • مهام: ${NBx.sched().items.length} • إجابات تدريب: ${T.practice&&T.practice.seen||0} • الحجم التقريبي: ${(used/1024).toFixed(1)} ك.ب</div><div class="row" style="margin-top:12px"><button class="btn pri" onclick="TOOLS.exp()">${ic('save')} تصدير نسخة احتياطية</button><button class="btn" onclick="st={tool:'backup'};R()">استيراد / تفاصيل النسخ</button><button class="btn danger" onclick="resetAll()">مسح كل البيانات</button></div></div>
<div class="card"><b>عن التطبيق</b><div class="mut">ASCEND 2027 • الإصدار ${NBx.VERSION}<br>المواد: اللغة العربية، اللغة الإنجليزية، الفيزياء، الكيمياء، الأحياء، الجيولوجيا. اكتمال الملفات: ${ALL.map(s=>{const c=covStats(s);return esc(s.name)+' '+c.pct+'%'}).join(' • ')}.<br>معرّف البناء: <b dir="ltr" style="font-family:monospace;letter-spacing:.5px">${(document.querySelector('meta[name="ascend-build"]')||{}).content||'—'}</b><br>يمكن تشغيل الملفات المحفوظة دون اتصال بعد تحميل التطبيق أول مرة وتثبيته من متصفح يدعم PWA. التقدم والإعدادات محفوظة محليًا على هذا الجهاز؛ لا توجد مزامنة سحابية حاليًا.<br>تطوير: محمد حموده</div></div>`}
function saveName(){const s=NBx.settings();s.name=($('#nm').value||'').trim().slice(0,30);NBx.saveSettings(s);NBx.toast(s.name?'تم حفظ الاسم':'تم مسح الاسم')}
function setFs(v){const s=NBx.settings();s.fs=v;NBx.saveSettings(s);NBx.applySettings();settings()}
function setMotion(v){const s=NBx.settings();s.motion=!!v;NBx.saveSettings(s);NBx.applySettings()}
function setTheme(v){const s=NBx.settings();s.theme=['dark','light','system'].includes(v)?v:'dark';NBx.saveSettings(s);NBx.applySettings();NBx.toast('تم تغيير المظهر')}
function resetAll(){NBx.dialog({title:'مسح كل البيانات؟',body:'سيُحذف التقدم والأخطاء والامتحانات والجدول والإعدادات من هذا الجهاز. صدّر نسخة احتياطية أولًا إن أردت الرجوع.',okText:'نعم، امسح كل شيء',danger:true,ok:()=>{['mh27','nib_tools','nib_sched','nib_settings'].forEach(k=>localStorage.removeItem(k));location.reload()}})}
// ---------- router ----------
function sig(){return JSON.stringify(st)}
function R(push){try{annotateFiles()}catch(e){}try{seedPlan()}catch(e){}document.body.classList.remove('home-light');document.body.classList.remove('pl-dark');crumb();const sg=sig();const scr=[st.s,st.sec==null?'':'L',st.tool,st.files,st.subjects,st.videos,st.myfiles,st.backlog,st.fsub].join();
if(push!==false&&sg!==_last&&_last!==''){try{history.pushState({st:JSON.parse(sg)},'')}catch(e){}}_last=sg;
try{if(st.tool){if(!window.TOOLS||!TOOLS[st.tool]){st={};return R()}TOOLS[st.tool]()}else if(st.files)files();else if(st.videos&&window.NBV)NBV.screen();else if(st.myfiles&&window.NBF)NBF.screen();else if(st.backlog&&window.NBL)NBL.screen();else if(st.play&&window.PLAY){PLAY.screen()}else if(st.subjects)subjects();else if(!st.s)home();else if(st.sec)lesson();else subj()}catch(e){$('#main').innerHTML='<div class="warn">حدث خطأ أثناء عرض هذه الشاشة. <button class="btn" onclick="st={};R()">الرئيسية</button></div>';console.error(e)}
try{if(window.PLAY&&!st.play)PLAY.skin()}catch(_){}
if(R._scr!==scr){window.scrollTo(0,0);const m=$('#main');m.setAttribute('tabindex','-1');try{m.focus({preventScroll:true})}catch(e){}}R._scr=scr;
const tt=$('#totop');if(tt)tt.hidden=window.scrollY<400}
window.addEventListener('popstate',e=>{st=(e.state&&e.state.st)||{};R(false)});
window.addEventListener('scroll',()=>{const tt=$('#totop');if(tt)tt.hidden=window.scrollY<400},{passive:true});

// ===== ASCEND ULTIMATE NAVIGATION LAYER — content engine remains untouched =====
function nbxSetScreen(key){
 const map={home:{},subjects:{subjects:1},exam:{tool:'examHome'},mistakes:{tool:'mistakes'},cards:{tool:'cards'},essay:{tool:'essay'},stats:{tool:'stats'},schedule:{tool:'sched'},backlog:{backlog:1},search:{tool:'search'},videos:{videos:1},files:{files:1},library:{myfiles:1},backup:{tool:'backup'},settings:{tool:'settings'}};
 st=map[key]||{};nbxCloseMenu();R();
}
function nbxOpenMenu(){document.body.classList.add('nbx-menu-open');const d=document.getElementById('nbx-drawer');if(d)d.setAttribute('aria-hidden','false');const b=document.querySelector('.nbx-menu-trigger');if(b)b.setAttribute('aria-expanded','true')}
function nbxCloseMenu(){document.body.classList.remove('nbx-menu-open');const d=document.getElementById('nbx-drawer');if(d)d.setAttribute('aria-hidden','true');const b=document.querySelector('.nbx-menu-trigger');if(b)b.setAttribute('aria-expanded','false')}
function nbxToggleMenu(){document.body.classList.contains('nbx-menu-open')?nbxCloseMenu():nbxOpenMenu()}
function nbxEnsureDrawer(){
 if(!document.getElementById('nbx-overlay')){
  const overlay=document.createElement('div');overlay.id='nbx-overlay';overlay.className='nbx-overlay';overlay.setAttribute('aria-hidden','true');overlay.addEventListener('click',nbxCloseMenu);
  const drawer=document.createElement('aside');drawer.id='nbx-drawer';drawer.className='nbx-drawer';drawer.setAttribute('aria-label','القائمة الرئيسية');drawer.setAttribute('aria-hidden','true');drawer.innerHTML=`
   <div class="nbx-drawer-head"><div class="nbx-drawer-logo">A</div><div><div class="nbx-drawer-title">ASCEND <span style="color:#a99aff">2027</span></div><div class="nbx-drawer-sub">YOUR LEARNING SPACE</div></div><button class="nbx-drawer-close" aria-label="إغلاق القائمة" onclick="nbxCloseMenu()">×</button></div>
   <div class="nbx-nav-label">التنقل الرئيسي</div><nav class="nbx-nav">
    <button data-nbx="home" onclick="nbxSetScreen('home')"><span class="nbx-nav-ico">⌂</span>الرئيسية</button>
    <button data-nbx="subjects" onclick="nbxSetScreen('subjects')"><span class="nbx-nav-ico">▦</span>المواد والدروس</button>
    <button data-nbx="exam" onclick="nbxSetScreen('exam')"><span class="nbx-nav-ico">✎</span>الامتحانات والتدريب</button>
    <button data-nbx="mistakes" onclick="nbxSetScreen('mistakes')"><span class="nbx-nav-ico">⚑</span>دفتر الأخطاء</button>
   </nav>
   <div class="nbx-nav-label">التعلم والمراجعة</div><nav class="nbx-nav">
    <button data-nbx="cards" onclick="nbxSetScreen('cards')"><span class="nbx-nav-ico">▤</span>بطاقات المراجعة</button>
    <button data-nbx="essay" onclick="nbxSetScreen('essay')"><span class="nbx-nav-ico">✍</span>الأسئلة المقالية</button>
    <button data-nbx="stats" onclick="nbxSetScreen('stats')"><span class="nbx-nav-ico">⌁</span>إحصائياتي</button>
    <button data-nbx="schedule" onclick="nbxSetScreen('schedule')"><span class="nbx-nav-ico">▦</span>جدول المذاكرة</button>
    <button data-nbx="backlog" onclick="nbxSetScreen('backlog')"><span class="nbx-nav-ico">◷</span>تراكمات الطالب</button>
   </nav>
   <div class="nbx-nav-label">المكتبة والأدوات</div><nav class="nbx-nav">
    <button data-nbx="search" onclick="nbxSetScreen('search')"><span class="nbx-nav-ico">⌕</span>البحث في المنصة</button>
    <button data-nbx="videos" onclick="nbxSetScreen('videos')"><span class="nbx-nav-ico">▷</span>الفيديوهات</button>
    <button data-nbx="files" onclick="nbxSetScreen('files')"><span class="nbx-nav-ico">▧</span>الملفات والمصادر</button>
    <button data-nbx="library" onclick="nbxSetScreen('library')"><span class="nbx-nav-ico">▣</span>ملفاتي</button>
   </nav>
   <div class="nbx-nav-label">إدارة التطبيق</div><nav class="nbx-nav">
    <button data-nbx="settings" onclick="nbxSetScreen('settings')"><span class="nbx-nav-ico">⚙</span>الإعدادات</button>
    <button data-nbx="backup" onclick="nbxSetScreen('backup')"><span class="nbx-nav-ico">⇧</span>النسخ الاحتياطي</button>
   </nav>
   <div class="nbx-drawer-foot"><b>ASCEND 2027</b><br>مساحة واحدة للشرح والتدريب والامتحانات ومتابعة التقدم.<br><span style="color:#a797ff">تطوير محمد حموده</span></div>`;
  document.body.append(overlay,drawer);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')nbxCloseMenu()});
 }
 const route=st.tool==='run'?'exam':st.tool==='examHome'?'exam':st.tool==='mistakes'?'mistakes':st.tool==='cards'?'cards':st.tool==='essay'?'essay':st.tool==='stats'?'stats':st.tool==='sched'?'schedule':st.tool==='search'?'search':st.tool==='settings'?'settings':st.tool==='backup'?'backup':st.subjects||st.s?'subjects':st.files?'files':st.videos?'videos':st.myfiles?'library':st.backlog?'backlog':'home';
 document.querySelectorAll('.nbx-nav button').forEach(b=>b.classList.toggle('active',b.dataset.nbx===route));
}
function topbar(){
 $('#top').innerHTML=`<button class="brand" onclick="st={};R()" aria-label="الرئيسية"><div class="logo"><img class="v3logo" src="assets/logo.svg" alt="ASCEND"></div><div><h1>ASCEND <span>2027</span></h1><small class="devname">من تطوير <b>محمد حموده</b></small></div></button><div class="row" style="flex-wrap:nowrap;align-items:center"><button class="ibtn" onclick="st={tool:'search'};R()" aria-label="بحث">${ic('search')}</button><button class="ibtn" onclick="st={tool:'settings'};R()" aria-label="الإعدادات">${ic('gear')}</button><button class="nbx-menu-trigger" onclick="nbxToggleMenu()" aria-label="فتح القائمة" aria-expanded="false"><span class="nbx-burger"><i></i><i></i><i></i></span></button></div>`;
 nbxEnsureDrawer();
}
function bnav(){
 const cur=st.play?'play':st.tool==='mistakes'?'bug':st.tool==='settings'?'me':st.subjects||st.s||st.tool==='examHome'||st.tool==='run'||st.tool==='sched'?'book':!st.tool&&!st.files&&!st.videos&&!st.myfiles&&!st.backlog?'home':'';
 $('#bnav').innerHTML=[['home','الرئيسية','st={}'],['book','المواد','st={subjects:1}'],['play','العب',"st={play:1}"],['bug','أخطائي',"st={tool:'mistakes'}"],['me','حسابي',"st={tool:'settings'}"]].map(x=>`<button class="${x[0]===cur?'on':''}" ${x[0]===cur?'aria-current="page"':''} onclick="${x[2]};R()">${ic(x[0])}${x[1]}</button>`).join('');
}

R();try{history.replaceState({st:JSON.parse(sig())},'')}catch(e){}

;
(function(){var d=document.getElementById("splash");if(!d)return;var seen=0;try{seen=sessionStorage.getItem("asc_splash")}catch(e){}if(seen){d.remove();return}try{sessionStorage.setItem("asc_splash","1")}catch(e){}setTimeout(function(){d.classList.add("off");setTimeout(function(){d.remove()},700)},1500)})()

// ---- فحص معرّف البناء عند كل فتح: لو الصفحة نسخة قديمة من الكاش ننضّف ونعمل ريلود واحد ----
(function(){try{
  if(!('serviceWorker' in navigator))return;
  const bid=(document.querySelector('meta[name="ascend-build"]')||{}).content||'';
  if(!bid||bid==='dev')return;
  const prev=localStorage.getItem('nib_bid');localStorage.setItem('nib_bid',bid);
  if(prev&&prev!==bid&&sessionStorage.getItem('nib_bid_rl')!==bid){
    sessionStorage.setItem('nib_bid_rl',bid);
    Promise.all([
      navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))).catch(()=>{}),
      (window.caches?caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).catch(()=>{}):Promise.resolve())
    ]).then(()=>location.reload()).catch(()=>location.reload());
  }
}catch(e){}})();
