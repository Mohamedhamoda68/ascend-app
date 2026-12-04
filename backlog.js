// "تراكمات الطالب": mark backlog lessons, enter available days/minutes, get an adjustable study schedule. Local only (localStorage key nib_backlog).
(function(){
const SK='nib_backlog';
const SUBS=[['ph','الفيزياء','SUBJ_PH','#27C8F0'],['ch','الكيمياء','SUBJ_CH','#35D69A'],['bi','الأحياء','SUBJ_BI','#81D99B'],['ar','اللغة العربية','SUBJ_AR','#F4C65B'],['en','اللغة الإنجليزية','SUBJ_EN','#A78BFA']];
const DAYS=['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];const JS2IDX=[1,2,3,4,5,6,0]; // JS getDay (0=Sun) -> index in DAYS
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $m=()=>document.getElementById('main');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>iso(new Date());
function load(){let b={};try{b=JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){}
 b.sel=b.sel||{};b.days=b.days&&b.days.length==7?b.days:DAYS.map((_,i)=>({on:i!=6,m:120}));b.start=b.start||today();b.exam=b.exam||'';b.share=b.share||60;b.mult=b.mult||100;b.off=b.off||[];b.pd=b.pd||{};return b}
function save(b){try{localStorage.setItem(SK,JSON.stringify(b))}catch(e){}}
function doneSet(){try{const p=JSON.parse(localStorage.getItem('mh27')||'{}');return p.done||{}}catch(e){return {}}}
function lessons(){const out=[];SUBS.forEach(([sid,nm,gv,col])=>{const S=window[gv];if(!S||!S.units)return;S.units.forEach((u,ui)=>u.lessons.forEach((L,li)=>{if(L._ph)return;out.push({sid,nm,col,ui,li,u:u.t,t:L.t,key:[sid,'u',ui,li].join('|'),mins:est(L)})}))});return out}
function est(L){const n=(L.long||[]).length,q=(L.qb||[]).length;return Math.max(20,Math.min(75,Math.round(15+n*3+Math.min(q,10)*1.5)))}
function build(b){const done=doneSet(),all=lessons(),mult=b.mult/100;
 const mins=l=>Math.max(10,Math.round(l.mins*mult/5)*5);
 const bl=all.filter(l=>b.sel[l.key]&&!done[l.key]);
 const interleave=arr=>{const g={};arr.forEach(l=>(g[l.sid]=g[l.sid]||[]).push(l));const ks=Object.keys(g),out=[];let more=true;while(more){more=false;ks.forEach(k=>{if(g[k].length){out.push(g[k].shift());more=true}})}return out};
 const qb=interleave(bl),qn=interleave(all.filter(l=>!b.sel[l.key]&&!done[l.key]));
 const days=[];let d=parse(b.start),guard=0,exam=b.exam?parse(b.exam):null;
 const take=(q,budget,kind,tasks)=>{while(budget>=10&&q.length){const l=q[0];const need=(l.left==null?(l.left=mins(l)):l.left),use=Math.min(need,budget);tasks.push({key:l.key,sid:l.sid,nm:l.nm,col:l.col,ui:l.ui,li:l.li,t:l.t,m:use,kind,part:!(need==mins(l)&&use>=need),first:need==mins(l),last:use>=need,id:l.key+'#'+(mins(l)-need)});l.left=need-use;budget-=use;if(l.left<=0)q.shift()}return budget};
 while((qb.length||qn.length)&&guard++<800){
  if(exam&&d>exam)break;
  const k=iso(d),wd=DAYS[JS2IDX[d.getDay()]],cfg=b.days[JS2IDX[d.getDay()]];
  if(cfg.on&&!b.off.includes(k)&&cfg.m>=15){const tasks=[];let bud=cfg.m;
   let bShare=qn.length?(qb.length?Math.round(bud*b.share/100/5)*5:0):bud;
   const leftB=qb.length?take(qb,bShare,'backlog',tasks):bShare;
   take(qn,bud-bShare+leftB,'new',tasks);
   if(!qn.length&&qb.length&&tasks.reduce((a,t)=>a+t.m,0)<bud)take(qb,bud-tasks.reduce((a,t)=>a+t.m,0),'backlog',tasks);
   if(tasks.length)days.push({date:k,wd,tasks,total:tasks.reduce((a,t)=>a+t.m,0)})}
  d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)}
 const totalB=bl.reduce((a,l)=>a+mins(l),0);
 let lastB=null;days.forEach(x=>{if(x.tasks.some(t=>t.kind=='backlog'))lastB=x.date});
 return {days,bl,totalB,lastB,remB:qb.length,remN:qn.length,truncated:!!exam&&(qb.length>0)}}
const fmt=m=>m>=60?Math.floor(m/60)+' س'+(m%60?' '+(m%60)+' د':''):m+' د';
const fdate=s=>{const d=parse(s);return DAYS[JS2IDX[d.getDay()]]+' '+d.getDate()+'/'+(d.getMonth()+1)};
let VIEW={step:1,open:{}};
window.NBL={screen(){const b=load();render(b)},
 act:{
  tog(k){const b=load();b.sel[k]?delete b.sel[k]:b.sel[k]=1;save(b);render(b,true)},
  togSub(sid,on){const b=load(),done=doneSet();lessons().filter(l=>l.sid==sid&&!done[l.key]).forEach(l=>{on?b.sel[l.key]=1:delete b.sel[l.key]});save(b);render(b,true)},
  togUnit(sid,ui,on){const b=load(),done=doneSet();lessons().filter(l=>l.sid==sid&&l.ui==ui&&!done[l.key]).forEach(l=>{on?b.sel[l.key]=1:delete b.sel[l.key]});save(b);render(b,true)},
  set(f,v){const b=load();if(f=='share'||f=='mult')v=+v;b[f]=v;save(b);render(b,true)},
  day(i,f,v){const b=load();b.days[i][f]=f=='m'?Math.max(0,Math.min(600,+v||0)):!!v;save(b);render(b,true)},
  off(k){const b=load();if(!b.off.includes(k))b.off.push(k);save(b);VIEW.step=3;render(b,true)},
  on(k){const b=load();b.off=b.off.filter(x=>x!=k);save(b);render(b,true)},
  plan(s,m){const b=load();b.share=s;b.mult=m;save(b);VIEW.step=3;render(b,true)},
  chk(id){const b=load();b.pd[id]?delete b.pd[id]:b.pd[id]=1;save(b);render(b,true)},
  step(n){VIEW.step=n;render(load(),true)},
  reset(){if(confirm('مسح التراكمات وإعدادات الجدول؟')){localStorage.removeItem(SK);VIEW.step=1;render(load())}},
  tgl(id,open){VIEW.open[id]=open}
 }};
function render(b,keep){
 const sy=keep?window.scrollY:0;const done=doneSet(),all=lessons();
 const nSel=all.filter(l=>b.sel[l.key]&&!done[l.key]).length;
 const steps=['١ التراكمات','٢ مواعيدك','٣ الجدول'];
 let h=`<div class="card"><h3 style="margin:0">تراكمات الطالب</h3><div class="mut" style="margin-top:4px">حدّد الدروس اللي متأخر فيها، وقول أوقاتك، والتطبيق يرتّب لك جدولًا يوزّع التراكمات مع الدروس الجديدة. كل شيء محفوظ على جهازك فقط، بدون حساب. مدة كل درس تقدير يمكنك تعديله.</div><div class="chips" style="margin-top:10px">${steps.map((s,i)=>`<button class="chip ${VIEW.step==i+1?'on':''}" onclick="NBL.act.step(${i+1})">${s}</button>`).join('')}</div></div>`;
 if(VIEW.step==1){
  h+=`<div class="card"><b>اخترت ${nSel} درس كتراكم</b><div class="mut" style="font-size:12.5px">الدروس اللي علّمتها «منتهي» في التطبيق مستبعدة تلقائيًا.</div></div>`;
  h+=SUBS.map(([sid,nm,gv,col])=>{const S=window[gv];if(!S||!S.units)return'';const ls=all.filter(l=>l.sid==sid);const sel=ls.filter(l=>b.sel[l.key]&&!done[l.key]).length,tot=ls.filter(l=>!done[l.key]).length;
   return `<details class="card" style="border-inline-start:4px solid ${col}" ${VIEW.open[sid]?'open':''} ontoggle="NBL.act.tgl('${sid}',this.open)"><summary style="cursor:pointer;font-weight:800;color:${col}">${nm} <span class="mut" style="font-size:12px;font-weight:400">· ${sel} من ${tot}</span></summary><div class="row" style="margin:8px 0;gap:6px"><button class="btn sm" onclick="NBL.act.togSub('${sid}',true)">كل المادة</button><button class="btn sm" onclick="NBL.act.togSub('${sid}',false)">إلغاء الكل</button></div>${S.units.map((u,ui)=>{const us=ls.filter(l=>l.ui==ui);if(!us.length)return'';return `<div style="margin-top:8px"><div style="display:flex;justify-content:space-between;gap:6px;align-items:center"><b style="font-size:13.5px">${esc(u.t)}</b><span><button class="btn sm" onclick="NBL.act.togUnit('${sid}',${ui},true)">الوحدة</button></span></div>${us.map(l=>`<label style="display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid rgba(128,128,128,.18);opacity:${done[l.key]?.5:1}"><input type="checkbox" ${b.sel[l.key]?'checked':''} ${done[l.key]?'disabled':''} onchange="NBL.act.tog('${l.key}')"><span style="flex:1;font-size:14px">${esc(l.t)}${done[l.key]?' ✔':''}</span><span class="mut" style="font-size:11.5px">${l.mins} د</span></label>`).join('')}</div>`}).join('')}</details>`}).join('');
  h+=`<div class="row" style="margin:12px 0"><button class="btn pri" style="flex:1;justify-content:center" onclick="NBL.act.step(2)">التالي: مواعيدك</button></div>`;
 }
 if(VIEW.step==2){
  h+=`<div class="card"><b>أيام ووقت المذاكرة</b><div class="mut" style="font-size:12.5px;margin:2px 0 8px">فعّل الأيام المتاحة واكتب الدقائق في كل يوم.</div>${b.days.map((d,i)=>`<div style="display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid rgba(128,128,128,.18)"><label style="display:flex;gap:8px;align-items:center;flex:1"><input type="checkbox" ${d.on?'checked':''} onchange="NBL.act.day(${i},'on',this.checked)"><b>${DAYS[i]}</b></label><input type="number" inputmode="numeric" min="0" max="600" step="15" value="${d.m}" ${d.on?'':'disabled'} onchange="NBL.act.day(${i},'m',this.value)" style="width:78px;padding:6px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;text-align:center"><span class="mut" style="font-size:12px">دقيقة</span></div>`).join('')}</div>
  <div class="card"><b>التواريخ</b><div style="display:grid;gap:10px;margin-top:8px"><label>أبدأ من تاريخ<input type="date" value="${b.start}" onchange="NBL.act.set('start',this.value)" style="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit"></label><label>أقصى تاريخ للانتهاء (اختياري، مثل أول امتحان)<input type="date" value="${b.exam}" onchange="NBL.act.set('exam',this.value)" style="width:100%;padding:8px;border-radius:10px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit"></label></div></div>
  <div class="card"><b>نسبة التراكمات للجديد</b><div class="mut" style="font-size:12.5px">${b.share}% من وقت كل يوم للتراكمات، والباقي لدروس جديدة بالترتيب.</div><input type="range" min="30" max="100" step="5" value="${b.share}" onchange="NBL.act.set('share',this.value)" style="width:100%"><div class="mut" style="font-size:12.5px;margin-top:8px">سرعتك في المذاكرة: ${b.mult}% من الوقت المقدّر للدرس (قلّله لو أسرع، زوّده لو أبطأ).</div><input type="range" min="50" max="200" step="10" value="${b.mult}" onchange="NBL.act.set('mult',this.value)" style="width:100%"></div>
  <div class="row" style="margin:12px 0"><button class="btn" onclick="NBL.act.step(1)">السابق</button><button class="btn pri" style="flex:1;justify-content:center" onclick="NBL.act.step(3)">اعمل الجدول</button></div>`;
 }
 if(VIEW.step==3){
  const P=build(b);const weekMin=b.days.reduce((a,d)=>a+(d.on?d.m:0),0);
  h+=`<div class="card"><b>خطط مقترحة (اضغط لتجربتها)</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px"><button class="btn sm ${b.share==80?'pri':''}" onclick="NBL.act.plan(80,100)">مكثفة: 80% تراكمات</button><button class="btn sm ${b.share==60?'pri':''}" onclick="NBL.act.plan(60,100)">متوازنة: 60/40</button><button class="btn sm ${b.share==40?'pri':''}" onclick="NBL.act.plan(40,100)">هادئة: 40% تراكمات</button></div></div>`;
  h+=`<div class="card"><b>الملخص</b><div style="margin-top:6px;line-height:1.9">${P.bl.length?`التراكمات: ${P.bl.length} درس، نحو ${fmt(P.totalB)} (تقدير).<br>`:'<span class="mut">ما اخترتش تراكمات، فالجدول كله دروس جديدة بالترتيب.</span><br>'}وقتك الأسبوعي: ${fmt(weekMin)}.<br>${P.bl.length?(P.lastB&&!P.remB?`أتوقع تخلص التراكمات يوم ${fdate(P.lastB)}.`:`<span style="color:#FF8A65">الوقت المتاح مش كفاية لكل التراكمات${b.exam?' قبل '+fdate(b.exam):''}: باقي ${P.remB} درس. زوّد الدقائق أو الأيام، أو ارفع نسبة التراكمات.</span>`):''}</div></div>`;
  if(!P.days.length)h+=`<div class="warn">مفيش أيام متاحة بتبدأ من التاريخ ده. فعّل يوم أو غيّر تاريخ البداية.</div>`;
  const maxShow=28;
  h+=P.days.slice(0,maxShow).map(d=>`<div class="card" style="padding:12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${fdate(d.date)}</b><span class="mut" style="font-size:12px">${fmt(d.total)}</span><button class="btn sm" onclick="NBL.act.off('${d.date}')">مش فاضي</button></div>${d.tasks.map(t=>`<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid rgba(128,128,128,.18)"><input type="checkbox" ${b.pd[t.id]?'checked':''} onchange="NBL.act.chk('${t.id}')"><div style="flex:1;opacity:${b.pd[t.id]?.55:1}"><div style="font-size:14px;font-weight:600">${esc(t.t)}${t.part?` <span class="mut" style="font-weight:400;font-size:12px">${t.first?'(بداية)':t.last?'(إكمال)':'(جزء)'}</span>`:''}</div><div style="font-size:12px"><span style="color:${t.col}">${esc(t.nm)}</span> · ${t.kind=='backlog'?'<b style="color:#FF8A65">تراكم</b>':'<b style="color:#35D69A">جديد</b>'} · ${t.m} د</div></div><button class="btn sm" onclick="st={s:'${t.sid}',sec:'u',i:${t.ui},l:${t.li}};R()">افتح</button></div>`).join('')}</div>`).join('');
  if(P.days.length>maxShow)h+=`<div class="mut" style="text-align:center">يظهر أول ${maxShow} يوم؛ الجدول يستمر ${P.days.length} يومًا حتى توزيع كل الدروس.</div>`;
  if(b.off.length)h+=`<div class="card"><b>أيام استبعدتها</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">${b.off.sort().map(k=>`<button class="btn sm" onclick="NBL.act.on('${k}')">${fdate(k)} ✕</button>`).join('')}</div></div>`;
  h+=`<div class="row" style="margin:12px 0"><button class="btn" onclick="NBL.act.step(2)">عدّل المواعيد</button><button class="btn" onclick="NBL.act.reset()">مسح الكل</button></div>`;
 }
 $m().innerHTML=h;if(keep)window.scrollTo(0,sy)}
})();

