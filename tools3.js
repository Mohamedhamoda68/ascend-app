// ASCEND tools 3: stats, flashcards (from lesson summaries), essay practice (self-marked). Additive keys inside nib_tools: fc, es.
(function(){
const $=s=>document.querySelector(s),NB=window.NB,E=NB.esc,ic=window.ic,T=window.TOOLS;
const ST=()=>NB.tools(),SV=o=>NB.saveTools(o);
const SUBS=()=>window.ALL_SUBJ()||[];
const SCOL={ph:'#27C8F0',ch:'#35D69A',bi:'#81D99B',ar:'#F4C65B',en:'#A78BFA'};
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

