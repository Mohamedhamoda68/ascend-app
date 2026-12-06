/* ===== viz.js ===== */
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
/* ===== tools2.js ===== */
// ASCEND tools: exam engine, mistakes (spaced repetition 1/3/7/14/30), search, schedule + Pomodoro, backup.
(function(){
const $=s=>document.querySelector(s),NB=window.NB,E=NB.esc,A=NB.attr,ic=window.ic;
const ST=()=>NB.tools(),SV=o=>NB.saveTools(o);
const SCOL={ph:'#22d3ee',ch:'#a78bfa',bi:'#34d399',ar:'#fbbf24',en:'#60a5fa'};
const SUBS=()=>window.ALL_SUBJ()||[];
const col=n=>{const s=SUBS().find(x=>x.name==n);return SCOL[s&&s.id]||'#22d3ee'};
const DAYS=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
const todayName=()=>DAYS[(new Date().getDay()+1)%7];
const icm=(n,sty)=>ic(n).replace('class="ico"',`class="ico" style="${sty}"`);
function head(icon,title,sub){return `<div class="card"><h3 style="margin:0 0 4px">${icm(icon,'vertical-align:-5px;color:var(--cy)')} ${title}</h3><div class="mut">${sub}</div></div>`}
// question bank (ids unchanged from v1 so saved mistakes keep matching)
function bank(subj){const out=[];SUBS().filter(s=>!subj||s.id==subj).forEach(s=>{const add=(L,where,sec,ui,li)=>{(L.q||[]).forEach((q,i)=>out.push({id:q._id||s.id+'|'+where+'|'+i+'|'+String(q.q||'').slice(0,20),kind:'q',subj:s.name,sid:s.id,where,q:q.q,o:q.o,a:q.a,why:q.why||'',sec,ui,li,lt:L.t,src:'سؤال سريع من إعداد التطبيق (غير رسمي) مرتبط بدرس: '+L.t,lv:0}));(L.qb||[]).forEach((q,i)=>out.push({id:q._id||s.id+'|'+where+'|qb|'+i+'|'+String(q.q||'').slice(0,20),kind:'qb',subj:s.name,sid:s.id,where,q:q.q,o:q.o,a:q.a,why:q.why||'',ox:q.ox||null,sec,ui,li,lt:L.t,src:(q.sr&&q.sr.k!=='no'?(q.sr.k==='dv'||q.sr.k==='ap'?'':'المصدر: ')+q.sr.t+' • ':(q.sr?'المصدر غير موثق • ':''))+(q.sr?'بنك أسئلة مرتبط بدرس: ':'بنك أسئلة من إعداد التطبيق (غير رسمي) مرتبط بدرس: ')+L.t,lv:Number(q.lv)||0}))};
(s.foundation||[]).forEach((L,i)=>add(L,'تأسيس','f',i,0));(s.units||[]).forEach((u,ui)=>u.lessons.forEach((L,li)=>add(L,u.t,'u',ui,li)))});return out}
const openL=q=>q&&q.sid&&q.sec?`<button class="btn sm" onclick="st={s:'${q.sid}',sec:'${q.sec}',i:${q.ui},l:${q.li}};R()">فتح الدرس</button>`:'';
const T=window.TOOLS={};T.bank=bank;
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
<div class="card"><span class="tag">${E(q.subj)}</span><span class="tag g">من إعداد التطبيق</span><h3 class="en" style="text-align:right;font-size:19px;margin:12px 0">${MTH(q.q)}</h3><div role="radiogroup" aria-label="الخيارات">${q.o.map((o,j)=>`<button class="opt en ${e.ans[e.i]===j?'sel':''}" role="radio" aria-checked="${e.ans[e.i]===j}" style="text-align:left" onclick="TOOLS.pick(${j})"><b style="color:var(--cy)">${'ABCD'[j]||j+1})</b> ${MTH(o)}</button>`).join('')}</div>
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
e.qs.map((q,i)=>{const ok=e.ans[i]===q.a;return `<div class="card rv ${ok?'ok':'no'}"><b class="en" style="display:block;text-align:right">${i+1}. ${MTH(q.q)}</b><div class="en ans ${ok?'g':'b'}">إجابتك: ${e.ans[i]!=null?E(q.o[e.ans[i]]):'— (بلا إجابة)'} ${ok?'(صحيحة)':'(خاطئة)'}</div>${ok?'':`<div class="en ans g">الصحيحة: ${E(q.o[q.a])}</div>`}<div class="mut" style="font-size:13px;margin-top:6px">${q.why?`التفسير: ${q.why}`:'التفسير التفصيلي غير مضاف لهذا السؤال؛ راجع الدرس المرتبط.'}${q.ox?`<ul style="margin:6px 0 0;padding-inline-start:20px">${q.ox.map((x,k)=>`<li>${['أ','ب','ج','د'][k]}: ${E(x)}</li>`).join('')}</ul>`:''} • ${E(q.where)} • ${E(q.src)}</div><div style="margin-top:8px">${openL(q)}</div></div>`}).join('')};
// ---------------- mistakes ----------------
T.mistakes=function(){const t=ST(),L0=Object.values(t.mistakes),L=L0.filter(m=>!(T._mf&&T._mf.s)||m.q.subj==T._mf.s),now=Date.now(),due=L.filter(m=>m.due<=now),up=L.filter(m=>m.due>now&&m.box<4),mastered=L.filter(m=>m.box>=4&&m.due>now);
const rs=t.results,imp=rs.length>=2?Math.round(100*rs[rs.length-1].c/rs[rs.length-1].n)-Math.round(100*rs[0].c/rs[0].n):null;
const fb=T._fb;T._fb=null;const mf=T._mf||{s:'',st:'all'};T._mf=mf;const allL=L0.length;const subsIn=[...new Set(L0.map(m=>m.q.subj))];
let h=head('bug','دفتر الأخطاء (مراجعة متباعدة)','عند الإجابة الصحيحة يتأخر موعد المراجعة: 1 ثم 3 ثم 7 ثم 14 ثم 30 يومًا. الخطأ يعيد السؤال لغدٍ.')+(fb?`<div class="card" role="status" style="border-color:${fb.ok?'var(--em)':'var(--bad)'}">${fb.ok?'صحيح. المراجعة القادمة بعد '+fb.days+' يوم':'خطأ. الصحيحة: <b class="en">'+E(fb.correct)+'</b>. تعود غدًا.'}</div>`:'')+
`<div class="stats mstats"><div class="stat c"><b>${L.length}</b><span>إجمالي الأخطاء</span></div><div class="stat g"><b>${due.length}</b><span>مستحقة اليوم</span></div><div class="stat"><b>${up.length}</b><span>قادمة</span></div><div class="stat e"><b>${mastered.length}</b><span>أُتقنت</span></div></div>`+
(imp!=null?`<div class="card" style="padding:14px">التحسن بين أول وآخر امتحان: <b style="color:${imp>=0?'var(--em)':'var(--bad)'}">${imp>=0?'+':''}${imp}%</b> (من ${Math.round(100*rs[0].c/rs[0].n)}% إلى ${Math.round(100*rs[rs.length-1].c/rs[rs.length-1].n)}%)</div>`:'');
if(allL){const chip=(on,lab,js)=>`<button class="chip ${on?'on':''}" aria-pressed="${on}" onclick="${js}">${lab}</button>`;h+=`<div class="chips" role="group" aria-label="تصفية الأخطاء">${chip(!mf.s,'كل المواد',"TOOLS._mf.s='';TOOLS.mistakes()")}${subsIn.map(n=>chip(mf.s==n,E(n),"TOOLS._mf.s=this.textContent;TOOLS.mistakes()")).join('')}</div><div class="chips">${[['all','الكل'],['due','مستحقة'],['up','قادمة'],['ok','مُتقَنة']].map(x=>chip(mf.st==x[0],x[1],"TOOLS._mf.st='"+x[0]+"';TOOLS.mistakes()")).join('')}</div>`}
if(!L.length)h+=allL?'<div class="card" style="text-align:center">لا أخطاء تطابق هذا الفلتر.</div>':'<div class="card" style="text-align:center">لا أخطاء مسجلة بعد. أخطاء الامتحانات تظهر هنا تلقائيًا.</div>';else if(!due.length)h+='<div class="card" style="text-align:center">لا شيء مستحق اليوم. يمكنك إعادة محاولة أي سؤال أدناه.</div>';
const card=m=>`<div class="card" style="padding:16px"><b class="en" style="display:block;text-align:right">${E(m.q.q)}</b><span class="tag" style="margin-top:8px">المستوى ${m.box+1} من 5</span><span class="tag ${m.due<=now?'g':'e'}">${m.due<=now?'مستحق الآن':'المراجعة بعد '+Math.max(1,Math.ceil((m.due-now)/864e5))+' يوم'}</span>${m.q.o.map((o,j)=>`<button class="opt en" style="text-align:left" onclick="TOOLS.rev('${m.q.id.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;')}',${j})">${MTH(o)}</button>`).join('')}<div class="mut" style="font-size:13px">${E(m.q.where)}${m.q.lt?' › '+E(m.q.lt):''}</div>${openL(m.q)}</div>`;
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
`<div class="card" style="padding:14px"><div class="row spread"><b>إحصاء هذا الأسبوع</b><span class="tag e">${dn.length} من ${items.length} مهام (${pc}%)</span></div><div class="bar e" style="margin:8px 0"><i style="width:${pc}%"></i></div><div class="mut">وقت مخطط: ${fmt(pm)} • وقت منجز: ${fmt(dm)} • جلسات بومودورو اليوم: ${pdn}</div>${(S.hist||[]).length?`<div class="mut" style="margin-top:6px;font-size:13px">أسابيع سابقة: ${S.hist.slice(-4).map(h=>`${h.done}/${h.total}`).join(' • ')}</div>`:''}</div>`+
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
/* ===== exam2.js ===== */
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
/* ===== tools3.js ===== */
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


;
/* ===== fx_bi4.js ===== */
(function(){const F=FIX;
F('تربط الأوتار بين:',{0:'خطأ: الجلد لا يرتبط بالعظام بالأوتار.'});
F('شخص يعاني ألمًا وورمًا خلف الكعب وعجزًا عن المشي بعد قفزة مفاجئة. التفسير الأقرب:',{0:'خطأ: الجمجمة بعيدة عن الكعب والأعراض في منطقة الكعب.'});
F('العضلة الملساء توجد في:',{0:'خطأ: عضلات الظهر هيكلية مخططة.',2:'خطأ: عضلات الساق هيكلية مخططة.',3:'خطأ: عضلات العضد هيكلية مخططة.'});
F('علل: تسمى العضلات الهيكلية مخططة.',{1:'خطأ: الخطوط ليست عصبية، بل مناطق مضيئة وداكنة من الخيوط.'});
F('علل: عند نقص ATP تظل العضلة منقبضة.',{1:'خطأ: زيادة الأكتين ليست السبب؛ السبب عدم انفصال الرؤوس عن الأكتين.'});
F('عداء يشعر بشد عضلي مؤلم بعد سباق قصير مفاجئ. أصح تفسير:',{1:'خطأ: زيادة الأكتين لا تسبب الألم، فالسبب اللاكتيك.'});
F('عند إزالة القمة النامية لساق نبات يتعرض لضوء من جانب واحد، المتوقع:',{1:'خطأ: لا يتوقف الضوء، فالنبات يستجيب بالنمو.'});
F('علل: يلاحظ تضخم عظام الوجه والأيدي والأقدام لدى شخص بالغ.',{3:'خطأ: نقص ADH يسبب كثرة التبول لا تضخم العظام.'});
F('علاج التضخم البسيط:',{0:'خطأ: الأنسولين علاج السكري.'});
F('علل: يصاب بعض الأشخاص بالتضخم الجحوظي.',{0:'خطأ: الأنسولين لا علاقة له بالجحوظ.',3:'خطأ: نقص الباراثورمون يسبب نقص الكالسيوم لا الجحوظ.'});
F('علل: يعاني مريض السكر من العطش وكثرة التبول.',{1:'خطأ: الأدرينالين لا يفسر هذه الأعراض.',2:'خطأ: نقص الكالسيوم يسبب تشنجات.'});
F('أي كائنات لها القدرة على التجدد بعد القطع؟',{1:'خطأ: قدرة الطيور على التجدد محدودة.'});
F('تتكون اللاقحة من:',{1:'خطأ: التبرعم تكاثر لاجنسي.',2:'خطأ: الجراثيم تكاثر لاجنسي.'});
F('تحمي غلاف حبة اللقاح:',{1:'خطأ: تحلل النقير لا يحمي الحبة.',2:'خطأ: نمو الميسم لا يحمي الحبة.'});
F('علل: لا يتجمع الماء على سطح الورقة ذات الكيوتيكل.',{2:'خطأ: للورقة خلايا كثيرة.'});
F('فطر دخل أوعية خشب نبات، ولاحظنا بروزات خلايا بارنشيمية داخل الأوعية. النتيجة المتوقعة:',{2:'خطأ: لا تتكون أزهار بسبب هذه البروزات.'});
F('وظيفة الطحال:',{2:'خطأ: نخاع العظام ينتج أنواع الدم.'});
F('الأعضاء الليمفاوية الأولية هي:',{0:'خطأ: الطحال واللوزتان ثانوية.',1:'خطأ: العقد وبقع باير ثانوية.',2:'خطأ: الطحال والعقد ثانوية.'});
F('مريض أزيلت غدته التيموسية في الطفولة. أكثر ما يتأثر:',{0:'خطأ: تكوين البلازما ليس وظيفة التيموس.',1:'خطأ: الهضم لا يتأثر بالتيموس.',3:'خطأ: إنتاج الصفائح من النخاع.'});
F('الخلايا التي تعمل في خط الدفاع الثاني مع المتعادلة:',{0:'خطأ: التائية المثبطة مكتسبة.',1:'خطأ: البلازمية مكتسبة.',2:'خطأ: الذاكرة مكتسبة.'});
F('عدوى لم يوقفها الجلد ولا الالتهاب. ما الخط الذي سيعمل؟',{1:'خطأ: الأهداب خط أول.',2:'خطأ: HCl خط أول.',3:'خطأ: الصملاخ خط أول.'});
F('علل: يلزم أن يكون الشريطان متعاكسين.',{2:'خطأ: ليس لتقل النيوكليوتيدات.'});
F('جزيئات DNA الدائرية الصغيرة في البكتيريا:',{0:'خطأ: الجينوم كل DNA الخلية.'});
F('جينات rRNA في حقيقيات النواة موجودة غالبًا بـ:',{2:'خطأ: موجودة.'});
F('يرتبط عامل الإطلاق بـ:',{3:'خطأ: لا يرتبط بـ DNA.'});
F('لماذا صار الإنترفيرون رخيصًا؟',{2:'خطأ: الإنترفيرون ليس ماء.'});
F('علل: يعارض بعض الناس العلاج الجيني.',{1:'خطأ: ليس لأنه رخيص.',2:'خطأ: ليس لأنه قديم.'});
F('علل: أدخل الباحثون جينات الإنترفيرون في بكتيريا.',{1:'خطأ: ليست لأنها تفرز الأنسولين.'});
F('ماذا يعني أن الجينوم البشري يحتوي نحو 25000 جين فقط رغم تعقيد الإنسان؟',{1:'خطأ: الإنسان ليس بسيطًا.',3:'خطأ: المشروع لم يخطئ.'});
F('سبب النسيج الخشن في الصخور الجوفية:',{0:'خطأ: الرياح لا تؤثر في الصخور الجوفية.',1:'خطأ: التعرية لا تكوّن النسيج.'});
F('مصدر البترول عادة من:',{0:'خطأ: الرخام صخر متحول.'});
})();


;
/* ===== fx_ar1.js ===== */
(function(){const F=FIX;
F('عدد الحروف الشمسية:',{0:'خطأ: عشرة أقل من العدد؛ الحروف الشمسية أربعة عشر والقمرية أربعة عشر من ثمانية وعشرين.'});
F('أي الأسماء الآتية اسم مقصور؟',{2:'خطأ: «كتاب» اسم صحيح الآخر، وليس آخره ألفًا لازمة.'});
F('أسماء الشرط مثل (مَنْ، متى، أين) أسماء:',{2:'خطأ: الممدود اسم آخره همزة بعد ألف زائدة، ولا علاقة له ببناء أسماء الشرط.'});
F('في «اثنا عشر»: الجزء الأول معرب إعراب:',{1:'خطأ: «اثنا» ليس اسمًا ممدودًا؛ ألفه علامة رفع المثنى.'});
F('النون في المثنى تحذف عند:',{2:'خطأ: التأنيث لا يحذف نون المثنى؛ الذي يحذفها الإضافة.'});
F('«كلاهما أساس» كلا هنا تعرب بـ:',{3:'خطأ: الواو علامة جمع المذكر السالم والأسماء الخمسة، أما «كلا» المضافة إلى ضمير فتعرب إعراب المثنى بالألف.'});
F('«سنون» ملحق بجمع المذكر السالم لأن مفردها:',{1:'خطأ: مفرد «سنون» «سنة» وهي مفرد وليست مثنى.',2:'خطأ: «سنة» اسم وليست فعلًا.'});
F('جمع «بيضة» جمع مؤنث سالمًا:',{0:'خطأ: «بيضيات» صيغة غير مسموعة؛ تفتح عين الثلاثي الساكن الوسط فنقول بيضات.'});
F('متى يرجع الممنوع من الصرف إلى أصله في الجر؟',{0:'خطأ: كونه صفة لا يرجعه إلى الكسر؛ الذي يرجعه اقترانه بأل أو إضافته.',2:'خطأ: العلم الممنوع من الصرف يبقى مجرورًا بالفتحة ما لم يضف أو تدخل عليه أل.',3:'خطأ: كونه جمعًا (مثل مساجد) لا يرجعه إلى الكسر إلا بأل أو بالإضافة.'});
F('«شكرتُ» الماضي يبنى على:',{1:'خطأ: الكسر لا يبنى عليه الماضي؛ يبنى على السكون مع تاء الفاعل.'});
F('«علمتُ أنك متفوق» تؤول بـ:',{0:'خطأ: «حيث» ظرف مكان ولا يصلح مصدرًا مؤولًا.',1:'خطأ: «الذي» اسم موصول ولا يصلح لتأويل «أنّ».'});
F('الميم في «قرأتما» علامة:',{0:'خطأ: التأنيث تدل عليه تاء ساكنة أو ضمير مؤنث، لا الميم والألف في «تما».',3:'خطأ: الإفراد تدل عليه التاء وحدها دون «ما».'});
F('النون في «قرأتنّ» علامة:',{3:'خطأ: المفرد لا تلحقه نون مشددة، بل التاء وحدها.'});
F('الماضي المجهول من «استخرج»:',{0:'خطأ: «استخرُج» لا يطابق قاعدة البناء للمجهول (ضم الأول وكسر ما قبل الآخر).',1:'خطأ: الأول يضم في المجهول لا يكسر.',2:'خطأ: الأول يضم في المجهول لا يفتح.'});
F('«قرأ محمدٌ» تأنيث الفعل:',{3:'خطأ: التأنيث لا يستحب مع فاعل مذكر حقيقي.'});
F('«انتهز العاقلون الفرصةَ» الفعل:',{0:'خطأ: ألف التثنية لا تلحق الفعل مع فاعل ظاهر جمع.',1:'خطأ: نون النسوة أو الأفعال الخمسة لا تلحق الفعل مع الفاعل الظاهر.'});
F('تاء التأنيث تحرك بالكسر إذا:',{1:'خطأ: لا تقع التاء الساكنة أول الكلمة.',2:'خطأ: وقوعها بعد فاعل مذكر لا يوجب تحريكها.'});
F('ما علامة المفعول معه؟',{0:'خطأ: ما بعد «كان» خبر أو اسم لا مفعول معه.',2:'خطأ: ما بعد «إنّ» اسمها أو خبرها.',3:'خطأ: ما بعد «لا» اسمها أو معمولها.'});
F('ظرف الزمان منصوب على معنى:',{0:'خطأ: «عن» تدل على المجاوزة وليس معنى الظرفية.',2:'خطأ: «من» تدل على الابتداء.',3:'خطأ: «إلى» تدل على الانتهاء.'});
F('الحال تكون في الأصل:',{1:'خطأ: الحال لا تكون مجرورة؛ هي منصوبة.',2:'خطأ: الحال منصوبة وليست مجرورة.'});
F('«كيف يحلو من القوي التشفي؟» تقدم الحال واجب لأنها:',{0:'خطأ: كون الحال مفردة لا يوجب تقديمها.',1:'خطأ: كونها جملة لا يوجب تقديمها.'});
F('حكم المستثنى في التام المثبت:',{0:'خطأ: الجر يكون مع المستثنى بغير وسوى وبعض الأدوات، لا مع «إلا» في التام المثبت.'});
F('«ما سافر الطلابُ إلا طالبًا» يجوز أن تقول:',{0:'خطأ: «طالبين» لا تناسب المفرد المستثنى ولا البدلية.'});
F('المستثنى بعد غير وسوى:',{0:'خطأ: لا يجزم المستثنى بعد غير وسوى.',3:'خطأ: يجر بالإضافة ولا يرفع دائمًا.'});
F('أداة لا تدخل عليها ما المصدرية:',{1:'خطأ: ليست كل الأدوات كذلك؛ «حاشا» وحدها لا تدخل عليها.'});
F('أداة نداء البعيد:',{2:'خطأ: ليست كل الأدوات لنداء البعيد؛ «أيا» لنداء البعيد.'});
F('«يا محمدون» علامة بنائه:',{3:'خطأ: الفتحة تبنى عليها المنادى المفرد المنصوب الذي لا يكون جمع مذكر سالمًا، أما «محمدون» فيبنى على الواو.'});
F('أداة النداء في أسلوب الاستغاثة:',{2:'خطأ: «أيا» لنداء البعيد وليست للاستغاثة.',3:'خطأ: «هيا» لنداء البعيد وليست للاستغاثة.'});
F('المستغاث به يجر بـ:',{1:'خطأ: «إلى» لا تدخل على المستغاث به؛ يجر بلام مفتوحة.'});
F('المستغاث له يجر عادة بـ:',{0:'خطأ: «عن» للمجاوزة.',1:'خطأ: «في» للظرفية.'});
F('أداة الندبة:',{3:'خطأ: «قد» حرف تحقيق وتقليل وليست للندبة.'});
F('«يا للمصلحين من تجار الحروب» جُر المستغاث له بـ:',{1:'خطأ: «في» حرف جر للظرفية، والجملة فيها جر بـ«من».',2:'خطأ: «على» حرف جر للاستعلاء، والنص فيه «من».'});
F('التمييز يكون:',{0:'خطأ: التمييز نكرة وليس معرفة.',3:'خطأ: التمييز منصوب ولا يرفع.'});
F('«طاب النيلُ ماءً» (ماء) تمييز:',{1:'خطأ: لو كان محولًا عن المفعول لكان في الجملة فعل ومفعول؛ والأصل «طاب ماء النيل» (فاعل).'});
F('«مصرُ ألطفُ البلاد هواءً» (هواء) محول عن:',{0:'خطأ: الأصل «هواء مصر ألطف»، أي مبتدأ.',2:'خطأ: لا فعل هنا فلا فاعل.',3:'خطأ: لا فعل هنا فلا مفعول به.'});
F('«أكبرتُ محمدًا خلقًا» محول عن:',{0:'خطأ: الأصل «أكبرتُ خلقَ محمد»، أي مفعول به.',1:'خطأ: لا يوجد فعل مبني للمجهول.',3:'خطأ: الفاعل هو التاء، وليس التمييز.'});
F('تمييز الكيل والوزن والمساحة يجوز فيه:',{1:'خطأ: التمييز لا يرفع.',2:'خطأ: لا جزم في الأسماء.'});
F('تمييز العدد من 3 إلى 10:',{2:'خطأ: مثنى لا يميز به العدد من 3 إلى 10.'});
F('تمييز العدد من 11 إلى 99:',{0:'خطأ: الجمع تمييز العدد من 3 إلى 10.'});
F('تمييز مائة:',{1:'خطأ: مائة تميز بمفرد لا بجمع.',2:'خطأ: ليس منصوبًا جمعًا.'});
F('«عمري عشرُ سنوات» العدد 10 يخالف المعدود لأنه:',{0:'خطأ: التضعيف ليس سبب المخالفة، فالعدد 10 مفرد غير مركب.'});
F('عدد مضاف تعرفه بإدخال أل على:',{0:'خطأ: لا بد من تعريف أحد الجزأين.',2:'خطأ: المضاف لا تدخل عليه أل.',3:'خطأ: لا تدخل على الاثنين.'});
F('كم الاستفهامية تمييزها:',{1:'خطأ: جمع منصوب لا يميز به كم الاستفهامية.'});
F('كم الخبرية تفيد:',{2:'خطأ: ليست للنفي.',3:'خطأ: ليست للشرط.'});
F('«كم أبطالٍ أنجبتْ مصر!» (كم):',{1:'خطأ: ليست شرطية لأنها لا تربط جملتين.',2:'خطأ: ليست نافية.'});
F('تمييز كأيِّن:',{0:'خطأ: لا يكون جملة.',2:'خطأ: مجرور بمن لا منصوب.',3:'خطأ: لا يرفع.'});
F('«قرأتُ الثلاثةَ عشرَ كتابًا» دخلت أل على:',{2:'خطأ: التمييز لا تدخل عليه أل في هذا الموضع.',3:'خطأ: الجزء الثاني يبقى بلا أل.'});
F('«قضينا بضعةَ أيام» (بضعة):',{1:'خطأ: بضعة لا تدل على عشرة فأكثر.',2:'خطأ: ليست استفهامًا.',3:'خطأ: ليست شرطًا.'});
F('(ثمانين) علامة جره:',{1:'خطأ: الفتحة علامة نصب الممنوع.',2:'خطأ: الألف للمثنى.'});
F('(تسعمائة) في الجملة:',{0:'خطأ: ليست حالًا.',2:'خطأ: ليست فاعلًا.',3:'خطأ: ليست مفعولًا.'});
F('(ست) في الجملة:',{0:'خطأ: ليست حالًا.',2:'خطأ: ليست فاعلًا.',3:'خطأ: ليست خبرًا.'});
F('«وصلنا إلى المنزل» (إلى):',{1:'خطأ: «إلى» ليست للقسم.'});
F('«ابتعدتُ عن قرناء السوء» (عن):',{3:'خطأ: «عن» ليست للقسم.'});
F('«الكتابُ على المكتب» (على):',{2:'خطأ: «على» ليست للقسم.'});
F('«يبنى المجد بالعلم» (الباء):',{2:'خطأ: الباء ليست للقسم هنا.',3:'خطأ: ليست ظرفية.'});
F('«سرتُ من المنزل إلى الحديقة» (من):',{0:'خطأ: «من» ليست للبدل.',3:'خطأ: ليست لبيان الجنس.'});
F('تاء القسم تدخل على:',{1:'خطأ: لا تدخل على كل فعل.',2:'خطأ: لا تدخل على الضمير.'});
F('رب تدخل على:',{0:'خطأ: لا تدخل على الفعل.',2:'خطأ: لا تدخل على المعرفة.',3:'خطأ: لا تدخل على الضمير.'});
F('«ما جاءنا من بشير» (من):',{1:'خطأ: ليست للغاية.'});
F('«ليس كمثله شيء» الكاف:',{0:'خطأ: ليست للقسم.',3:'خطأ: ليست للملك.'});
F('المضاف إليه حكمه دائمًا:',{0:'خطأ: لا ينصب دائمًا.',1:'خطأ: لا يجزم.',3:'خطأ: لا يرفع دائمًا.'});
F('يحذف من المضاف:',{2:'خطأ: الفاء ليست من الحذف.',3:'خطأ: الواو ليست من الحذف.'});
F('«قرأتُ كتابَ الأدب» الإضافة أفادت:',{2:'خطأ: ليست للنفي.',3:'خطأ: ليست للشرط.'});
F('«قرأتُ كتابَ أدبٍ» الإضافة أفادت:',{2:'خطأ: ليست للتوكيد.',3:'خطأ: ليست للاستفهام.'});
F('«أساسا الحكم» حذفت للإضافة:',{0:'خطأ: ليست نون الوقاية.',1:'خطأ: ليست نون التوكيد.'});
F('الجملة تكون نعتًا إذا كان المنعوت:',{0:'خطأ: العلم معرفة والجملة لا تنعت المعرفة.',3:'خطأ: الضمير معرفة.'});
F('جمع غير العاقل يجوز نعته بـ:',{1:'خطأ: لا يلزم المثنى.'});
F('«وباحثتان تتقنان عملَهما» جملة تتقنان:',{2:'خطأ: ليست خبرًا.',3:'خطأ: ليست فاعلًا.'});
F('النعت السببي يبين صفة في:',{0:'خطأ: لا يبين صفة في الحرف.',3:'خطأ: لا يبين صفة في الفعل.'});
F('النعت السببي يلزم:',{0:'خطأ: لا يلزم الجمع.',3:'خطأ: لا يلزم التثنية.'});
F('يتبع النعت السببي في التذكير والتأنيث:',{3:'خطأ: لا يتبع الفعل.'});
F('ما بعد النعت السببي يعرب:',{0:'خطأ: ليس خبرًا.',2:'خطأ: ليس مفعولًا به.',3:'خطأ: ليس حالًا.'});
F('«أساتذةً معروفًا علمُهم» (معروفًا):',{1:'خطأ: ليس مفعولًا به.'});
F('«زارني عالمٌ كريمةٌ أخلاقُه ذكيٌّ فؤادُه» النعتان:',{1:'خطأ: ليسا خبرين.'});
F('الفرق بين النعتين الحقيقي والسببي:',{0:'خطأ: لا يختلفان بالعموم.',1:'خطأ: الحقيقي ليس فعلًا.'});
F('«أمحمدٌ مسافرٌ أم أشرفُ؟» (أم):',{0:'خطأ: ليست شرطية.',3:'خطأ: ليست نافية.'});
F('العطف على ضمير الرفع المنفصل:',{0:'خطأ: ليس بشرط الجر.'});
F('الأفضل في العطف على الضمير المجرور:',{1:'خطأ: لا ينصب.',3:'خطأ: لا يحذف الجار.'});
F('«قرأتُ أنا ومحمدٌ القصة» الفصل بـ:',{0:'خطأ: الفعل ليس الفاصل.'});
F('«قرأتُ القصةَ ومحمدٌ» فصل بين التاء والمعطوف بـ:',{1:'خطأ: الحرف ليس الفاصل.'});
})();


;
/* ===== fx_ar2.js ===== */
(function(){const F=FIX;
F('ضمير الرفع المتصل مثل التاء يعطف عليه بشرط:',{1:'خطأ: الحذف ليس شرطًا للعطف؛ الشرط أن نفصل بين الضمير والمعطوف بضمير منفصل أو فاصل آخر.',2:'خطأ: التنوين من خصائص الأسماء ولا علاقة له بشرط العطف على الضمير.',3:'خطأ: الجر شرط للعطف على الضمير المجرور بإعادة الجار، لا على ضمير الرفع.'});
F('التوكيد اللفظي يكون بـ:',{0:'خطأ: الحال يبين هيئة صاحبه وليس تكرارًا للفظ.',3:'خطأ: الجار حرف يربط معنى الفعل بالاسم ولا يؤكد لفظًا.'});
F('«جاء الرئيسُ الرئيسُ» التوكيد:',{2:'خطأ: البدل يأتي بلفظ مختلف يوضح المبدل منه غالبًا، أما هنا فاللفظ نفسه مكرر.',3:'خطأ: لا يوجد حرف عطف بين اللفظين.'});
F('«إن نفسَ محمدٍ هادئة» (نفس):',{2:'خطأ: ليست هيئة منصوبة، فهي منصوبة لأنها اسم إن.',3:'خطأ: الفاعل يأتي بعد فعل، ولا فعل هنا.'});
F('الضمير المستتر يكون:',{0:'خطأ: الجزم من أحوال الأفعال لا الضمائر.',2:'خطأ: ضمير النصب يكون ظاهرًا متصلًا أو منفصلًا ولا يستتر.',3:'خطأ: ضمير الجر يكون ظاهرًا متصلًا فقط.'});
F('«أنتَ أنتَ الكريم» توكيد:',{0:'خطأ: لا حرف عطف بين الكلمتين.',3:'خطأ: الثانية تكرار للأولى بلفظها، لا اسم جديد يوضحها.'});
F('«كافحنا نحن الظلم» (نحن):',{1:'خطأ: لو كان مبتدأ لاحتاج إلى خبر، وهنا الخبر غير موجود.',2:'خطأ: «نحن» ضمير رفع، والمفعول ضمير نصب أو اسم منصوب.'});
F('«قوموا أنتم أنفسكم» أنتم:',{1:'خطأ: الحال تبين الهيئة ولا تأتي ضميرًا منفصلًا يسبق «النفس».',2:'خطأ: لا يوجد مبتدأ يحتاج إلى خبر.',3:'خطأ: النعت يكون صفة، و«أنتم» ضمير.'});
F('«أكرمتُك نفسَك» لا نحتاج:',{0:'خطأ: الفاعل (التاء) موجود في الجملة.',3:'خطأ: الفعل «أكرم» موجود وهو أساس الجملة.'});
F('«عمر» في «تولى الخلافةَ الفاروقُ عمرُ»:',{0:'خطأ: «عمر» علم وليس صفة.'});
F('البدل يتبع المبدل منه في:',{2:'خطأ: الفعل ليس من التوابع.',3:'خطأ: الحرف لا يتبعه شيء.'});
F('بدل البعض والاشتمال لا بد فيهما من:',{0:'خطأ: الفعل ليس رابطًا بين البدل والمبدل منه.',1:'خطأ: حرف الجر لا يربطهما.',2:'خطأ: التنوين لا يربط.'});
F('«والقصةَ ثلثَها» الهاء:',{0:'خطأ: الهاء ضمير اسم لا حرف.',1:'خطأ: الهاء ضمير جر مضاف إليه، وليس مفعولًا.',3:'خطأ: الهاء ليست فاعلًا لأنها في محل جر.'});
F('«هذا الرجلُ مجتهد» (الرجل):',{1:'خطأ: لا تبين هيئة.'});
F('«يا هذا الرجلُ» (الرجل):',{0:'خطأ: لا يوجد مبتدأ.',1:'خطأ: لا فعل.',3:'خطأ: وصف اسم الإشارة في النداء يعرب صفة.'});
F('أجزاء أسلوب الشرط:',{0:'خطأ: الفاعل والمفعول جزءان من جملة فعلية لا من الشرط.',1:'خطأ: المبتدأ والخبر جزءان للجملة الاسمية.',2:'خطأ: الحال والتمييز فضلتان.'});
F('«إن اجتهدتَ نجحتَ» الفعلان:',{1:'خطأ: لا أداة نصب هنا.'});
F('جواب الشرط جملة اسمية فيجب:',{0:'خطأ: الجملة الاسمية لا تجزم.',1:'خطأ: لا تنصب.',3:'خطأ: حذف الجواب غير واجب هنا.'});
F('«إن تقدم الخيرَ فلن يضيع» الفاء لأن الجواب:',{0:'خطأ: الجواب هنا فعل مسبوق بلن.',1:'خطأ: ليس أمرًا.',2:'خطأ: ليس جامدًا.'});
F('«لولا الأمُّ لضاعت الأسرة» جملة ضاعت:',{2:'خطأ: ليست هيئة.',3:'خطأ: ليست خبرًا.'});
F('«فسوف يقبل عليها الناس» جملة الجواب:',{2:'خطأ: ليست حالًا.',3:'خطأ: ليست نعتًا.'});
F('أدوات القسم:',{0:'خطأ: ثم والفاء حرفا عطف.',2:'خطأ: إن وأن حرفا توكيد ونصب.',3:'خطأ: لن ولم حرفان ينفيان.'});
F('جواب القسم يسمى:',{3:'خطأ: التمييز اسم يزيل الإبهام.'});
F('«والله إنّ الحق واضح» الجواب:',{0:'خطأ: ليست طلبًا.',2:'خطأ: لا فعل.',3:'خطأ: ليست منفية.'});
F('«بالله لا تقدّم مع الجهل» الجواب لا يؤكد لأنه:',{0:'خطأ: ليس سبب ترك التوكيد.',1:'خطأ: ليس أمرًا.'});
F('«والله لقد نجحتَ» تأكد الجملة بـ:',{0:'خطأ: سوف للمستقبل.'});
F('«تالله لأعملنّ الخير» أكد المضارع بـ:',{3:'خطأ: لن حرف نفي.'});
F('«الواو» في «والله»:',{0:'خطأ: الواو هنا ليست حالًا.',1:'خطأ: ليست استئنافًا.',3:'خطأ: ليست عطفًا.'});
F('«والله إن اجتهدتَ إنك لناجح» الجواب للـ:',{2:'خطأ: ليس حالًا.'});
F('فعل المدح:',{0:'خطأ: عسى فعل رجاء.',3:'خطأ: ليس فعل نفي.'});
F('«بئس الخلقُ الكذبُ» الكذب:',{0:'خطأ: ليست هيئة.'});
F('«نعمَ الرجلان المحمدان» الفعل:',{0:'خطأ: نعم فعل ماض جامد.',2:'خطأ: لا يثنى.',3:'خطأ: لا يجمع.'});
F('«نعمَ الصديقُ الكتابُ» (الصديق):',{0:'خطأ: فعل نعم لا ينصب مفعولًا.',1:'خطأ: ليس مبتدأ.',2:'خطأ: ليست هيئة.'});
F('«نعمَ خلقًا الصدقُ» الفاعل:',{0:'خطأ: ما ليست هنا.',3:'خطأ: من ليست هنا.'});
F('إعراب المخصوص «الكتابُ» في «نعم الصديق الكتابُ»:',{0:'خطأ: ليس نعتًا.',3:'خطأ: ليس مفعولًا.'});
F('فعل المدح بمعنى نعم:',{1:'خطأ: ليس فعل مدح.'});
F('«لا حبذا النفاق» للـ:',{0:'خطأ: ليس قسمًا.',3:'خطأ: ليس تعجبًا.'});
F('فاعل حبذا:',{3:'خطأ: الفعل لا يكون فاعلًا.'});
F('«حبذا الإخلاصُ» الإخلاص:',{2:'خطأ: ليس مفعولًا.',3:'خطأ: ليس حالًا.'});
F('«ذا» في حبذا:',{1:'خطأ: ليس مفعولًا.',2:'خطأ: ليس مبتدأ.'});
F('«الاستعمار ينهب الخيرات فبئسَ ما يصنعُ» المخصوص المحذوف:',{0:'خطأ: لا يناسب معنى الذم.',2:'خطأ: لا يناسب السياق.'});
F('«لا» في «لا حبّذا»:',{0:'خطأ: ليست جازمة.',2:'خطأ: ليست ناهية.',3:'خطأ: ليست ناسخة.'});
F('«ما أعظمَ محمدًا» (ما):',{1:'خطأ: ليست اسمًا موصولًا.',2:'خطأ: ليست استفهامًا.'});
F('«أعظمَ» في «ما أعظمَ محمدًا»:',{1:'خطأ: ليس مضارعًا.'});
F('«محمدًا» في «ما أعظمَ محمدًا»:',{2:'خطأ: ليس حالًا.'});
F('«أعظمْ بمحمد» الباء:',{0:'خطأ: ليست للاستعانة.',3:'خطأ: ليست للقسم.'});
F('التعجب من «أحمر» يكون بـ:',{1:'خطأ: «أحمر به» غير صحيح.'});
F('«يالَه من بطل شجاع» تعجب:',{0:'خطأ: ليس قسمًا.',1:'خطأ: ليس شرطًا.'});
F('«الصدقَ والأمانةَ» أسلوب:',{1:'خطأ: ليس قسمًا.',2:'خطأ: ليس شرطًا.'});
F('«الكذبَ الكذبَ» أسلوب:',{0:'خطأ: ليس تعجبًا.',3:'خطأ: ليس مدحًا.'});
F('تقدير الفعل المحذوف في الإغراء:',{0:'خطأ: أكرم لا يناسب.',1:'خطأ: أعطِ لا يناسب.'});
F('«الحقَّ الحقَّ» الثانية:',{0:'خطأ: ليست حالًا.',2:'خطأ: ليست نعتًا.',3:'خطأ: ليست بدلًا.'});
F('«إياكَ والنفاقَ» (إيا):',{0:'خطأ: ليس مبتدأ.',1:'خطأ: ليس حرفًا.',3:'خطأ: ليس فاعلًا.'});
F('الكاف في «إياك»:',{0:'خطأ: ليست مضافًا إليه.',2:'خطأ: ليست فاعلًا.',3:'خطأ: ليست مفعولًا.'});
F('«إياك الأسدَ» الأسد:',{2:'خطأ: ليس فاعلًا.',3:'خطأ: ليس مبتدأ.'});
F('حذف الفعل واجب إذا كان المغرى به:',{0:'خطأ: ليس شرطه المعرفة.',1:'خطأ: ليس مجرورًا.'});
F('«نحن بناتِ العرب» أسلوب:',{2:'خطأ: ليس تعجبًا.',3:'خطأ: ليس قسمًا.'});
F('الاختصاص غالبًا بعد ضمير:',{0:'خطأ: ليس للجمع فقط.',3:'خطأ: ليس للمثنى.'});
F('تقدير الفعل المحذوف في الاختصاص:',{3:'خطأ: أعجب للتعجب.'});
F('«بناتِ» في «نحن بناتِ العرب»:',{1:'خطأ: ليس فاعلًا.',2:'خطأ: ليس نعتًا.',3:'خطأ: ليس خبرًا.'});
F('«بكم معشرَ المعلمين» الضمير:',{0:'خطأ: يوجد ضمير.',3:'خطأ: الضمير للمخاطب.'});
F('المختص يكون:',{0:'خطأ: ليس حرفًا.',2:'خطأ: لا يكون نكرة.',3:'خطأ: ليس فعلًا.'});
F('«نحن أيها الشبابُ رجالُ المستقبل» (أيّ):',{0:'خطأ: ليس مجرورًا.',2:'خطأ: ليس فاعلًا.',3:'خطأ: ليس مبتدأ.'});
F('«الشبابُ» في المثال السابق:',{1:'خطأ: ليس مفعولًا.',2:'خطأ: ليس حالًا.',3:'خطأ: ليس خبرًا.'});
F('«أنا الطالبَ أحبُّ العلمَ» (الطالب):',{0:'خطأ: ليس فاعلًا.',2:'خطأ: ليس نعتًا.'});
F('جملة «أحبُّ العلمَ»:',{1:'خطأ: لها محل.',2:'خطأ: ليست حالًا.',3:'خطأ: ليست في محل جر.'});
F('«معشرَ» في «لنا معشرَ العرب مجدٌ»:',{2:'خطأ: ليس فاعلًا.'});
F('«لنا» في المثال:',{0:'خطأ: ليست حالًا.',1:'خطأ: ليست نعتًا.',2:'خطأ: ليست فاعلًا.'});
F('«مجدٌ»:',{2:'خطأ: ليس فاعلًا.',3:'خطأ: ليس مفعولًا.'});
F('«أيتها» في «بنا أيتها الأمهاتُ»:',{0:'خطأ: ليست مبتدأ.',3:'خطأ: ليست فاعلًا.'});
})();


;
/* ===== fx_ar3.js ===== */
(function(){const F=FIX;
F('«الأمهاتُ»:',{0:'خطأ: الحال تبين هيئة وتكون نكرة منصوبة، و«الأمهات» معرفة مرفوعة.',2:'خطأ: لا فعل متعد في الجملة ليكون له مفعول.',3:'خطأ: لا يوجد حرف جر أو مضاف قبلها.'});
F('«ها» في «أيتها»:',{1:'خطأ: الفاعل يكون بعد فعل، ولا فعل هنا.',2:'خطأ: لا فعل متعد، و«ها» هنا للتنبيه.'});
F('«ألم تقرأ الدرس؟» الجواب بالإثبات:',{1:'خطأ: «أجل» تصدق النفي ولا تنقضه؛ إثبات الفعل بعد سؤال منفي يكون بـ«بلى».'});
F('«ألم تقرأ الدرس؟» الجواب بالنفي:',{2:'خطأ: «هل» أداة استفهام وليست جوابًا.',3:'خطأ: «متى» اسم استفهام عن الزمان.'});
F('«أمحمدٌ رأيتَ أم عليًّا؟» الهمزة لـ:',{0:'خطأ: وجود «أم» المتصلة يدل على طلب تعيين أحد الأمرين لا الإثبات.',1:'خطأ: ليس في الجملة نفي.',2:'خطأ: الشرط يحتاج أداة كإن وفعلين.'});
F('«عمَّ يتساءلون؟» حذفت ألف (ما) لأن:',{0:'خطأ: النسب لا علاقة له بحذف ألف «ما» الاستفهامية.',1:'خطأ: لا جازم في الجملة.'});
F('«الأزهارُ ألوانُها جميلةٌ» جملة ألوانها جميلة:',{3:'خطأ: لا يوجد حرف جر ولا مضاف قبلها؛ هي خبر للمبتدأ فمحلها رفع.'});
F('«أصبحَ المطرُ يسقطُ» جملة يسقط:',{1:'خطأ: لا يوجد جار ولا مضاف قبلها، بل هي خبر «أصبح» المنصوب.'});
F('«جاء القطارُ يسرعُ» جملة يسرع:',{2:'خطأ: الرفع لجملة تقع خبرًا أو نحوه، وهي هنا هيئة للقطار فمحلها نصب.',3:'خطأ: لا يوجد جار ولا مضاف قبلها.'});
F('«قلنا: القدسُ عربيةٌ» الجملة بعد القول:',{0:'خطأ: الفعل «قلنا» تام وله فاعل، والجملة بعده هي المقول فتكون مفعولًا.',2:'خطأ: لا يوجد حرف جر ولا مضاف.'});
F('«زرتُ قريةً جوُّها جميلٌ» الجملة بعد قرية:',{1:'خطأ: تتبع المنعوت «قرية» وهو منصوب فمحلها نصب لا رفع.'});
F('«إن الشجر أوراقه خضراء» الجملة:',{1:'خطأ: النصب لخبر كان وأخواتها، أما خبر إن فمرفوع.',3:'خطأ: لا أداة جزم قبل الجملة.'});
F('«من تجتهد فالنجاح حليفها» جملة الجواب:',{0:'خطأ: جواب الشرط الجازم المقترن بالفاء محله جزم.',3:'خطأ: ليست خبرًا ولا فاعلًا.'});
F('«اعمل حيث تنفع الناس» جملة تنفع:',{2:'خطأ: «حيث» ظرف يضاف إلى الجملة بعده فمحلها جر.',3:'خطأ: ليست مبتدأ ولا خبرًا ولا فاعلًا.'});
F('جملة الصلة:',{1:'خطأ: الصلة لا تقع موقع المبتدأ أو الخبر.',2:'خطأ: ليست مفعولًا ولا خبرًا للنواسخ.',3:'خطأ: ليست مضافًا إليه.'});
F('«جاء الذي نجحَ» جملة نجح:',{0:'خطأ: الحال تبين هيئة صاحبها وتكون بعد معرفة بلا موصول.',1:'خطأ: النعت يتبع نكرة، و«الذي» معرفة.',3:'خطأ: الخبر لا يوجد هنا لأن الجملة فعلية.'});
F('الجملة التي في أول الكلام منقطعة عما قبلها:',{0:'خطأ: لا تقع حالًا لأنها لا تسبقها جملة.',1:'خطأ: لا تقع مفعولًا لأنها في أول الكلام.',3:'خطأ: لا يوجد مبتدأ قبلها.'});
F('«لو أنصفَ الناسُ لاستراحَ القاضي» جملة استراح:',{2:'خطأ: «لو» أداة شرط غير جازمة فلا يكون الجواب في محل جزم.',3:'خطأ: لا يوجد ما يحتاج إلى نصبها.'});
F('«من يعمل خيرًا يجد خيرًا» جملة يجد خيرًا:',{1:'خطأ: ليست مفعولًا لأنها جواب الشرط.',2:'خطأ: ليست خبرًا ولا فاعلًا.'});
F('«والله إنّ النصر حلوٌ» جملة إن النصر حلو:',{1:'خطأ: لا يوجد مبتدأ ليكون لها خبرًا.',2:'خطأ: لا منعوت قبلها.',3:'خطأ: لا يوجد صاحب حال قبلها.'});
F('«كان شوقي، رحمه الله، شاعرًا» جملة رحمه الله:',{0:'خطأ: النعت يتبع الاسم ولا يفصل بين العنصرين بجملة دعاء.',1:'خطأ: الخبر هو شاعرًا.',3:'خطأ: ليست حالًا فقد وردت للدعاء بين اسم كان وخبره.'});
F('«صهْ أي اسكتْ» جملة اسكت:',{1:'خطأ: لا موصول قبلها.',2:'خطأ: ليست خبرًا.',3:'خطأ: ليست حالًا فهي تفسر معنى «صه».'});
F('«ذهبتُ إلى المدرسة وجلستُ في الفصل» جملة جلست:',{0:'خطأ: جملة المعطوف عليها ابتدائية لا محل لها فلا محل للمعطوفة.',1:'خطأ: لا أداة جزم.',3:'خطأ: ليست خبرًا ولا فاعلًا.'});
F('حروف الميزان الصرفي:',{0:'خطأ: «نصر» كلمة وليست حروف الميزان.',2:'خطأ: ليست من الميزان.',3:'خطأ: «قمر» كلمة.'});
F('وزن «كتَبَ»:',{2:'خطأ: ليس على ميزان فعل بتضعيف.',3:'خطأ: «فعّل» فيه تضعيف وكتب ثلاثي مجرد.'});
F('وزن «علِم»:',{0:'خطأ: «أفعل» مزيد بالهمزة.',2:'خطأ: وزن عين الكلمة مكسورة.',3:'خطأ: حرف زائد.'});
F('وزن «دحرجَ»:',{2:'خطأ: «أفعل» ثلاثي مزيد.',3:'خطأ: «فاعل» ثلاثي.'});
F('وزن «قدّم»:',{1:'خطأ: «فعلل» رباعي بحروف أصلية.',2:'خطأ: «تفعّل» فيه زيادة تاء.',3:'خطأ: «أفعل» بزيادة همزة.'});
F('وزن «قِفْ»:',{0:'خطأ: «قِفْ» حذفت فاؤه فبقي عين ولام.',1:'خطأ: «أفعل» غير مناسبة.'});
F('كلمة جمعت حروف الزيادة:',{0:'خطأ: «دحرجتها» لا تحوي كل الحروف.',2:'خطأ: «فعلتموها» تحتوي أكثر حروف الأصل.',3:'خطأ: «كتبناها» ليست كذلك.'});
F('الرمز (ج) في المعجم للـ:',{0:'خطأ: الجزم لا يرمز له بج.',1:'خطأ: الجر لا يرمز له.',3:'خطأ: الجنس لا يرمز له.'});
F('الرمز (معرَّب) يدل على:',{0:'خطأ: ذاك الدخيل.',1:'خطأ: لا يدل على لفظ عربي أصيل.'});
F('«الأوكسجين» لفظ:',{0:'خطأ: ليس عربيًا أصيلًا.',1:'خطأ: ليس مجمعيًا.'});
F('أصل «قُلْ» عند الكشف:',{0:'خطأ: «قيل» صيغة مجهول.',2:'خطأ: لا يكشف عن ألف مبدلة.',3:'خطأ: «قل» صورة الأمر لا الجذر.'});
F('للبحث عن «عدّ» نفك الإدغام فتصير:',{0:'خطأ: لا يفك.',1:'خطأ: «عاد» غير مضعف.',2:'خطأ: «أعد» غير مناسب.'});
F('«كتبنَ» الفعل:',{0:'خطأ: لا تضعيف.',1:'خطأ: لا حرف علة وسط.',2:'خطأ: لا همز.'});
F('«حجَّ» مع تاء الفاعل:',{0:'خطأ: لا ألف مزيدة.',2:'خطأ: لا يبقى الإدغام مع تاء ساكنة.',3:'خطأ: لا يحذف أحد الحرفين.'});
F('«حجَّ» مع واو الجماعة:',{0:'خطأ: يفك الإدغام مع الضمير الساكن فقط.',1:'خطأ: حذف.',2:'خطأ: تاء زائدة.'});
F('«وعد» مع ألف الاثنين:',{0:'خطأ: لا تضعيف.',1:'خطأ: تاء تأنيث لا تناسب المذكر.',3:'خطأ: لا تحذف الفاء.'});
F('«قال» مع نا الفاعلين:',{1:'خطأ: لا تعود الواو.',2:'خطأ: لا تعود الياء.'});
F('«قال» مع واو الجماعة:',{1:'خطأ: لا تحذف الألف.',2:'خطأ: لا تقلب.',3:'خطأ: لا تقلب ياء.'});
F('«دعا» مع تاء الفاعل:',{0:'خطأ: لا تبقى الألف.',1:'خطأ: لا تحذف الواو.',3:'خطأ: لا تقلب ياء.'});
F('«سعى» مع تاء الفاعل:',{2:'خطأ: لا تبقى.',3:'خطأ: لا تحذف.'});
F('«أعطى» مع تاء الفاعل:',{0:'خطأ: ليست واوية.',1:'خطأ: لا تبقى.',2:'خطأ: لا تحذف.'});
F('«دعا» مع واو الجماعة:',{0:'خطأ: لا تبقى.',1:'خطأ: ليست ياء.',3:'خطأ: لا يضم.'});
F('«خشِيَ» مع واو الجماعة:',{0:'خطأ: لا يفتح.',1:'خطأ: لا تبقى.',2:'خطأ: لا يكسر.'});
F('«يدعو» مع ألف الاثنين:',{1:'خطأ: لا تحذف.',2:'خطأ: ليست ياء.',3:'خطأ: لا تتغير.'});
F('«يرجو» مع ياء المخاطبة:',{0:'خطأ: ليست بالفتح.',3:'خطأ: لا تبقى الواو.'});
F('«يسعى» مع ألف الاثنين:',{0:'خطأ: لا واو.',2:'خطأ: لا واو.',3:'خطأ: لا تحذف.'});
F('مصدر «علّم»:',{0:'خطأ: ليس على وزنه.',1:'خطأ: ليست مصدرًا.'});
F('مصدر «دحرج»:',{1:'خطأ: ليس على وزن.',2:'خطأ: لا يصلح.',3:'خطأ: لا يصلح.'});
F('مصدر «انتصر»:',{0:'خطأ: ليس على وزن.',1:'خطأ: غير مسموع.'});
F('مصدر «استقام»:',{0:'خطأ: فعل.',1:'خطأ: لا يصح.',2:'خطأ: مصدر قام.'});
F('مصدر «استدعى»:',{1:'خطأ: لا يصح.',2:'خطأ: لا يصح.',3:'خطأ: لا يصح.'});
F('«صبرًا على الجهاد» المصدر ناب عن:',{1:'خطأ: ليس ماضيًا.',2:'خطأ: ليس مضارعًا.',3:'خطأ: ليس اسم فاعل.'});
F('مصدر «ربّى»:',{0:'خطأ: لا يصح.',1:'خطأ: لا يصح.',3:'خطأ: لا يصح.'});
F('«مَدخَل» مصدر:',{0:'خطأ: ليس بياء النسبة.',1:'خطأ: ليس مرة.',2:'خطأ: ليس هيئة.'});
F('«الإنسانية» مصدر:',{1:'خطأ: ليس ميميًا.',2:'خطأ: ليس مؤولًا.',3:'خطأ: ليس مرة.'});
F('«كبّرتُ تكبيرةً» اسم:',{1:'خطأ: ليس هيئة.',2:'خطأ: ليس صناعيًا.',3:'خطأ: ليس ميميًا.'});
F('«عرفت أنك مخلص» المصدر المؤول يقدّر:',{1:'خطأ: لا يصح.',2:'خطأ: فعل.',3:'خطأ: لا يصح.'});
})();


;
/* ===== fx_ar4.js ===== */
(function(){const F=FIX;
F('حروف الميزان الصرفي:',{0:'خطأ: «نصر» فعل ثلاثي يوزن بغيره، وليس هو حروف الميزان؛ الميزان هو «ف ع ل».',2:'خطأ: «قمر» اسم يوزن بـ«فعل»، وليس هو حروف الميزان.',3:'خطأ: «قمر» اسم يوزن بـ«فعل»، وليس هو حروف الميزان.'});
F('وزن «كتَبَ»:',{2:'خطأ: «أفعل» فيه همزة زائدة في أوله، ولا همزة في «كتب».',3:'خطأ: «فعّل» يعني تضعيف العين، وفي «كتب» لا تضعيف فهو ثلاثي مجرد.'});
F('وزن «علِم»:',{0:'خطأ: «أفعل» فيه همزة زائدة، ولا زيادة في «علم».',2:'خطأ: «فاعل» فيه ألف بعد الفاء، ولا ألف في «علم».',3:'خطأ: «فعّل» فيه عين مشددة، وفي «علم» عين واحدة مكسورة.'});
F('وزن «دحرجَ»:',{2:'خطأ: «أفعل» وزن ثلاثي مزيد بالهمزة، و«دحرج» أربعة أحرف أصلية.',3:'خطأ: «فاعل» وزن ثلاثي، و«دحرج» رباعي (د ح ر ج) فوزنه فعلل.'});
F('وزن «قدّم»:',{1:'خطأ: «فعلل» للرباعي، و«قدّم» ثلاثي (ق د م) والدال المشددة تُوزن بحرفين: فعّل.',2:'خطأ: «تفعّل» فيه تاء زائدة في أوله، ولا تاء في «قدّم».',3:'خطأ: «أفعل» فيه همزة زائدة في أوله، ولا همزة في «قدّم».'});
F('وزن «قِفْ»:',{0:'خطأ: الفاء حذفت من «وقف» في الأمر فلا نبقيها في الوزن، والباقي عين ولام: عِلْ.',1:'خطأ: «أفعل» فيه همزة ولام، و«قِفْ» حرفان فقط بعد حذف الفاء.'});
F('كلمة جمعت حروف الزيادة:',{0:'خطأ: «دحرجتها» أحرفها أصلية في أغلبها (دحرج) وفيها التاء والهاء والألف فقط من حروف الزيادة.',2:'خطأ: «فعلتموها» جمعت أحرف الميزان وبعض الزيادة، لا الحروف العشرة كلها.',3:'خطأ: «كتبناها» فيها كتب أصلية، فلم تجمع حروف الزيادة العشرة.'});
F('الرمز (ج) في المعجم للـ:',{0:'خطأ: الجزم حالة إعرابية لا يرمز لها بحرف في المعجم.',1:'خطأ: الجر حالة إعرابية لا يرمز لها بـ(ج) في المعجم.',3:'خطأ: الجنس ليس مما يرمز له المعجم بـ(ج)، والرمز للجمع.'});
F('الرمز (معرَّب) يدل على:',{0:'خطأ: العربي الأصيل لا يوصف بمعرب؛ المعرب لفظ أجنبي استعمله العرب وغيروه.',1:'خطأ: العربي لا يحتاج إلى رمز، فالمعرب أصله أجنبي.'});
F('«الأوكسجين» لفظ:',{0:'خطأ: «الأوكسجين» ليس عربي الأصل، إنما أخذ من لغة أجنبية.',1:'خطأ: اللفظ المجمعي هو ما وضعه مجمع اللغة العربية لمعنى جديد، و«أوكسجين» دخل كما نطقته اللغات الأجنبية.'});
F('أصل «قُلْ» عند الكشف:',{0:'خطأ: «قيل» صيغة مبنية للمجهول، والمعجم يرتب الكلمة بجذرها قول.',2:'خطأ: «قل» صورة الأمر بعد حذف حرف العلة، أما الجذر فيرجع إلى الأصل «قول».',3:'خطأ: «قل» صورة الأمر بعد حذف حرف العلة، أما الجذر فيرجع إلى الأصل «قول».'});
F('للبحث عن «عدّ» نفك الإدغام فتصير:',{0:'خطأ: «عدّ» هي الصورة المدغمة التي نريد فكها.',1:'خطأ: «عاد» فعل أجوف أصله عود، لا علاقة له بفك إدغام «عدّ».',2:'خطأ: «أعد» فعل مزيد بالهمزة، ولا يخرج من فك الإدغام.'});
F('«كتبنَ» الفعل:',{0:'خطأ: المضعف ما كان عينه ولامه من جنس واحد، وليس في كتب ذلك.',1:'خطأ: الأجوف ما كانت عينه حرف علة، وعين «كتب» تاء.',2:'خطأ: المهموز ما كان أحد أصوله همزة، ولا همز في ك ت ب.'});
F('«حجَّ» مع تاء الفاعل:',{0:'خطأ: «حاجتُ» تدخل ألفًا على وزن فاعل، وليست إسناد «حج» إلى التاء.',2:'خطأ: التاء ساكنة فلا يجتمع معها حرف مشدد، فيفك الإدغام: حجَجتُ.',3:'خطأ: حذف أحد الجيمين يغير الجذر، والصحيح فك الإدغام لأن ضمير الرفع المتحرك اتصل بالفعل.'});
F('«حجَّ» مع واو الجماعة:',{0:'خطأ: فك الإدغام يكون مع ضمير رفع متحرك كالتاء ونا، أما واو الجماعة فيبقى معها الإدغام.',1:'خطأ: حذف أحد الجيمين يفسد الجذر، والإدغام باق مع واو الجماعة.',2:'خطأ: التاء ليست من واو الجماعة، وتزاد مع التأنيث.'});
F('«وعد» مع ألف الاثنين:',{0:'خطأ: لا يضعف الفعل عند إسناده إلى ألف الاثنين.',1:'خطأ: «وعدتا» للمؤنثتين، والمطلوب المذكران: وعدا.',3:'خطأ: حذف الواو يكون في المضارع والأمر، أما الماضي مع الألف فتبقى الواو.'});
F('«قال» مع نا الفاعلين:',{1:'خطأ: الواو لا تعود لأن العين تحذف مع الضمير الساكن، والحركة التي تدل عليها هي ضمة الفعل.',2:'خطأ: الياء لا تعود لأن قال أجوف واوي، فأصله قول.'});
F('«قال» مع واو الجماعة:',{1:'خطأ: لا تحذف الألف مع واو الجماعة؛ الحذف يكون مع الضمير الساكن المتحرك.',2:'خطأ: «قولوا» صيغة الأمر، وليست ماضي مع الواو.',3:'خطأ: «قيلوا» صيغة غير مسموعة، وأصل قال واوي لا يائي.'});
F('«دعا» مع تاء الفاعل:',{0:'خطأ: الألف المنقلبة عن واو ترد إلى أصلها عند اتصال تاء الفاعل: دعوتُ.',1:'خطأ: لا تحذف لام الفعل لأن الألف ترد إلى أصلها الواوي.',3:'خطأ: «دعا» أصلها دعو، فترد واوًا لا ياء.'});
F('«سعى» مع تاء الفاعل:',{2:'خطأ: الألف المقصورة ترد إلى أصلها عند اتصال التاء.',3:'خطأ: لا تحذف الألف هنا، بل ترد إلى أصلها الياء: سعيتُ.'});
F('«أعطى» مع تاء الفاعل:',{0:'خطأ: «أعطى» أصلها ياء (أعطيت)، لا واو.',1:'خطأ: الألف ترد إلى أصلها عند اتصال التاء.',2:'خطأ: لا تحذف الألف هنا، بل ترد إلى أصلها الياء.'});
F('«دعا» مع واو الجماعة:',{0:'خطأ: الألف تحذف عند اتصال واو الجماعة ويبقى الفتح قبلها.',1:'خطأ: أصل «دعا» الواو وليس الياء.',3:'خطأ: ضم ما قبل الواو يكون في المضارع، وهنا يبقى الفتح: دعَوا.'});
F('«خشِيَ» مع واو الجماعة:',{0:'خطأ: ما قبل الواو يكون مضمومًا ليناسب الواو، لا مفتوحًا.',1:'خطأ: تحذف الياء ويضم ما قبل الواو، فلا تبقى «خشيوا».',2:'خطأ: الكسر لا يناسب الواو، فيضم ما قبلها.'});
F('«يدعو» مع ألف الاثنين:',{1:'خطأ: لا تحذف الواو مع ألف الاثنين، فهي لام الفعل.',2:'خطأ: لا تقلب الواو ياء في هذا الموضع، لأن المضارع المرفوع يبقي الواو.',3:'خطأ: لا تبقى الصيغة كما هي؛ لا بد من ألف التثنية ونون الرفع.'});
F('«يرجو» مع ياء المخاطبة:',{0:'خطأ: الحركة التي تبنى عليها هي الكسرة لا الفتح، فتصير ترجِين.',3:'خطأ: لا تبقى الواو مع ياء المخاطبة؛ تحذف ويكسر ما قبل الياء.'});
F('«يسعى» مع ألف الاثنين:',{0:'خطأ: ألف يسعى أصلها ياء فتعود ياءً لا واوًا.',2:'خطأ: أصل الألف في سعى ياء، فلا تقلب واوًا.',3:'خطأ: لا تحذف الألف هنا بل ترد إلى أصلها فتصير يسعيان.'});
F('مصدر «علّم»:',{0:'خطأ: «علام» ليست مصدرًا مسموعًا لفعل «علّم» الذي مصدره على تفعيل.',1:'خطأ: «معلمة» ليست مصدرًا، وفعل «فعّل» يصاغ مصدره على التفعيل.'});
F('مصدر «دحرج»:',{1:'خطأ: «دحراج» غير مسموعة، والرباعي المجرد مصدره فعللة.',2:'خطأ: «تدحريج» غير مسموعة لفعل مجرد رباعي.',3:'خطأ: «إدحارج» ليست مصدرًا للرباعي المجرد.'});
F('مصدر «انتصر»:',{0:'خطأ: «تنصير» على وزن تفعيل مصدر فعل مضعف مثل نصّر.',1:'خطأ: «انتصارة» غير مسموعة، والمصدر انتصار.'});
F('مصدر «استقام»:',{0:'خطأ: «استقام» هو الفعل نفسه وليس المصدر.',1:'خطأ: «استيقام» غير صحيحة لأن الألف تحذف وتعوض تاء.',2:'خطأ: «قيام» مصدر قام لا استقام.'});
F('مصدر «استدعى»:',{1:'خطأ: «استدعاية» غير مسموعة؛ مصدر استفعل الناقص هو استفعال مع قلب الياء همزة: استدعاء.',2:'خطأ: «استدعو» ليست صيغة مصدر.',3:'خطأ: «استداع» ناقصة الهمزة، والمصدر استدعاء.'});
F('«صبرًا على الجهاد» المصدر ناب عن:',{1:'خطأ: لا يدل على حدوث في الماضي، بل يطلب الصبر.',2:'خطأ: الأمر يطلب الفعل، وهو هنا يطلب صبرًا لا مضارعًا مرفوعًا.',3:'خطأ: لا يوجد فاعل موصوف بالصبر، بل طلب.'});
F('مصدر «ربّى»:',{0:'خطأ: «ربّاء» غير مسموعة، وفعل «فعّل» الناقص مصدره تفعلة.',1:'خطأ: «تربيل» ليست مصدرًا.',3:'خطأ: «تربّي» فعل مضارع وليس مصدرًا.'});
F('«مَدخَل» مصدر:',{0:'خطأ: الصناعي ينتهي بياء مشددة وتاء مربوطة، وليس «مدخل».',1:'خطأ: المرة على وزن فعلة، وليس مَفعَل.',2:'خطأ: الهيئة على وزن فِعلة، وليس مَفعَل.'});
F('«الإنسانية» مصدر:',{1:'خطأ: الميمي يبدأ بميم زائدة، ولا ميم في «إنسانية».',2:'خطأ: المؤول يتكون من حرف مصدري وفعل، وليس كلمة مفردة.',3:'خطأ: المرة تدل على حدوث الفعل مرة واحدة، وهنا نسبة.'});
F('«كبّرتُ تكبيرةً» اسم:',{1:'خطأ: الهيئة تبين كيفية الفعل مثل الجِلسة، وهنا العدد مرة واحدة.',2:'خطأ: الصناعي ينتهي بياء النسبة والتاء.',3:'خطأ: الميمي يبدأ بميم زائدة.'});
F('«عرفت أنك مخلص» المصدر المؤول يقدّر:',{1:'خطأ: «مخلصك» اسم فاعل مضاف، وليس مصدرًا.',2:'خطأ: «أن تخلص» هو التركيب الذي يؤول إلى مصدر، وليس هو المصدر.',3:'خطأ: «عرفانك» مصدر الفعل الأول، أما التقدير فمن «أنّ» والخبر.'});
})();


;
/* ===== fx_ar5.js ===== */
(function(){const F=FIX;
F('إعراب «أن تصوموا» في ﴿وأن تصوموا خير لكم﴾:',{0:'خطأ: لا يوجد حرف جر ولا مضاف قبله، والمصدر المؤول هنا يبتدأ به الكلام ثم يأتي الخبر «خير».',1:'خطأ: الفاعل يأتي بعد فعل، ولا فعل قبل «أن تصوموا» هنا، بل بعده خبر.',3:'خطأ: النصب يحتاج فعلًا متعديًا أو ناسخًا، والمؤول هنا هو المبتدأ فمحله رفع.'});
F('«أعجبت بما صنعت» المؤول في محل:',{0:'خطأ: «أعجب» فعل لازم يتعدى بالباء، فلا ينصب مفعولًا مباشرًا.',1:'خطأ: الخبر يقتضي مبتدأ، ولا مبتدأ هنا.',3:'خطأ: الرفع للفاعل أو المبتدأ، والمؤول مسبوق بحرف الجر الباء فمحله جر.'});
F('اسم الفاعل من «قال»:',{0:'خطأ: «قايل» بالياء غير مسموعة؛ العين الأصلية (الواو) تقلب همزة فتصير قائل.',3:'خطأ: «قالل» لا تصح لأن العين المعتلة تقلب همزة ولا تبقى لامًا مضاعفة.'});
F('اسم الفاعل من «انتصر»:',{1:'خطأ: اسم الفاعل من غير الثلاثي يبدأ بميم مضمومة ويكسر ما قبل آخره، وهذه الصيغة تحذف التاء فتخرج عن الوزن (منتصِر).'});
F('اسم المفعول من «نُصر»:',{0:'خطأ: «منصِر» بكسر الصاد صيغة اسم فاعل، وليست اسم مفعول لأن الثلاثي يأتي على وزن مفعول.'});
F('اسم المفعول من «بيع»:',{1:'خطأ: «مبوع» تحافظ على الواو دون وجه، والصواب مبيع لأن الأجوف اليائي تحذف فيه الواو ويبقى حرف العلة الياء.',3:'خطأ: «مبيوع» تكرر حرف العلة في موضعين، والقياس يحذف واو مفعول فتبقى الياء.'});
F('اسم المفعول من «استخرج»:',{2:'خطأ: «مخرَج» اسم مفعول من «أخرج»، أما «استخرج» ففيها سين وتاء زائدتان.',3:'خطأ: «مخروج» صيغة غير مسموعة لأن «استخرج» مزيد يصاغ منه على وزن مضارعه مع ميم مفتوحة.'});
F('«رأيُه» في «هذا رجل محترم رأيه»:',{0:'خطأ: اسم المفعول «محترم» مبني للمجهول فلا ينصب مفعولًا به لما بعده.',1:'خطأ: لا يوجد خبر مكمل للجملة بعد «رأيه»، بل هي مرفوعة بعد الصفة.'});
F('الصفة المشبهة تدل على:',{0:'خطأ: الصفة المشبهة تدل على صفة ثابتة، أما الحدوث والتجدد فمن اسم الفاعل.',1:'خطأ: الآلة اسم يصاغ لما يعالج به الفعل مثل مفتاح.',3:'خطأ: المكان يصاغ منه اسم المكان لا الصفة المشبهة.'});
F('مؤنث «أزرق»:',{0:'خطأ: «زرقة» اسم للون وليس مؤنث صفة.',1:'خطأ: «زرقى» وزن مؤنث «أفعل» التفضيل أو «فعلان»، لا ألوان.',2:'خطأ: «مزرقة» اسم مفعول من ازرق.'});
F('مؤنث «عطشان»:',{0:'خطأ: «عطشاء» مؤنث أفعل للألوان والعيوب، وعطشان على فعلان فمؤنثه فعلى.',1:'خطأ: «عاطشة» اسم فاعل وليست مؤنث الصفة.',3:'خطأ: «عطشانة» غير مسموعة لأن وزن فعلان الذي مؤنثه فعلى لا تلحقه التاء.'});
F('«فرِح» وزنها وهي صفة مشبهة:',{0:'خطأ: «فاعل» وزن اسم فاعل وفيه ألف بعد الفاء.',1:'خطأ: «فعول» وزن مبالغة، ولا واو في «فرح».',2:'خطأ: «أفعل» فيه همزة زائدة، ولا همزة في فرح.'});
F('«الجندي شجاعُ القلبِ» القلب:',{0:'خطأ: التمييز نكرة منصوبة، و«القلب» معرفة مجرورة.',1:'خطأ: الصفة المشبهة المضافة تجر ما بعدها بالإضافة أحيانًا فلا ينصب مفعولًا.',3:'خطأ: الفاعل مرفوع، و«القلب» مجرور.'});
F('«زارني صديق عظيم خلقًا» «خلقًا»:',{0:'خطأ: الفاعل مرفوع وهو «صديق»، و«خلقًا» منصوب.',1:'خطأ: «عظيم» صفة لا تنصب مفعولًا به، والنصب فيه لتمييز النسبة.',2:'خطأ: الحال تبين هيئة، و«خلقًا» يزيل إبهام نسبة العظمة إلى الصديق.'});
F('مؤنث اسم التفضيل «أكبر»:',{0:'خطأ: لا تلحق التاء مؤنث أفعل التفضيل.',2:'خطأ: «كبيرة» صفة مشبهة وليست مؤنث التفضيل.',3:'خطأ: «كبراء» غير مسموعة؛ مؤنث أفعل التفضيل على فعلى.'});
F('اسم المفعول «ممنوح» من فعل متعد لاثنين ينصب:',{0:'خطأ: الحال تبين الهيئة وتأتي نكرة بعد تمام الجملة.',1:'خطأ: التمييز يزيل إبهام مقدار أو نسبة.',3:'خطأ: الفاعل يرفع، واسم المفعول ينوب عنه نائب الفاعل لا فاعلًا.'});
F('«هاتان الزهرتان أجمل من غيرهما» اسم التفضيل هنا:',{1:'خطأ: المقترن بأل لا يأتي بعده «من».',2:'خطأ: ليس مضافًا إلى شيء بعده، فقد جاء بعده حرف الجر «من».',3:'خطأ: ليس مضافًا لأن «من» تفصل بينه وبين «غيرهما».'});
F('المكافحون أحسن ...:',{0:'خطأ: «رجلين» مثنى، والمكافحون جمع.',1:'خطأ: اسم التفضيل المضاف إلى المعرفة يطابق، أما هنا فالمطلوب نكرة بعده بلا أل.',3:'خطأ: «رجل» مفرد لا يطابق الجمع.'});
F('«الدم أشد حمرة من الورد» «حمرة»:',{0:'خطأ: الفاعل مرفوع وهو غير موجود هنا.',1:'خطأ: لا فعل ينصب مفعولًا.',3:'خطأ: الحال تبين الهيئة، و«حمرة» تزيل إبهام نسبة الشدة.'});
F('اسم المكان من «لعب»:',{1:'خطأ: «لعبة» اسم مرة أو هيئة، ليست مكانًا.',3:'خطأ: اسم المكان من الثلاثي الذي مضارعه مفتوح العين يصاغ على مفعَل بفتح العين، فالصواب ملعَب.'});
F('اسم المكان من «نزل»:',{0:'خطأ: «منزول» اسم مفعول.',2:'خطأ: مضارع «نزل» ينزِل بكسر العين، فاسم المكان منه على مفعِل بكسر العين (منزِل)، لا بفتحها.'});
F('«الصباح مطلع الشمس» مطلع اسم:',{0:'خطأ: الفاعل يدل على من فعل الفعل، و«مطلع» وقت.',3:'خطأ: الآلة تدل على ما يعمل به، و«مطلع» وقت.'});
F('«مِفتاح» اسم:',{1:'خطأ: المكان يبدأ بميم مفتوحة غالبًا، و«مفتاح» بكسر الميم لأنه آلة.',2:'خطأ: الزمان يدل على وقت الحدث.',3:'خطأ: المصدر الميمي على وزن مَفعَل لا مفعال.'});
F('اسم الآلة يصاغ من الفعل:',{1:'خطأ: لا يصاغ قياسًا من الرباعي.',2:'خطأ: لا يصاغ قياسًا من الخماسي.',3:'خطأ: لا يصاغ من أي فعل، إنما من الثلاثي المتعدي.'});
F('أجاز المجمع اللغوي صياغة:',{1:'خطأ: «مقام» و«منام» اسما مكان، وليسا من أسماء الآلة المجازة.',2:'خطأ: «قاعد» و«قائم» اسما فاعل.'});
F('«حاسوب» على وزن:',{0:'خطأ: «فعالة» وزن كتابة، ولا تاء في «حاسوب».',1:'خطأ: «فاعلة» فيه تاء مربوطة.',3:'خطأ: «مفعال» فيه ميم زائدة في أوله، وحاسوب على فاعول.'});
F('فعل «مِنشار»:',{0:'خطأ: «انتشر» فعل مزيد، والآلة تؤخذ من الثلاثي المتعدي نشر.',1:'خطأ: «نشّر» مضعف العين، والمنشار من نشر المجرد.',3:'خطأ: «أنشر» مزيد بالهمزة.'});
F('«منخل» وفعلها نخل وهي:',{0:'خطأ: «منخل» آلة لا مكان.',2:'خطأ: لو كانت قياسية لجاءت على مفعل، لكنها سماعية.',3:'خطأ: المصدر الميمي يدل على الحدث لا الأداة.'});
F('همزة «انتصار» همزة:',{0:'خطأ: القطع تثبت في الدرج، وهمزة انتصار تسقط عند وصل الكلام.',1:'خطأ: الأصلية من أصول الكلمة، وهذه زائدة في أول مصدر الخماسي.',2:'خطأ: همزة القطع لا تسقط، وهذه تسقط.'});
F('همزة «أكرم»:',{0:'خطأ: ماضي الرباعي همزته قطع لأنها لا تسقط.',1:'خطأ: همزة «أكرم» موجودة وتنطق.',3:'خطأ: ماضي الرباعي همزته قطع لا وصل.'});
F('همزة «اكتب» (أمر):',{0:'خطأ: تكسر إذا كان ثالث الفعل مفتوحًا أو مكسورًا، وفي «اكتب» الثالث مضموم (يكتُب) فتضم.',1:'خطأ: لا تفتح همزة وصل الأمر في الأفعال، وإنما تفتح في أل.',3:'خطأ: همزة أمر الثلاثي همزة وصل تسقط في الدرج.'});
F('همزة «ابن»:',{0:'خطأ: تسقط في الدرج فهي وصل.',1:'خطأ: ليست أصلية لأن الأصل بنو.',2:'خطأ: ليست ممدودة.'});
F('همزة «أكتب» (مضارع المتكلم):',{0:'خطأ: همزة المضارع علامة المتكلم لا تسقط فهي قطع.',2:'خطأ: لا تسقط في الدرج.',3:'خطأ: لا تسقط فهي قطع.'});
F('همزة «أل»:',{0:'خطأ: همزة أل تسقط في الدرج فهي وصل.',2:'خطأ: همزة أل وصل لأنها تسقط.',3:'خطأ: همزة أل تفتح لا تكسر.'});
F('«استُشير» همزة الوصل فيها:',{0:'خطأ: همزة «استشير» وصل تسقط في الدرج.',2:'خطأ: تضم إذا كان ثالث الفعل مضمومًا في الأفعال المبنية للمجهول.',3:'خطأ: الكسر في المبني للمعلوم، وفي المجهول تتبع ضم الثالث.'});
F('توضع الفاصلة المنقوطة بين جملتين:',{0:'خطأ: التشابه لا يوجب علامة الفاصلة المنقوطة.'});
F('الجملة الاعتراضية توضع بين:',{0:'خطأ: الفاصلة المنقوطة تفصل جملتين متصلتين بسببية.',2:'خطأ: النقطتان تأتيان قبل القول أو التفصيل.',3:'خطأ: لا يوجد هذا الاختيار.'});
F('«قال المعلم: اجتهد» العلامة بعد المعلم:',{1:'خطأ: الفاصلة تفصل جملتين قصيرتين لا القول.',2:'خطأ: النقطة تنهي الجملة.',3:'خطأ: الشرطة تأتي في الحوار أو الاعتراض.'});
F('من يملك هدفًا ولا يعمل له في رأي الكاتب:',{1:'خطأ: الكاتب لا يصفه مفكرًا فهو لا يعمل.',2:'خطأ: ليس حرًا لأنه لا يتحرك نحو هدفه.'});
F('كاتب النص:',{0:'خطأ: ليس أحمد أمين.',2:'خطأ: ليس طه حسين.',3:'خطأ: ليس العقاد.'});
F('يشبه الكاتب التزام الكاتب بقواعد اللغة بـ:',{1:'خطأ: القاضي يحكم لا يلتزم قواعد لعبة.',2:'خطأ: الجندي يطيع.',3:'خطأ: التلميذ يحفظ.'});
F('الغرض من أمثلة الحجر والمداد والحديد:',{0:'خطأ: لا تمدح الصناعة.',1:'خطأ: لا تذم الماضي.',3:'خطأ: لا تصف الطبيعة.'});
F('ينتقد الكاتب اهتمامنا بـ:',{0:'خطأ: لم ينتقد نظافة المدارس.',1:'خطأ: لم ينتقد القانون.',2:'خطأ: لم ينتقد الأهداف.'});
F('العلاقة بين الفرد والمجموع في النص:',{0:'خطأ: ليست انفصالًا.',1:'خطأ: ليست خضوعًا كاملًا.',3:'خطأ: ليست صراعًا دائمًا.'});
F('المعيار الذي يختاره الكاتب لكل موقف:',{1:'خطأ: ليس ما يريده الحاكم.',2:'خطأ: ليس ما يفعله الآخرون.',3:'خطأ: ليس توفير المال.'});
F('ولد البيروني في:',{0:'خطأ: ليس في دمشق.',2:'خطأ: ليس في القاهرة.',3:'خطأ: ليس في بغداد.'});
F('أهدى البيروني السلطان مسعود:',{0:'خطأ: «تحقيق ما للهند» كتاب آخر.',2:'خطأ: «الآثار الباقية» كتاب آخر.',3:'خطأ: «الصيدلة» كتاب آخر.'});
F('أمضى البيروني في الهند نحو:',{0:'خطأ: ليست ستين.',2:'خطأ: ليست عشر.',3:'خطأ: ليست ثلاث.'});
F('موقفه من نقود السلطان:',{0:'خطأ: لم يوزعها.',1:'خطأ: لم يطلب.',3:'خطأ: لم يقبلها.'});
F('ثلاثة علماء سطعوا في الحضارة العلمية:',{0:'خطأ: ليست هذه الثلاثة.',1:'خطأ: ليست هذه الثلاثة.',2:'خطأ: ليست هذه الثلاثة.'});
F('على ماذا تدل عبقرية البيروني في فنون كثيرة؟',{0:'خطأ: تنوع فنونه ينفي التخصص الواحد.',1:'خطأ: لا يقتصر على الشعر.',2:'خطأ: لم يقتصر على الترجمة.'});
F('سبب إنكار بعض المؤرخين الأجانب لفضل علماء العرب:',{0:'خطأ: بعد الزمن لا يفسر الإنكار.',2:'خطأ: إنتاجهم كثير.',3:'خطأ: اللغة ليست السبب.'});
F('معنى «أورسالم»:',{0:'خطأ: ليست العدل فقط.',2:'خطأ: ليست بيت الله.',3:'خطأ: ليست أرض الميعاد.'});
F('أنشأ القدس:',{1:'خطأ: ليس الرومان.',2:'خطأ: ليس الصليبيون.',3:'خطأ: ليس الفرس.'});
F('أعطى أهل إيلياء الأمان:',{0:'خطأ: ليس عبد الملك.',1:'خطأ: ليس نور الدين.',3:'خطأ: ليس صلاح الدين.'});
F('سبب صلاة عمر خارج كنيسة القيامة:',{0:'خطأ: ليس ضيق المكان.',1:'خطأ: ليس كراهية.',2:'خطأ: ليس نصيحة الجنود.'});
F('بنى قبة الصخرة:',{0:'خطأ: ليس نور الدين.',2:'خطأ: ليس عمر.',3:'خطأ: ليس عمر.'});
F('المعركة التي مهدت لتحرير القدس:',{0:'خطأ: اليرموك للشام.',2:'خطأ: عين جالوت ضد المغول.',3:'خطأ: القادسية للعراق.'});
F('اختار صلاح الدين فتح مدن الساحل أولًا لأنه:',{1:'خطأ: ليس حبًا للبحر.',2:'خطأ: كان يعرف الطريق.',3:'خطأ: ليس نصيحة الخليفة.'});
F('ما يدل على تسامح الإسلام في النص:',{1:'خطأ: الهدم ينافي التسامح.',2:'خطأ: الطرد ينافي التسامح.',3:'خطأ: المنع ينافي التسامح.'});
F('مفهوم العلم في الإسلام:',{2:'خطأ: لا يقتصر على المادي.',3:'خطأ: لا يقتصر على اللغة.'});
F('قال الرسول ﷺ:',{0:'خطأ: لا يقول هذا.',1:'خطأ: ليست عبارة النص.',2:'خطأ: ليست عبارة النص.'});
F('العالم الأصغر هو:',{2:'خطأ: الكواكب من العالم الأكبر.',3:'خطأ: المجرات من العالم الأكبر.'});
F('فرض الكفاية:',{2:'خطأ: ليس مستحبًا.',3:'خطأ: ليس محرمًا.'});
})();


;
/* ===== fx_ar6.js ===== */
(function(){const F=FIX;
F('ولد البيروني في:',{1:'خطأ: القاهرة لم تكن موطن البيروني؛ ولد بضواحي خوارزم سنة 362هـ.',2:'خطأ: بغداد من مراكز العلم في عصره، لكنه لم يولد فيها، فمولده في خوارزم.',3:'خطأ: دمشق لا صلة لها بمولده، فهو خوارزمي المولد.'});
F('أهدى البيروني السلطان مسعود:',{1:'خطأ: «الآثار الباقية عن القرون الخالية» كتاب في التاريخ والحضارات، أما المهدى لمسعود ففي الفلك.',2:'خطأ: كتاب الصيدلة في المادة الطبية، وليس هو الكتاب الذي أهداه للسلطان.',3:'خطأ: «تحقيق ما للهند» ألفه بعد دراسة الهند، أما الإهداء لمسعود فكان كتابًا فلكيًا بعد عودته.'});
F('أمضى البيروني في الهند نحو:',{1:'خطأ: عشر سنوات لا تكفي لدراسة أحوال الهند وعلومها وعاداتها كما فعل؛ المدة نحو أربعين عامًا.',2:'خطأ: ثلاث سنوات أقل بكثير مما ذكر النص.',3:'خطأ: ستون عامًا أطول مما ذكر النص، وهو توفي سنة 440هـ بعد مولده سنة 362هـ.'});
F('موقفه من نقود السلطان:',{1:'خطأ: لو قبلها فرحًا لتناقض مع صفة الزهد في المال والسلطان.',2:'خطأ: النص لا يذكر توزيعًا على التلاميذ، بل ردّ الجمال المحملة بالفضة.',3:'خطأ: طلب المزيد ينافي زهده وعلوه عن الصغائر.'});
F('ثلاثة علماء سطعوا في الحضارة العلمية:',{0:'خطأ: الرازي والخوارزمي والكندي علماء كبار، لكن النص يخص ابن سينا وابن الهيثم والبيروني من منتصف القرن الرابع إلى الخامس الهجري.',1:'خطأ: ابن رشد والفارابي وابن خلدون ليسوا الثلاثة المقصودين في النص.',2:'خطأ: جابر والبتاني والزهراوي ليسوا الثلاثة الذين ذكرهم الكاتب.'});
F('على ماذا تدل عبقرية البيروني في فنون كثيرة؟',{0:'خطأ: النص يذكر تميزه في التاريخ والجيولوجيا والرياضيات والفلك، فهو موسوعي لا متخصص في فرع واحد.',1:'خطأ: لم تقتصر عبقريته على الشعر، بل شملت العلوم الطبيعية والرياضية.',2:'خطأ: لم يكن مترجمًا فقط، بل ألف كتبًا أصيلة كالقانون المسعودي.'});
F('سبب إنكار بعض المؤرخين الأجانب لفضل علماء العرب:',{0:'خطأ: لا يرد الكاتب الإنكار إلى بعد الزمن، بل يرده إلى الحقد والتعصب.',2:'خطأ: إنتاج العلماء العرب كان غزيرًا، ولذا لا تصح قلة الإنتاج سببًا.',3:'خطأ: لغة العلماء لم تمنع الاعتراف بهم، فالنص يرجع الأمر إلى الحقد والتعصب.'});
F('معنى «أورسالم»:',{0:'خطأ: العدل من أسماء القدس («مدينة العدل») لكنه ليس معنى أورسالم، والمعنى مدينة السلام.',2:'خطأ: «بيت الله» ليس معنى الاسم الكنعاني الذي ذكره النص.',3:'خطأ: «أرض الميعاد» تعبير توراتي لا علاقة له بمعنى «أورسالم».'});
F('أنشأ القدس:',{1:'خطأ: الرومان جاؤوا بعد الكنعانيين بآلاف السنين، فلم يبنوها.',2:'خطأ: الصليبيون استولوا عليها لاحقًا ولم ينشئوها.',3:'خطأ: الفرس لم يكونوا من بناة القدس الأوائل، فبناؤها للكنعانيين العرب.'});
F('أعطى أهل إيلياء الأمان:',{0:'خطأ: عبد الملك بن مروان بنى قبة الصخرة في العصر الأموي ولم يعط الأمان وقت الفتح.',1:'خطأ: نور الدين زنكي سبق صلاح الدين في توحيد الجبهة ولم يكن وقت العهدة.',3:'خطأ: صلاح الدين حرر القدس بعد حطين، أما أمان أهل إيلياء فكان بعد وصول عمر.'});
F('سبب صلاة عمر خارج كنيسة القيامة:',{0:'خطأ: لم يكن السبب ضيق المكان، بل خشية أن يتخذها المسلمون مسجدًا بعده.',1:'خطأ: لا يوصف عمر بكراهية الكنيسة، فقد أمن أهلها على كنائسهم وصلبانهم.',2:'خطأ: النص لا يذكر نصيحة الجنود، بل يذكر امتناعه حفاظًا على الكنيسة.'});
F('بنى قبة الصخرة:',{0:'خطأ: نور الدين من قادة الحروب الصليبية في القرن السادس، ولا صلة له ببناء القبة.',2:'خطأ: عمر فتح المدينة وأعطى الأمان ولم يبن القبة.',3:'خطأ: عمر فتح المدينة وأعطى الأمان ولم يبن القبة.'});
F('المعركة التي مهدت لتحرير القدس:',{0:'خطأ: اليرموك معركة فتح الشام زمن الراشدين، لا تحرير القدس من الصليبيين.',2:'خطأ: عين جالوت معركة ضد المغول، وليست من حروب القدس.',3:'خطأ: القادسية معركة فتح العراق وفارس.'});
F('اختار صلاح الدين فتح مدن الساحل أولًا لأنه:',{1:'خطأ: النص يعلل الأمر بقطع الإمداد، لا بالحب أو الهوى.',2:'خطأ: لم يجهل الطريق، بل خطط ليقطع الإمداد البحري قبل التوجه للقدس.',3:'خطأ: النص لا يذكر نصيحة من الخليفة، فالقرار قرار عسكري.'});
F('ما يدل على تسامح الإسلام في النص:',{1:'خطأ: هدم الكنائس ينافي التسامح، وقد نص عمر على ألا تهدم كنائسهم.',2:'خطأ: طرد الحجاج ينافي التسامح، فالنص يذكر حرية عبادتهم.',3:'خطأ: المنع ينافي التسامح، وقد أتيحت الزيارة والعبادة.'});
F('مفهوم العلم في الإسلام:',{2:'خطأ: حصر العلم في المادي ينقض فكرة الكاتب أن العلم يشمل الديني والدنيوي معًا.',3:'خطأ: اللغة علم من العلوم، لكن الكاتب لا يحصر العلم فيها.'});
F('قال الرسول ﷺ:',{0:'خطأ: عبارة تنفي العلم عن غير الدين تناقض الحديث الذي يترك أمور الدنيا لعلم الناس.',1:'خطأ: ليست العبارة التي استشهد بها الكاتب في فتح باب العقل للعلم.',2:'خطأ: هذه عبارة لم ترد في النص بالقيد «فقط» الذي يحصرها.'});
F('العالم الأصغر هو:',{2:'خطأ: الكواكب من الآفاق، أي العالم الأكبر.',3:'خطأ: المجرات من الآفاق، أي العالم الأكبر.'});
F('فرض الكفاية:',{1:'خطأ: الواجب على كل فرد هو فرض العين كالصلاة، أما فرض الكفاية فيسقط بقيام البعض.',2:'خطأ: المستحب يثاب فاعله ولا يأثم تاركه، وفرض الكفاية يأثم الجميع إن تركوه.',3:'خطأ: المحرم منهي عنه، وفرض الكفاية مأمور به كالطب والفلاحة.'});
})();


;
/* ===== fx_ar7.js ===== */
(function(){const F=FIX;
F('من يملك هدفًا ولا يعمل له في رأي الكاتب:',{1:'خطأ: صاحب الإرادة القوية يتحرك نحو هدفه، والكاتب يرى أن من لا يعمل له لا إرادة عنده.',2:'خطأ: النص لا يعد من لا يعمل له مفكرًا؛ الحكم عنده على الفعل لا على الأمنية.',3:'خطأ: الحر صاحب إرادة تغير الواقع، أما من يظل بلا فعل فهو مسخر.'});
F('كاتب النص:',{0:'خطأ: أحمد أمين كاتب مصري آخر، أما نص «إرادة التغيير» فللدكتور زكي نجيب محمود.',2:'خطأ: العقاد أديب كبير، لكن النص ليس له.',3:'خطأ: طه حسين ليس كاتب هذا النص؛ كاتبه زكي نجيب محمود.'});
F('يشبه الكاتب التزام الكاتب بقواعد اللغة بـ:',{1:'خطأ: القاضي يحكم بين الناس، والتشبيه المقصود قواعد مشتركة لا تلغي حرية اللاعب.',2:'خطأ: الجندي يطيع الأوامر، بينما المثال يبين التزامًا اختياريًا بقواعد مشتركة.',3:'خطأ: التلميذ يحفظ ولا يشارك في اللعب، والمثال عن لاعبين يلتزمون بقواعد لعبتهم.'});
F('الغرض من أمثلة الحجر والمداد والحديد:',{0:'خطأ: الأمثلة لا تمدح الصناعة، فهي تبين كيف يغير الفعل الأشياء.',1:'خطأ: لا علاقة للأمثلة بذم الماضي.',3:'خطأ: الحجر والمداد والحديد أمثلة على التغيير بالفعل لا على وصف الطبيعة.'});
F('ينتقد الكاتب اهتمامنا بـ:',{0:'خطأ: لم ينتقد نظافة المدارس، وإنما ذكر نظافة الدار وإهمال الطريق.',1:'خطأ: يريد الكاتب أن يسري القانون على الجميع، فلا ينتقد اهتمامنا به.',2:'خطأ: الأهداف جزء أصيل من الإرادة عنده، فلا ينتقد الاهتمام بها.'});
F('العلاقة بين الفرد والمجموع في النص:',{0:'خطأ: الكاتب ينفي الصراع، فالفرد يشارك في رسم الأهداف ويلتزم بها.',1:'خطأ: الانفصال ينافي مشاركة الفرد في رسم أهداف المجموع.',3:'خطأ: لا يطلب الكاتب خضوعًا كاملًا، بل التزامًا مع بقاء حرية الاختيار.'});
F('المعيار الذي يختاره الكاتب لكل موقف:',{1:'خطأ: لا يجعل رغبة الحاكم معيارًا، بل ما ينفع أكبر عدد من أبناء الشعب.',2:'خطأ: تقليد الآخرين ليس معيارًا، فالمعيار قيم النفع والقوة والكرامة والاستنارة والأمن.',3:'خطأ: توفير المال أحد الأمور الجزئية، وليس المعيار العام الذي ذكره.'});
})();


;
/* ===== fx_ar8.js ===== */
(function(){const F=FIX;
F('من خصائص أدبهم:',{0:'خطأ: أدب المهجر اتجه إلى التأمل والروح والحنين، ولم يقم على المدح الذي هو غرض تقليدي.',1:'خطأ: الهجاء غرض قديم، وسمات المهجر نزعة روحية وطبيعة وحنين وتأمل في الكون.',2:'خطأ: المهجريون جددوا في اللغة والرمز ووحدة الديوان، فلم يكن التقليد من خصائصهم.'});
F('«التينة الحمقاء» قصيدة تدل على ميلهم إلى:',{0:'خطأ: القصيدة لا تهجو شخصًا بل تستعمل التينة رمزًا لفكرة.',1:'خطأ: ليست بكاء على ميت، فالغرض فيها رمزي.',2:'خطأ: ليست افتخارًا بالنفس أو القبيلة، بل رمز يوحي بمعنى.'});
F('كتاب «الغربال» لـ:',{0:'خطأ: أبو ماضي شاعر مهجري معروف بديوانه، أما «الغربال» فنقد أدبي لنعيمة.',1:'خطأ: القروي شاعر مهجري، ولم يؤلف «الغربال».',3:'خطأ: جبران رائد الرابطة القلمية لكن «الغربال» لزميله ميخائيل نعيمة.'});
F('قصيدة «من أنت يا نفسي» لـ:',{0:'خطأ: مطران رائد الاتجاه الوجداني، وصاحب «المساء»، وليست هذه قصيدته.',2:'خطأ: أبو ماضي من شعراء المهجر لكن هذه القصيدة لنعيمة.',3:'خطأ: شوقي من مدرسة الإحياء، وهذه من شعر المهجر.'});
F('عدد مقاطع القصيدة:',{1:'خطأ: المقاطع سبعة: ستة تسأل والسابع يجيب، فلا تكفي أربعة.',3:'خطأ: العدد أقل من عشرة؛ هي ستة أسئلة ومقطع الإجابة.'});
F('أداة الاستفهام التي تنتهي بها المقاطع الستة:',{0:'خطأ: «متى» تسأل عن الزمان، والمقاطع تنتهي بسؤال عن الأصل بـ«هل».',1:'خطأ: «كيف» تسأل عن الحال، وليست أداة ختام المقاطع.',3:'خطأ: «من» تسأل عن العاقل، والتي تتكرر في النهاية هي «هل».'});
F('أداة الشرط التي يقوم عليها البناء اللغوي:',{0:'خطأ: «لو» شرط غير جازم للامتناع، والقصيدة قامت على «إن».',1:'خطأ: «كلما» ظرف يفيد التكرار، وليست أداة البناء.',2:'خطأ: «مهما» اسم شرط جازم، لكن القصيدة تقوم على «إن».'});
F('عنوان القصيدة صيغته:',{0:'خطأ: لا يوجد حرف نداء إلا «يا» وسط الجملة، والصيغة سؤال «من أنت».',1:'خطأ: لا فعل أمر في العنوان.',2:'خطأ: لا نفي في العنوان، بل استفهام بـ«من».'});
F('تدور القصيدة حول:',{1:'خطأ: لا تتحدث عن الوطن، بل عن أصل النفس.',2:'خطأ: ليست قصيدة غزل أو حب.',3:'خطأ: ليست رثاء لأحد، فهي تأمل في النفس.'});
F('الخلاصة في المقطع السابع:',{1:'خطأ: العدم ينافي الجواب الذي يجعل النفس فيضًا من إله.',2:'خطأ: البحر أحد العناصر التي تسأل القصيدة عنها، ولا تقصر النفس عليه.'});
F('النص يعرض منهجين في الحياة عبر:',{1:'خطأ: المنهجان لا يظهران في موقف واحد، بل في أربعة مواقف.',2:'خطأ: ستة مواقف أكثر من العدد المذكور، وهو أربعة.',3:'خطأ: المنهجان يعرضان في مواقف القصيدة لا في المقدمة وحدها.'});
F('«ترجف بالخوف» استيحاء من:',{0:'خطأ: لم يستوح الشاعر هنا شوقيًا، بل استوحى القرآن في «ترجف الراجفة».',1:'خطأ: الاقتباس من آية لا من حديث.',2:'خطأ: العبارة ليست مثلًا شعبيًا بل فيها صدى قرآني.'});
F('«النصال التي تتعاقب خلف النصال» استيحاء من قول:',{0:'خطأ: المعري شاعر فيلسوف لكن هذا الاستيحاء من المتنبي.',2:'خطأ: أبو تمام صاحب البديع، والتعبير مأخوذ من المتنبي.',3:'خطأ: البحتري مشهور بسهولة اللفظ، وليس مصدر هذا الاستيحاء.'});
F('من سمات الشعر الجديد في النص:',{0:'خطأ: الشعر الجديد يخالف الالتزام بقافية واحدة بتعدد القوافي، فليس هذا من سماته.',1:'خطأ: الالتزام بالقافية الواحدة من خصائص الشعر التقليدي، أما شعر التفعيلة فيعدد القوافي.'});
F('الطباق في النص ورد في:',{0:'خطأ: الفضاء والأفق متقاربان في المعنى ولا تضاد بينهما.',1:'خطأ: ترصد وتسدد فعلان متتابعان في الدلالة لا ضدان.'});
F('شعر التفعيلة يقوم السطر فيه على:',{0:'خطأ: ليس هناك سطر متساوي الكلمات بل يتفاوت طوله.',1:'خطأ: القافية في شعر التفعيلة متنوعة لا أساس السطر.',3:'خطأ: لا يقوم السطر على تساوي عدد الكلمات، بل على عدد التفعيلات.'});
F('تكرار كلمة «النسور» غرضه:',{0:'خطأ: التكرار هنا يؤكد المعنى وليس حشوًا.',1:'خطأ: النسور رمز للطموح لا لافتخار قبلي.',2:'خطأ: لا يوجه التكرار هجاءً إلى أحد.'});
F('دلالة الفعل المضارع في القصيدة:',{0:'خطأ: الانتهاء يدل عليه الفعل الماضي، والمضارع يدل على الاستمرار.',1:'خطأ: الأمر صيغة مستقلة، وليس معنى المضارع.',2:'خطأ: الشرط يحتاج أداة، والمضارع هنا يفيد التجدد.'});
F('«الأرانب قابعة في المضيق العميق» مع «النسور الطليقة في الفضاء» تسمى:',{1:'خطأ: الجناس تشابه لفظين في النطق واختلاف المعنى، وهنا تقابل معنيين.',2:'خطأ: السجع توافق فواصل النثر، وليس مقابلة صورتين متضادتين.',3:'خطأ: التورية لفظ له معنيان قريب وبعيد، وهنا جمع بين صورتين متقابلتين.'});
F('المقال هو:',{0:'خطأ: المسرحية عمل يمثل حواره على المسرح.',2:'خطأ: الكتاب الكبير عمل مطول، والمقال قصير.',3:'خطأ: القصيدة نظم موزون، والمقال نثر.'});
F('صاحب مقال «التكافل الاجتماعي في الإسلام»:',{1:'خطأ: العقاد من مدرسة الديوان وصاحب «في رثاء مي»، وليس كاتب هذا المقال.',2:'خطأ: المازني من مدرسة الديوان أيضًا، والمقال للزيات.'});
F('أنشأ الزيات مجلة:',{0:'خطأ: «الهلال» أنشأها جورجي زيدان.',1:'خطأ: «المقتطف» أنشأها يعقوب صروف وفارس نمر.',2:'خطأ: «أبولو» أنشأها أحمد زكي أبو شادي كما في درس مدرسة أبولو.'});
F('الفكرة المحورية للنص:',{0:'خطأ: التجارة لا تعالج المقال، فهو عن علاج الفقر.',1:'خطأ: الشعر ليس موضوع المقال الاجتماعي.',3:'خطأ: الحرب ليست قضيته، بل التكافل والفقر.'});
F('«الفقر أصل كل داء ومصدر كل شر» نوعه:',{0:'خطأ: الكناية لفظ يراد به لازم معناه، وهنا حذفت الأداة وشبه الفقر بأصل الداء.',1:'خطأ: لا يوجد لفظان متشابهان نطقًا مختلفان معنى.',3:'خطأ: الطباق جمع ضدين، ولا ضدين هنا.'});
F('استخدم صيغ التفضيل مثل أرفع وأكثر وأوفر ليؤكد:',{0:'خطأ: لا يطرح سؤالًا هنا.',2:'خطأ: لا يريد الذم بل بيان فضل الإسلام.',3:'خطأ: الوصف لا يحتاج صيغ تفضيل متتابعة، وهي هنا لتأكيد الفكرة.'});
F('من دعامتي مذهب الزيات الأدبي:',{0:'خطأ: الزيات اتجاه محافظ يجدد التراث، فلا يدعو إلى العامية.',2:'خطأ: لا يهجر التراث بل يجدده.',3:'خطأ: النثر الشعري ليس من دعامتيه، فهو سجع غير متكلف.'});
F('من سبل علاج الفقر في المقال:',{1:'خطأ: الغزو ليس من سبل الإسلام لعلاج الفقر.',2:'خطأ: لا يجعل المقال علاج الفقر في الاحتكار.',3:'خطأ: الاحتكار ظلم اجتماعي، وهو من أسباب الفقر.'});
F('مؤلف «زينب»:',{0:'خطأ: العقاد كاتب مدرسة الديوان.',2:'خطأ: نجيب محفوظ نال نوبل 1988م وكتب «الثلاثية»، أما «زينب» فرائدة هيكل 1913م.',3:'خطأ: الزيات صاحب مقال التكافل ومجلة الرسالة.'});
F('الثلاثية تتكون من:',{0:'خطأ: ليست قصصًا قصيرة بل رواية مطولة.',1:'خطأ: ليست مسرحيات بل روايات.',3:'خطأ: «زينب» ليست جزءًا من الثلاثية.'});
F('أسلوب الزيات:',{0:'خطأ: لغة الزيات فصحى واضحة لا عامية.',2:'خطأ: أسلوبه فيه سجع غير متكلف فلا هو مرسل تمامًا.',3:'خطأ: سجعه غير متكلف بخلاف ما ذكر.'});
F('لغة الرواية:',{1:'خطأ: لغة الرواية الواقعية مألوفة للقراء لا غريبة.',2:'خطأ: لا تعتمد ألفاظًا قديمة بل قريبة من الحياة اليومية.',3:'خطأ: الرمز عنصر مساعد وليس اللغة كلها.'});
F('تتميز القصة القصيرة بـ:',{0:'خطأ: كثرة الوصف تناسب الرواية، والقصة القصيرة موجزة.',2:'خطأ: القصة القصيرة قليلة الشخصيات.',3:'خطأ: زمنها قصير، وطول الزمن من سمات الرواية.'});
F('قصة «الكنيسة نورت» لـ:',{1:'خطأ: نجيب محفوظ روائي، وهذه القصة القصيرة لإبراهيم أصلان.',2:'خطأ: يوسف إدريس كاتب قصة قصيرة لكن ليست هذه قصته.',3:'خطأ: بهاء طاهر روائي من جيل الستينيات، وليس كاتبها.'});
F('فكرتها الرئيسة:',{0:'خطأ: القصة لا تعالج الفقر، بل الوحدة بين المسلمين والمسيحيين في رمضان.',1:'خطأ: ليست قصة رحلة.',3:'خطأ: لا تتحدث عن الحرب بل عن التلاحم الوطني.'});
F('الفارق الحاسم بين الرواية والقصة القصيرة يرجع إلى:',{0:'خطأ: العنوان لا يميز نوعًا عن آخر.',2:'خطأ: اللغة قد تتشابه بين النوعين، فالفارق في البناء.',3:'خطأ: يمكن أن يكتب الكاتب نفسه النوعين.'});
F('تنتهي القصة بهتاف الجماعة:',{0:'خطأ: «هلّ الهلال» لا ينتهي بها النص؛ الهتاف في الخاتمة «الكنيسة نورت».',1:'خطأ: التهنئة بالعيد ليست هتاف النهاية.',2:'خطأ: التكبير ليس الهتاف في المشهد الأخير.'});
F('المشهد الذي ينتظره الأطفال:',{0:'خطأ: الحصاد ليس مشهد رمضان في القصة.',1:'خطأ: الصلاة لا ينتظرها الأطفال كمشهد، بل مدفع الإفطار.',2:'خطأ: القصة في رمضان، فلا ينتظرون العيد كمشهد.'});
F('صديق الراوي في القصة:',{1:'خطأ: نجيب محفوظ ليس صديق الراوي في النص.',2:'خطأ: سعد زغلول ذكر مع ثورة 1919 لا صديقًا للراوي.',3:'خطأ: عمرو بن العاص ذكر في الفتح الإسلامي، لا صديق الراوي.'});
F('«عيوننا معلقة» توحي بـ:',{0:'خطأ: التعليق بالنظر لا يدل على الحزن بل الانتظار.',1:'خطأ: النوم يغلق العيون ولا يعلقها.',2:'خطأ: الغضب لا يوحي به «معلقة».'});
F('«عيوننا مصوبة» توحي بـ:',{0:'خطأ: اللهو يشتت النظر ولا يصوبه.',2:'خطأ: لا خوف في العبارة.',3:'خطأ: لا يوحي النظر بالجوع.'});
F('«البلح الأحمر طلع» توحي بـ:',{0:'خطأ: البلح الأحمر لا يظهر في الشتاء.',1:'خطأ: العيد مناسبة وليس موسم ثمر.',2:'خطأ: الحصاد يرد بعد نضج الثمر، والعبارة تشير إلى دخول الصيف.'});
F('العهدة العمرية تحفظ لأهل إيليا:',{0:'خطأ: لم تقتصر على الأراضي، بل شملت الأنفس والأموال والكنائس.',1:'خطأ: لا تذكر حفظ جيش لهم.',2:'خطأ: ليست في الضرائب بل في حرية الدين والمقدسات.'});
F('تدل المباني الشاهقة في الخاتمة على:',{1:'خطأ: ليست علامة فرح، فهي تحجب الذكريات.',2:'خطأ: ليست عمرانًا بلا أثر بل تحجب الماضي الجميل.',3:'خطأ: لا تدل على انتصار الكنيسة.'});
F('أجزاء هيكل المسرحية:',{1:'خطأ: المطلع والخاتمة ليسا اسمي أجزاء الهيكل التقليدية.',2:'خطأ: الفكرة والحبكة من الأسس لا من الهيكل.',3:'خطأ: الحوار والصراع من عناصر بنائها، والهيكل عرض وتعقيد وحل.'});
F('مسرحية «ملك القطن» تقع في:',{1:'خطأ: ثلاثة فصول عدد أكثر مما في النص.',2:'خطأ: خمسة فصول لا تناسب مسرحية قصيرة.',3:'خطأ: عشرة فصول مبالغ فيها.'});
F('قديمًا كان زمن الحدث المسرحي لا يزيد على:',{0:'خطأ: ساعة أقل مما حددته الوحدات القديمة.',2:'خطأ: أسبوع أطول من المعتمد في وحدة الزمان.',3:'خطأ: شهر أطول بكثير.'});
F('«الست هدى» لأمير الشعراء فكرتها:',{0:'خطأ: ليست قضية دينية.',2:'خطأ: ليست علمية.',3:'خطأ: ليست علمية.'});
F('«وطني عكا» لـ:',{0:'خطأ: الحكيم صاحب «أهل الكهف».',1:'خطأ: يوسف إدريس كاتب قصص ومسرح لكن ليست له.',2:'خطأ: عزيز أباظة كتب مسرحًا شعريًا، وليست له.'});
F('«مبروكة» شخصية محورية في:',{1:'خطأ: مصرع كليوباترا مسرحية شوقي التاريخية.',2:'خطأ: العباسة مسرحية تاريخية أخرى.',3:'خطأ: الفتى مهران مسرحية شعرية لعبد الرحمن الشرقاوي.'});
F('يتطور الصراع في الحكاية المسرحية عن طريق:',{0:'خطأ: لا يتطور بسرد الراوي.',1:'خطأ: لا يتطور بالراوي.',2:'خطأ: الوصف لا يحرك الصراع.'});
F('شخصية «سعد» في «اللحظة الحرجة» شخصية:',{1:'خطأ: الشخصية النامية تتغير، وهذه كذلك.',2:'خطأ: ليست ثانوية فقط.',3:'خطأ: ليست جامدة.'});
F('المظهر الحسي للمسرحية:',{0:'خطأ: الصراع قوام معنوي.',1:'خطأ: الفكرة معنوية.',2:'خطأ: الحل جزء من الهيكل.'});
F('«أهل الكهف» صراعها بين:',{0:'خطأ: ليست صراع ملك وشعب.',2:'خطأ: ليست صراع أخوين.',3:'خطأ: ليست صراع طبقات.'});
F('رسخ المسرحية الاجتماعية:',{0:'خطأ: ليس شوقي.',1:'خطأ: صلاح عبد الصبور مسرح شعري.',2:'خطأ: الشرقاوي مسرح شعري.'});
F('العبارة التي تنطقها الشخصية في الموقف الواحد تسمى:',{0:'خطأ: المشهد وحدة أكبر.',1:'خطأ: العقدة تعقيد الأحداث.',3:'خطأ: الفصل وحدة أكبر.'});
F('«مأساة الحلاج» لـ:',{0:'خطأ: الحكيم كتب «أهل الكهف».',2:'خطأ: الشرقاوي كتب «الفتى مهران».',3:'خطأ: نعمان عاشور مسرح اجتماعي.'});
F('«الفتى مهران» ظهرت سنة:',{0:'خطأ: 1956م غير صحيحة.',1:'خطأ: 1931م غير صحيحة.',3:'خطأ: 1927م غير صحيحة.'});
})();


;
/* ===== fx_ar9.js ===== */
(function(){const F=FIX;
F('أساس الصدق الشعري:',{0:'خطأ: الوزن شكل خارجي يمكن أن يتوافر في نظم بارد، فلا يضمن صدق الشعر.',1:'خطأ: القافية جزء من الموسيقى الظاهرة، وقد توجد في شعر خال من الانفعال الصادق.',2:'خطأ: الألفاظ وسيلة التعبير، أما الصدق فمصدره الوجدان الذي يعانيه الشاعر.'});
F('العنصر الذي يضمن للتجربة الدقة وتنسيق الخواطر:',{1:'خطأ: القافية عنصر موسيقي لا ينظم الخواطر.',2:'خطأ: السجع زخرف لفظي لا يمنح التجربة دقة.'});
F('إذا غلب الفكر على التجربة:',{1:'خطأ: غلبة الفكر تضعف حرارة التجربة، فلا تقويها.',2:'خطأ: الصدق مصدره الوجدان، فلا يزيده الفكر الغالب.',3:'خطأ: الغنائية تنبع من الشعور، وغلبة الفكر تبعد التجربة عنها.'});
F('إذا غلب الشعور على الفكر:',{0:'خطأ: الدقة من عمل الفكر، فإذا غلب الشعور قلت.',1:'خطأ: غلبة الشعور لا تحول التجربة علمًا؛ العلم يقوم على الفكر.',3:'خطأ: التجربة تقوى بتوازن الفكر والشعور، فالانسياب العاطفي وحده لا يقويها.'});
F('لا تعد تجربة ناجحة ما يساق:',{0:'خطأ: ما يصدر بوجدان تجربة ناجحة.',2:'خطأ: ما يصدر عن معاناة تجربة صادقة.',3:'خطأ: صدق الانفعال شرط نجاح التجربة.'});
F('هل يشترط أن تكون التجربة واقعية؟',{0:'خطأ: للتجربة الخيالية قيمة إذا صدقت، فلا يصح نفي قيمتها.',2:'خطأ: الواقعية ليست شرطًا دائمًا، فالمهم الصدق.',3:'خطأ: تكون خيالية أحيانًا وصادقة، فلا يصح قول «أبدًا».'});
F('العنصر الوجداني هو:',{0:'خطأ: ما ذكر ليس تعريف الوجدان.',1:'خطأ: الوزن عنصر موسيقي لا وجداني.',2:'خطأ: الصورة وسيلة تعبير، والوجدان هو الانفعالات التي خضع لها الشاعر.'});
F('قوام الوحدة الفنية:',{0:'خطأ: ما ذكر لا يكفي لتحقيق وحدة الموضوع والشعور.',1:'خطأ: الوزن والقافية شكلان خارجيان قد يتوافران دون وحدة.',3:'خطأ: الوزن والقافية لا يقيمان وحدة الموضوع.'});
F('علم أوزان الشعر:',{1:'خطأ: علم المعاني يبحث في مطابقة الكلام لمقتضى الحال.',2:'خطأ: علم البيان يبحث في التشبيه والمجاز والكناية.',3:'خطأ: علم البديع يبحث في المحسنات اللفظية والمعنوية.'});
F('أول من جمع بحور الشعر:',{0:'خطأ: شوقي شاعر إحيائي حديث، ولم يضع علم العروض.',1:'خطأ: البارودي رائد الإحياء، لكنه ليس واضع العروض.',3:'خطأ: المتنبي شاعر كبير، لكنه لم يجمع البحور.'});
F('الموسيقى الظاهرة تعتمد على:',{0:'خطأ: الحوار عنصر في المسرح لا في موسيقى الشعر.',2:'خطأ: الصور من الموسيقى الخفية والتعبير لا الظاهرة.',3:'خطأ: الأفكار معنى لا نغم ظاهر.'});
F('يشترط في كلمة القافية أن تكون:',{0:'خطأ: الغرابة تثقل النص وتبعده عن الموضوع.',1:'خطأ: القافية المجلوبة للوزن تفسد الصدق.',2:'خطأ: التكرار الممل يضعف الموسيقى.'});
F('من مقاييس الصورة الجيدة:',{1:'خطأ: التصريح المباشر يذهب بالإيحاء.',2:'خطأ: الصورة الجيدة لها وظيفة في المعنى.',3:'خطأ: الصورة الجيدة لا تقتصر على الحس فقط.'});
F('القصائد التي تتميز بوحدة الموضوع والشعور ترتبط بمدرسة:',{0:'خطأ: الإحياء اهتم بقوة اللفظ ومحاكاة القدماء، فلم تقم عنده الوحدة العضوية.',1:'خطأ: القصيدة القديمة قامت على تعدد الأغراض.',2:'خطأ: المقامات نثر فني، وليست مدرسة شعرية.'});
F('الوحدة الصوتية التي ينظم عليها الشعر:',{1:'خطأ: ما ذكر ليس وحدة صوتية.',2:'خطأ: الروي حرف القافية وليس وحدة الوزن.',3:'خطأ: السجع توافق فواصل النثر.'});
F('الهمزة في «ابن» همزة:',{0:'خطأ: «متوسطة» تقع في وسط الكلمة، و«ابن» همزتها في أولها.',1:'خطأ: المتطرفة في آخر الكلمة، و«ابن» همزتها أولها.',3:'خطأ: همزة القطع لا تسقط في الدرج، وهمزة ابن تسقط.'});
F('الهمزة في «أخ» همزة:',{0:'خطأ: «أخ» همزتها في أول الكلمة لا وسطها.',1:'خطأ: همزتها في أول الكلمة لا آخرها.',3:'خطأ: همزة الوصل تسقط في الدرج، وهمزة «أخ» تثبت فهي قطع.'});
F('أمر الفعل الثلاثي «اكتب» همزته:',{0:'خطأ: همزة الوصل لا تكتب فوق ألف.',1:'خطأ: لا تكتب تحت ألف إلا همزة القطع المكسورة، وهذه وصل لا همزة لها في الكتابة.',3:'خطأ: همزة قطع تثبت في الدرج، وهمزة «اكتب» تسقط.'});
F('«استخرج» ومصدرها «استخراجًا» همزتهما:',{0:'خطأ: الأفعال الخماسية والسداسية همزتها وصل.',1:'خطأ: وصل في الماضي والمصدر معًا.',2:'خطأ: همزة المصدر وصل لا قطع.'});
F('«أكرم» همزتها:',{0:'خطأ: الهمزة موجودة وتنطق.',2:'خطأ: ماضي الرباعي همزته قطع.'});
F('«إيمان» تكتب همزتها:',{0:'خطأ: همزة القطع تكتب ولا تحذف.',2:'خطأ: المكسورة تكتب تحت الألف.',3:'خطأ: الهمزة في أول الكلمة تكتب على ألف لا واو.'});
F('«ألّا» في «عليه ألّا يتجاوز الحدود» تتكون من:',{1:'خطأ: «إلا» الاستثنائية لا تنصب الفعل.',2:'خطأ: «أنّ» المشددة لا تدخل على الفعل المضارع المنصوب.'});
F('اللام في «الشمس» عند النطق:',{1:'خطأ: لو نطقت اللام لكانت قمرية.',2:'خطأ: ليست ساكنة.',3:'خطأ: اللام لا تشدد، وإنما يشدد ما بعدها.'});
F('كلمة «عمرو» في النصب:',{0:'خطأ: الواو تحذف رسمًا عندما لا يحتاج إلى التفرقة، ولكن في النصب تكتب الألف.',1:'خطأ: لا تقلب الواو ياء.'});
F('اسم المفعول من «أكرم»:',{0:'خطأ: يصاغ اسم المفعول من الرباعي بضم الميم وفتح ما قبل الآخر.',1:'خطأ: كريم صفة مشبهة.',2:'خطأ: مكروم لا يناسب الوزن.'});
F('اسم المفعول من «قال»:',{1:'خطأ: ما ذكر ليس صيغة المفعول.',2:'خطأ: مقال مصدر ميمي أو اسم مكان.',3:'خطأ: مقيل اسم مكان.'});
F('«ملعب» اسم:',{1:'خطأ: المصدر الميمي يدل على الحدث لا مكان اللعب.',2:'خطأ: اسم الفاعل على فاعل.',3:'خطأ: المبالغة على فعّال أو فعول.'});
F('«مجزرة» خاصة بـ:',{0:'خطأ: الفاعل لا يكون على مفعلة.',2:'خطأ: الزمان من هذا الوزن غير شائع.',3:'خطأ: المصدر الميمي لا يدل على المكان.'});
F('تثنية «هدى»:',{1:'خطأ: لا تقلب الألف واوًا.',3:'خطأ: لا تقلب الألف همزة.',2:'خطأ: الألف لا تبقى.'});
F('تثنية «صحراء»:',{0:'خطأ: لا تحذف الهمزة.',1:'خطأ: لا تقلب الهمزة ياء.',3:'خطأ: همزة صحراء للتأنيث فتقلب واوًا.'});
F('الاسم المنقوص آخره:',{0:'خطأ: المقصور آخره ألف لازمة.',1:'خطأ: الممدود آخره همزة.',3:'خطأ: آخره ياء لا ألف.'});
F('جمع «الداعي» رفعًا:',{1:'خطأ: الجمع لا ينتهي هكذا.',2:'خطأ: الدعاة جمع تكسير والمقصود السالم.'});
F('تثنية «الداعي» في النصب:',{0:'خطأ: تثنية المنقوص تثبت الياء.',1:'خطأ: لا تشدد.',3:'خطأ: ألف الرفع لا النصب.'});
F('«شاهدت قاضيًا عادلًا» الياء باقية لأنه:',{0:'خطأ: لو رفع لحذفت.',1:'خطأ: لو جر لحذفت.',2:'خطأ: لا إضافة هنا.'});
F('«قاضي المدينة» تثبت ياؤه لأنه:',{0:'خطأ: ليس مثنى.',2:'خطأ: الياء تثبت للإضافة.',3:'خطأ: ليس منصوبًا فقط.'});
F('عمل «كان» في الجملة الاسمية:',{1:'خطأ: ما ذكر عكس العمل.',2:'خطأ: لا تجر.',3:'خطأ: تعمل.'});
F('من أفعال الشروع:',{0:'خطأ: ليس من أفعال الشروع.',2:'خطأ: ليس منها.'});
F('خبر «كاد» في «كاد الليل ينتصف»:',{1:'خطأ: خبر كاد جملة فعلية مضارعة.',2:'خطأ: لا يأتي شبه جملة.',3:'خطأ: لا جملة اسمية.'});
})();


;
/* ===== fx_ar10.js ===== */
(function(){const F=FIX;
F('ما معنى «العلم اللدني» كما أشار الحاشية؟',{2:'خطأ: العلم اللدني يأتي بالإلهام لا بالحساب الذي يتعلم بالدرس والقياس.',3:'خطأ: النحو علم يتعلم بالقواعد والدرس، أما اللدني فيصل صاحبه بالإلهام.'});
F('لماذا أكل الفتى الثوم وحث إخوته عليه؟',{0:'خطأ: لم يأكله لعلاج جوع، بل للوقاية من الكوليرا التي كانت تنتشر.',1:'خطأ: لم يكن الجوع سببًا؛ الغرض الوقاية من وباء الكوليرا.',2:'خطأ: لم يأكله للتلذذ، بل اتقاء للمرض.'});
F('ما معنى «كانت علة أخيه تتمثل له كل ليلة»؟',{0:'خطأ: العلة علة أخيه لا علته، فهو لا يمرض كل ليلة.',1:'خطأ: لا يذكر النص أنه كان يزور المقبرة، بل تتراءى له صورة المرض في أحلامه.',3:'خطأ: التمثل هنا رؤية في الحلم، لا حضور حقيقي للأخ.'});
F('من بقي يذكر الأخ أبدًا بحسب آخر الفصل؟',{0:'خطأ: لم يخص النص الأصحاب بالتذكر الدائم، بل الأم والصبي.',2:'خطأ: الأب لا يستأثر وحده بالذكر، فالأم والصبي يذكرانه أبدًا.',3:'خطأ: أخاه وهذا الصبي هو من بقي يذكره مع الأم.'});
F('بم نصح الأخ الصبي بشأن دراسته في تلك السنة؟',{1:'خطأ: لم ينصحه بترك الدراسة بل بدراسة الفقه والنحو.',2:'خطأ: لم ينصحه بترك الدراسة.',3:'خطأ: لم ينصحه بالعمل، بل بالاقتصار على الفقه والنحو.'});
F('إلى من يوجه الكاتب هذا الفصل؟',{0:'خطأ: الفصل موجه لابنته لا لطلابه.',1:'خطأ: ليس موجهًا لأمه، بل لابنته التي يحدثها.',3:'خطأ: لا يخاطب أخاه، بل ابنته.'});
F('كم كان عمر الابنة؟',{0:'خطأ: ست سنوات صغيرة على فهم قصة أوديب، وعمرها تسع.',1:'خطأ: خمس عشرة سنة أكبر مما في النص؛ عمرها تسع.'});
F('لماذا لا يحدثها عن صباه الآن؟',{0:'خطأ: ليس السبب انشغاله، بل خشيته أن تحزن.',1:'خطأ: ليس لأنها لا تسأل، بل لأنها صغيرة يخشى حزنها.',3:'خطأ: لم ينس، بل أجل الحديث حتى تكبر وتفهم.'});
F('لماذا بكت الابنة حين قص عليها قصة «أوديب ملكًا»؟',{0:'خطأ: لا علاقة لبكائها بالتعب، فقد فهمت أن أباها كأوديب.',1:'خطأ: لم تبك لفقد لعبة، بل لما فهمته من حال أبيها.',3:'خطأ: لم تبك خوفًا من القصة بل تأثرًا بشبه أبيها بأوديب.'});
F('كم كان عمر الكاتب حين أرسل إلى الأزهر؟',{0:'خطأ: ثماني عشرة سنة أكبر مما في النص؛ كان في الثالثة عشرة.',1:'خطأ: عشرون أكبر بكثير؛ كان في الثالثة عشرة.',3:'خطأ: تسع سنوات أصغر مما في النص؛ كان في الثالثة عشرة.'});
F('كيف كان يعيش الفتى في الأزهر؟',{0:'خطأ: لم يسكن قصرًا، بل في غرفة متواضعة.',2:'خطأ: كان يأكل خبز الأزهر لونًا واحدًا ولا أنواعًا.',3:'خطأ: كان طالب علم لا تاجرًا.'});
F('لماذا كان الفتى ينظم الأكاذيب لأبويه حين عاد؟',{0:'خطأ: لم يفعل ذلك لهوًا بل حبًا ورحمة بأهله.',2:'خطأ: لم يقصد الخداع المؤذي، بل أراد ألا يحزنهم.',3:'خطأ: لم يكن غرضه التفاخر بل إدخال الطمأنينة.'});
F('لماذا أقام الصبي في القاهرة؟',{0:'خطأ: لم يقم للعلاج، بل لطلب العلم في الأزهر.',1:'خطأ: لم تكن إقامته للسياحة.',3:'خطأ: لم يقم للتجارة بل لطلب العلم.'});
F('ما مصدر الحر والدخان عند مدخل الطريق إلى بيته؟',{0:'خطأ: لا يذكر النص مصنعًا، والمصدر قهوة يملكها بعض التجار.',1:'خطأ: ليس مطبخ البيت، فالمصدر قهوة عند مدخل الطريق.',3:'خطأ: لا يذكر فرنًا، بل قهوة.'});
F('ما وصف السلم الذي يؤدي إلى بيته؟',{1:'خطأ: ليس خشبيًا جديدًا، بل من حجر عليه تراب.',2:'خطأ: ليس خشبيًا جديدًا، بل حجريًا ضيقًا.',3:'خطأ: ليس حلزونيًا نظيفًا، بل ضيق عليه تراب كثيف.'});
F('ما حال الصبي أثناء مروره بتلك الطريق؟',{0:'خطأ: لم يكن يلهو، بل كان مشرد النفس.',1:'خطأ: لم يكن يغني، بل غافلًا عن أمره.',3:'خطأ: وصف الحال مشرد النفس لا مبتهجًا.'});
F('ما الغرفة التي تجمعت فيها المرافق العقلية للبيت؟',{1:'خطأ: ليست الغرفة غير ما ذكره النص من الغرفة الواسعة غير المستقيمة.',2:'خطأ: السطح لم يذكر موضعًا للمرافق العقلية.',3:'خطأ: السلم ممر لا غرفة.'});
F('على ماذا كان مجلس الصبي في الغرفة؟',{1:'خطأ: لم يجلس على أريكة بل على حصير قديم.',2:'خطأ: لم يكن في الغرفة كرسي، فالجلوس على الحصير.',3:'خطأ: لم يذكر النص مقعدًا آخر.'});
F('بم شعر الصبي في غرفته؟',{0:'خطأ: لم يشعر بالأنس بل بغربة قاسية.',1:'خطأ: وصف شعوره غربة لا سعادة.',2:'خطأ: لم يشعر بالنعاس بل بغربة.'});
F('كيف كان حال الصبي في طريقه بين البيت والأزهر؟',{0:'خطأ: لم يكن مطمئنًا بل مشردًا مفرق النفس.',1:'خطأ: لم يكن مسرعًا مبتهجًا بل مضطرب الخطى.',2:'خطأ: لم يكن نائمًا بل كان يسير.'});
F('بماذا شبّه الكاتب وقع نسيم الفجر على جبهة الصبي؟',{1:'خطأ: لم يشبهه بالماء البارد بل بقبلات الأم.',2:'خطأ: لم يشبهه بالعطر بل بحنان الأم.',3:'خطأ: لم يشبهه بالموسيقى بل بقبلات أمه.'});
F('ما معنى قول أبيه «العلم بحر لا ساحل له»؟',{0:'خطأ: العبارة لا تعني سهولة العلم بل سعته.',2:'خطأ: لا تعني أنه ممنوع.',3:'خطأ: لا تعني أنه خطر، وإنما أنه لا ينتهي.'});
F('ماذا أراد الصبي من إقباله على الأزهر؟',{0:'خطأ: لم يقبل ليعمل، بل ليلقي نفسه في بحر العلم.',1:'خطأ: لم يكن غرضه الزواج.',2:'خطأ: لم يكن غرضه التجارة.'});
F('بم تختلف أصوات الشيوخ في الفجر عنها في الظهر؟',{0:'خطأ: الفجر فاترة لا قوية، والظهر هي القوية.',1:'خطأ: الفجر فاترة حلوة لا عنيفة.',2:'خطأ: الفجر ليست صاخبة بل فاترة فيها بقية نوم.'});
F('ما العلم الذي كان درسه الشيخ راضي؟',{0:'خطأ: لم يكن درسه في المنطق بل في أصول الفقه.',2:'خطأ: لم يكن درسه في النحو.',3:'خطأ: لم يكن درسه في التفسير.'});
F('ما أثر الألفاظ العلمية الغريبة في الصبي؟',{0:'خطأ: لم تضحكه بل ملأته رهبة ومهابة.',1:'خطأ: لم تنمه، بل أثارت إجلاله ورهبته.',2:'خطأ: لم تغضبه بل أثارت إجلالًا.'});
F('كيف أثرت جملة «والحق هدم الهدم» في الصبي؟',{0:'خطأ: لم يحفظها وينسها، بل أرقته حتى فهم معناها.',2:'خطأ: لم تضحكه بل أرقته.',3:'خطأ: لم يغفل عنها فقد ظلت تدور في رأسه.'});
F('ما «العنعنة» كما أنكرها الصبي؟',{0:'خطأ: ليست علم النحو بل سلسلة أسماء في السند.',1:'خطأ: ليست كتابًا في المنطق.',3:'خطأ: ليست تفسير القرآن، بل تتابع «حدثنا» و«عن» في السند.'});
F('لماذا لم يفهم الصبي معنى الأسماء في العنعنة؟',{0:'خطأ: لم تكن بالإنجليزية، بل بسلسلة طويلة لا يفهم غايتها.',1:'خطأ: لم يكن نائمًا، بل متململًا ينتظر انتهاءها.',2:'خطأ: العنعنة لم تكن لغة أجنبية.'});
F('ما العبارة التي ينتهي بها الشيوخ دروسهم؟',{0:'خطأ: «إلى اللقاء» ليست عبارة الشيوخ في ختام الدرس.',2:'خطأ: السلام ليس عبارة الختام التي ذكرها النص.',3:'خطأ: «تم الدرس» ليست عبارتهم، بل يختمون بـ«والله أعلم».'});
F('إلى أين يعود الصبي بعد انتهاء الدرس؟',{0:'خطأ: لم يعد إلى القرية، بل إلى غرفته.',1:'خطأ: لم يعد إلى الكتّاب بل إلى حصيره.',2:'خطأ: لم يعد إلى المسجد بل إلى غرفته.'});
F('أين يذهب أخوه حين يتركه؟',{0:'خطأ: لا يذهب إلى القرية، بل إلى غرفة من الربع عند صاحب له.',1:'خطأ: لا يذهب إلى المقهى.',3:'خطأ: لا يذهب إلى الأزهر وقت تركه.'});
F('بم يشعر الصبي حين تبلغه ضحكات الجماعة؟',{0:'خطأ: لا ينام، بل يتبسم ويحزن لأنه لا يشاركهم.',2:'خطأ: لا يغضب منهم بل يشفق.',3:'خطأ: لا يضحك معهم لأنه لا يشاركهم.'});
F('ماذا يفعل القوم حول شاي العصر؟',{0:'خطأ: لا يسافرون بل يتناظرون.',2:'خطأ: لا يلعبون بل يعيدون دروس الظهر.',3:'خطأ: لا ينامون بل يجادلون.'});
F('ما شعور الصبي عندما يستلقي أخوه على فراشه وينام؟',{0:'خطأ: لا يشعر بالوحدة المخيفة بل بالأمن والدعة.',2:'خطأ: لا يشعر بالحزن.',3:'خطأ: لا يشعر بالغضب بل بالدعة.'});
F('كم كان عمر الحاج علي تقريبًا؟',{1:'خطأ: ثلاثون لا تناسب وصف الشيخ.',2:'خطأ: خمسون أقل مما ذكر النص.',3:'خطأ: عشرون لا تناسب.'});
F('ولماذا لقب بـ«الرزاز»؟',{0:'خطأ: لا يطبخه بل كان يتجر فيه.',1:'خطأ: لا يوجد قرية بهذا الاسم في النص.',3:'خطأ: لا يصنع الأرز بل يتجر فيه.'});
F('أين وُلد الحاج علي وشبّ؟',{1:'خطأ: لم يولد في القاهرة.',2:'خطأ: ليس في طنطا.',3:'خطأ: ليس في أسيوط.'});
F('ماذا كان يفعل بشباب الأزهر يوم الجمعة؟',{0:'خطأ: لا يترك لهم الدرس بل يدبر طعامهم ولهوهم.',1:'خطأ: لا يعلمهم التجارة.',2:'خطأ: لا يمنعهم من الصلاة، بل يصحبهم إليها.'});
F('ماذا كان يوم الجمعة عند الشباب؟',{1:'خطأ: ليس يوم سفر.',2:'خطأ: ليس يوم صيام بل إفطار غزير.',3:'خطأ: ليس يوم امتحان.'});
F('كيف كان وقع نعي الشيخ على الجماعة؟',{0:'خطأ: لم يغضبوا بل حزنوا حزنًا لم يبلغ العيون.',1:'خطأ: لم يفرحوا.',3:'خطأ: لم يبكوا بدموع كثيرة، فقد حزنت القلوب ولم يبلغ الحزن العيون.'});
F('من الأستاذ الذي أحبه الشباب حبًّا صادقًا؟',{0:'خطأ: ليس الشيخ بخيت.',1:'خطأ: ليس أخا الصبي.',3:'خطأ: ليس الحاج علي.'});
F('كيف كان الشباب يحصلون على الكتب القيمة',{0:'خطأ: لا ينسخونها من الأستاذ بل يشترونها أو يستعيرونها.',1:'خطأ: ليسوا يسرقونها.',3:'خطأ: لم تكن تعطى لهم مجانًا.'});
F('ما موقف الأزهريين من الكتب التي دل عليها الإمام؟',{0:'خطأ: لم تكن محببة لهم.',2:'خطأ: لم يفهموها.',3:'خطأ: لم يطبعوها.'});
F('ما الذي كان يميّز هذه الجماعة بين طلاب الأزهر؟',{1:'خطأ: ليسوا أكبر سنًا.',2:'خطأ: ليسوا أغناهم.',3:'خطأ: ليسوا أقلهم دروسًا.'});
F('ما الذي كان يراه الشاب «المجد كل المجد»؟',{0:'خطأ: لم يكن في حفظ القرآن.',2:'خطأ: لم يكن في الكتب.',3:'خطأ: لم يكن في الكتب.'});
F('كيف انتهت حياة هذا الشاب؟',{0:'خطأ: لم يسافر إلى بلده.',2:'خطأ: لم يصبح غنيًا.',3:'خطأ: لم يصبح أستاذًا في الأزهر.'});
F('إلى من أسلم أخو الصبي أخاه حين استقر في الربع؟',{1:'خطأ: لم يسلمه إلى الإمام.',2:'خطأ: لم يسلمه إلى الحاج علي.',3:'خطأ: لم يسلمه إلى الشيخ بخيت.'});
F('كيف كان الأستاذ في الحياة العملية؟',{0:'خطأ: لم يكن خبيرًا بالناس.',2:'خطأ: لم يكن حكيمًا.',3:'خطأ: لم يكن تاجرًا ماهرًا.'});
F('بماذا اشتهر الأستاذ من لذاته المادية؟',{0:'خطأ: لم يشتهر باللباس.',1:'خطأ: لم يشتهر بالشراء.',3:'خطأ: لم يشتهر بالسفر.'});
F('ما أول ما فعله في درس الفقه؟',{0:'خطأ: لم يبدأ بقراءة الكتاب نفسه.',1:'خطأ: لم يترك الدرس.',2:'خطأ: لم يمتحن الطلاب.'});
F('ما موقف جماعة الربع من طريقته في التعليم؟',{0:'خطأ: لم يرفضوه.',1:'خطأ: لم يسخروا منه.',2:'خطأ: اهتموا ورضوا.'});
F('في أي شيء امتُحن الصبي لانتسابه إلى الأزهر أولًا؟',{0:'خطأ: لم يمتحن في النحو أولًا.',1:'خطأ: لم يمتحن في الحساب.',3:'خطأ: لم يمتحن في الفقه أولًا.'});
F('كيف كان شعور الصبي حين أنبئ بالامتحان؟',{0:'خطأ: لم يفرح بل خفق قلبه وجلًا.',1:'خطأ: اهتم ولم يتجاهل.',2:'خطأ: لم يضحك.'});
F('لماذا ثارت في نفسه خواطر لاذعة عند الامتحان؟',{0:'خطأ: ليس لأنه رسب.',1:'خطأ: لم يضرب.',2:'خطأ: لم يتأخر.'});
F('ما فائدة السوار الذي وُضع في معصمه؟',{0:'خطأ: ليس هدية.',2:'خطأ: ليس زينة.',3:'خطأ: ليس عقابًا.'});
F('كم قدّر الطبيب سن الصبي، وكم كان عمره حقًّا؟',{1:'خطأ: التقدير والعمر هنا غير ما ذكر النص.',2:'خطأ: لا يصح.',3:'خطأ: لا يصح.'});
F('ما معنى «شك مؤلم لذيذ» الذي ملأ نفس الصبي؟',{0:'خطأ: لا يتعلق بالحزن على أخيه.',2:'خطأ: لا يتعلق بالضحك.',3:'خطأ: لا يتعلق بالخوف من الطبيب.'});
F('ما سبب بكاء الصبي تلك الليلة؟',{0:'خطأ: لم يبك لمرض.',2:'خطأ: لم يضربه أخوه.',3:'خطأ: لم يبك لجوع.'});
F('كيف عبّر أخوه عن فهمه لحزنه؟',{1:'خطأ: لم يسأله.',2:'خطأ: لم يوبخه.',3:'خطأ: لم يعاقبه.'});
F('ما الحل الذي انتهت إليه المشكلة؟',{0:'خطأ: لم ينتقل إلى القرية.',1:'خطأ: لم يترك الدراسة.',2:'خطأ: لم يغير الغرفة.'});
F('كيف تعامل الأخوان مع المشكلة؟',{1:'خطأ: لم يتشاجرا.',2:'خطأ: لم يعلنا عنها.',3:'خطأ: لم يخبرا الشيخ.'});
F('من الذي جاء ليؤنس الصبي في غرفته؟',{0:'خطأ: ليس أخاه.',1:'خطأ: ليس والده.',2:'خطأ: ليس شيخه.'});
F('علام اتفق الصبي وابن خالته؟',{1:'خطأ: لم يتفقا على التجارة.',2:'خطأ: لم يتفقا على البقاء في القرية.',3:'خطأ: لم يتفقا على الطب.'});
F('كيف تغيرت حياة الصبي بعد مجيء ابن الخالة؟',{0:'خطأ: لم يترك الأزهر.',1:'خطأ: لم يسافر إلى القرية.',3:'خطأ: لم يشتد عليه الحزن.'});
F('أين كانت حياة الصبي الخصبة بعد تغير حياته؟',{0:'خطأ: لم تكن في السوق.',2:'خطأ: لم تكن في القرية.',3:'خطأ: لم تكن في البيت.'});
F('ماذا كانا يأكلان من جراية الشيخ الفتى؟',{0:'خطأ: ليس رغيفًا واحدًا.',2:'خطأ: ليس عشرة أرغفة.',3:'خطأ: ليس لا شيء.'});
F('ما مقدار النقد الذي كان لهما كل يوم؟',{0:'خطأ: ليس عشرة قروش.',1:'خطأ: ليس خمسة قروش.',3:'خطأ: ليس جنيهًا.'});
F('ما الذي يتصل بموازنة طه حسين بين الأصالة والمعاصرة في سيرته؟',{0:'خطأ: الانعزال ينافي موازنته بين القديم والجديد.',2:'خطأ: لم يرفض التراث كله، بل تمسك به مع الانفتاح.',3:'خطأ: قبول القديم فقط ينفي الجمع الذي في الموازنة.'});
})();


;
/* ===== fx_bi1.js ===== */
(function(){const F=FIX;
F('الغشاء المحيط بالساركوبلازم يسمى:',{1:'خطأ: غشاء الحزمة (البيرميزيوم) يحيط بحزمة من الألياف لا بالليف الواحد.',2:'خطأ: Z خط يحدد نهاية الساركومير وليس غشاءً.',3:'خطأ: H منطقة في وسط الساركومير تحتوي خيوطًا غليظة فقط.'});
F('سم يثبط إنزيم الكولين استيريز. أقرب نتيجة:',{0:'خطأ: بقاء الأستيل كولين يبقي العضلة منقبضة، فلا يحدث انبساط.',1:'خطأ: الكولين استيريز لا علاقة له بمستوى الصوديوم في الدم.',2:'خطأ: تثبيط الإنزيم لا يزيد ATP؛ الانقباض المستمر يستهلكه.'});
F('الغدة التي تصب إفرازها مباشرة في الدم:',{0:'خطأ: اللعابية غدة قنوية تصب إفرازها في الفم.',1:'خطأ: الدمعية قنوية تصب في العين.',3:'خطأ: العرقية قنوية تصب على سطح الجلد.'});
F('مثال لغدة مختلطة:',{0:'خطأ: الكظرية غدة صماء تصب إفرازها في الدم.',2:'خطأ: الدرقية صماء.',3:'خطأ: النخامية صماء.'});
F('الجزء من النخامية الذي يخزن هرمونات تنتجها خلايا تحت المهاد:',{0:'خطأ: الفص الأمامي غدي يصنع هرموناته بنفسه.',1:'خطأ: الفص الأوسط غدي ويفرز هرمونه بنفسه.',2:'خطأ: الدرقية غدة مستقلة في الرقبة.'});
F('شخص كثر تبوله ونقص ADH لديه. أقرب تفسير:',{0:'خطأ: البرولاكتين ينشط إنتاج اللبن ولا علاقة له بالبول.',2:'خطأ: ADH يزيد امتصاص الماء، ونقصه يقلله فلا تزداد إعادة الامتصاص.',3:'خطأ: الأوكسيتوسين ينقبض الرحم ويدر اللبن ولا يتحكم في كمية البول.'});
F('الهرمون الذي يمنع سحب الكالسيوم من العظام:',{1:'خطأ: الباراثورمون يسحب الكالسيوم من العظام فيرفع تركيزه في الدم.',2:'خطأ: الثيروكسين ينظم الأيض.',3:'خطأ: الأدرينالين هرمون الطوارئ.'});
F('علل: زيادة الباراثورمون تجعل العظام هشة.',{0:'خطأ: الباراثورمون ينقص الكالسيوم في العظام لا يزيده.',1:'خطأ: زيادة الأيض لا تفسر هشاشة العظام.',2:'خطأ: اليود يرتبط بالدرقية.'});
F('مريض لديه تشنجات عضلية وانفعال سريع بعد استئصال غدد من الرقبة. أقرب سبب:',{0:'خطأ: نقص الأنسولين يسبب ارتفاع السكر.',1:'خطأ: زيادة النمو لا تسبب تشنجات.',3:'خطأ: زيادة الثيروكسين تسبب فرط نشاط ونحافة، لا تشنجات نقص الكالسيوم.'});
F('شخص بالغ يعاني جفاف الجلد وتساقط الشعر وبطء القلب. التشخيص الأقرب:',{0:'خطأ: القماءة نقص ثيروكسين في الطفولة.',1:'خطأ: العملقة زيادة هرمون النمو.',3:'خطأ: التضخم الجحوظي زيادة ثيروكسين، فأعراضه عكسية.'});
F('نقص الأنسولين يسبب:',{0:'خطأ: العملقة تنتج عن زيادة هرمون النمو.',1:'خطأ: الجحوظ مرتبط بالغدة الدرقية.',3:'خطأ: القماءة تنتج عن نقص ثيروكسين في الطفولة.'});
F('الهرمون الذي يرفع سكر الدم بتحليل جليكوجين الكبد:',{0:'خطأ: الألدوستيرون ينظم الصوديوم والبوتاسيوم.',1:'خطأ: الأوكسيتوسين ينقبض الرحم.',3:'خطأ: الأنسولين يخفض السكر.'});
F('وظيفة الألدوستيرون:',{0:'خطأ: إنتاج اللبن من وظيفة البرولاكتين.',1:'خطأ: نمو العظام من وظيفة هرمون النمو.',3:'خطأ: تنظيم السكر من وظيفة الأنسولين والجلوكاجون.'});
F('علل: يهيئ الأدرينالين الجسم للهروب أو القتال.',{0:'خطأ: الأدرينالين يرفع السكر.',1:'خطأ: يزيد استهلاك الأكسجين.',3:'خطأ: يزيد ضربات القلب.'});
F('سكر الدم 190 مجم لكل 100 سم³ بعد وجبة لدى شخص صحي ثم انخفض. أي هرمون ساعد على ذلك؟',{1:'خطأ: الجلوكاجون يرفع سكر الدم.',2:'خطأ: الأدرينالين يرفع السكر.',3:'خطأ: الألدوستيرون ينظم الأملاح.'});
F('فرد تعرض لخطر مفاجئ، الأقرب حدوثه:',{1:'خطأ: الضغط يرتفع.',2:'خطأ: السكر يرتفع.',3:'خطأ: زيادة البول لا ترتبط بالخطر.'});
F('الهرمون الذي ينظم دورة الحمل ويعد الرحم لاستقبال البويضة:',{1:'خطأ: التستوستيرون ذكري.',2:'خطأ: الجاسترين هرمون هضمي.',3:'خطأ: الأنسولين ينظم السكر.'});
F('تفرز الخصية هرمون:',{0:'خطأ: الإستروجين أنثوي.',1:'خطأ: الريلاكسين من الجسم الأصفر.',2:'خطأ: الجلوكاجون من البنكرياس.'});
F('وظيفة الريلاكسين:',{1:'خطأ: إنتاج اللبن من وظيفة البرولاكتين.',2:'خطأ: رفع السكر من وظيفة الجلوكاجون.',3:'خطأ: نمو العظام من وظيفة هرمون النمو.'});
F('الهرمون المنبه للبنكرياس على إفراز العصارة:',{1:'خطأ: الجاسترين ينبه المعدة.',2:'خطأ: التستوستيرون ذكري.',3:'خطأ: الأوكسيتوسين ينقبض الرحم.'});
F('الجسم الأصفر يفرز:',{0:'خطأ: الثيروكسين من الدرقية.',2:'خطأ: التستوستيرون من الخصية.',3:'خطأ: الجاسترين من المعدة.'});
F('علل: يظهر كبر الثدي وانتظام الطمث في الأنثى.',{0:'خطأ: التستوستيرون ذكري.',1:'خطأ: الجاسترين هضمي.',2:'خطأ: الأنسولين ينظم السكر.'});
F('علل: أثر الكوليسيستوكينين مزدوج.',{1:'خطأ: تقليل البول من وظيفة ADH.',2:'خطأ: رفع السكر من الجلوكاجون.',3:'خطأ: تنبيه المبيض من هرمون FSH.'});
F('التكاثر الذي يحتاج إلى فرد واحد فقط:',{0:'خطأ: الاقتران تكاثر جنسي بين فردين.',2:'خطأ: الجنسي يحتاج أمشاجًا من فردين غالبًا.',3:'خطأ: الإخصاب اندماج مشيجين وهو جزء من الجنسي.'});
F('قدرة الحيوان على تعويض جزء مفقود:',{0:'خطأ: الانشطار تقسيم الخلية إلى خليتين.',1:'خطأ: الاقتران جنسي.',3:'خطأ: التبرعم نمو برعم جانبي ينفصل.'});
F('جزء ساق نبات نادر زرع في وسط مغذٍّ مناسب ونما نباتًا كاملًا. هذه الطريقة:',{0:'خطأ: التوالد البكري في الحيوان.',1:'خطأ: الانشطار الثنائي في وحيدات الخلية.',2:'خطأ: الاقتران جنسي.'});
F('الميزة الأساسية للتكاثر الجنسي:',{1:'خطأ: التكاثر الجنسي أبطأ.',2:'خطأ: يحتاج طاقة كبيرة.',3:'خطأ: يحتاج فردين غالبًا.'});
F('المناسل المذكرة في الطور المشيجي للسرخس:',{0:'خطأ: الأرشيجونيا مؤنثة.',1:'خطأ: الحوافظ الجرثومية تنتج الجراثيم.',2:'خطأ: البثرات تجمعات حوافظ.'});
F('رتب: 1 أسبوروزويت 2 ميروزويت 3 لاقحة 4 أووسيست',{0:'خطأ: الترتيب يبدأ بالأسبوروزويت.',1:'خطأ: اللاقحة تتكون بعد اتحاد الأمشاج.',2:'خطأ: الترتيب معكوس.'});
F('المحيط الخارجي للزهرة:',{0:'خطأ: المتاع في مركز الزهرة.',2:'خطأ: التويج يلي الكأس إلى الداخل.',3:'خطأ: الطلع داخلي.'});
F('تحمل حبوب اللقاح في:',{1:'خطأ: الميسم يستقبلها.',2:'خطأ: القلم ينقلها.',3:'خطأ: المبيض يحمل البويضات.'});
F('أي خلية تفرز البيرفورين؟',{1:'خطأ: البائية تنتج أجسامًا مضادة.',2:'خطأ: المثبطة تنظم الاستجابة.',3:'خطأ: المتعادلة تبتلع الميكروبات.'});
F('علل: تعد الخلايا الحبيبية خط دفاع سريع لكن قصير الأمد.',{0:'خطأ: الخلايا الحبيبية بلعمية.',1:'خطأ: تتحرك نحو الميكروب.',2:'خطأ: توجد في الدم.'});
F('علل: لا تستطيع الأجسام المضادة القضاء على الفيروس داخل الخلية.',{0:'خطأ: لا تنشط الفيروس.',2:'خطأ: ترتبط بالفيروس خارج الخلية.',3:'خطأ: لا تحلل الخلية.'});
F('تثبط الاستجابة المناعية بعد زوال الممرض خلايا:',{1:'خطأ: المساعدة تنشط.',2:'خطأ: القاتلة تقتل الخلايا المصابة.',3:'خطأ: خلايا الذاكرة تحتفظ بالتعرف.'});
F('علل: لا تتعرف التائية المساعدة على الأنتيجين مباشرة.',{1:'خطأ: لها مستقبلات.',2:'خطأ: الخلايا حية.',3:'خطأ: مستقبلاتها على الغشاء.'});
F('علل: ظن العلماء أول الأمر أن البروتين هو المادة الوراثية.',{1:'خطأ: DNA موجود في النواة.',2:'خطأ: البروتين يبنى ويهدم.',3:'خطأ: DNA موجود فعلًا.'});
F('علل: تعد كمية DNA دليلًا على أنه المادة الوراثية.',{0:'خطأ: كمية DNA ثابتة.',1:'خطأ: الدليل ليس الكثرة.',2:'خطأ: DNA في النواة.'});
F('علل: لا يمكن القول إن كل الجينات DNA.',{0:'خطأ: DNA وراثي.',1:'خطأ: وجود RNA لا يجعله وراثيًا.',2:'خطأ: البروتين لا يحمل الجينات.'});
F('عومل DNA المنقول من S بإنزيم يحلل البروتين فقط، ثم أضيف إلى R. المتوقع:',{1:'خطأ: DNA لم يتأثر.',2:'خطأ: لا موت لـ R.',3:'خطأ: العكس.'});
F('من وضع نموذج اللولب المزدوج؟',{0:'خطأ: جريفث اكتشف التحول البكتيري.',1:'خطأ: آفري عزل مادة التحول.',2:'خطأ: هيرشي أجرى تجارب الفاج.'});
F('تلف في نفس الموضع على الشريطين معًا. أثره في الإصلاح:',{0:'خطأ: لا قالب سليم.',1:'خطأ: يختلف عن تلف شريط واحد.',2:'خطأ: الهيليكيز يفك اللولب.'});
F('DNA بدائيات النواة شكله:',{0:'خطأ: مزدوج.',1:'خطأ: DNA وليس بروتينًا.',3:'خطأ: الخطي لحقيقيات النواة.'});
F('جينات rRNA في حقيقيات النواة موجودة غالبًا بـ:',{0:'خطأ: تحتاج الخلية كمية كبيرة.',1:'خطأ: أقل من الواقع.',2:'خطأ: موجودة.'});
F('حالة كلاينفلتر هي:',{0:'خطأ: 44+XO تيرنر.',1:'خطأ: 44+XX أنثى طبيعية.',2:'خطأ: 44+XY ذكر طبيعي.'});
})();


;
/* ===== fx_bi2.js ===== */
(function(){const F=FIX;
F('عومل DNA المنقول من S بإنزيم يحلل البروتين فقط، ثم أضيف إلى R. المتوقع:',{1:'خطأ: الإنزيم يحلل البروتين فقط، أما DNA المسؤول عن التحول فسليم فلا يتوقف التحول.',2:'خطأ: لا يوجد ما يقتل بكتيريا R، فالتحول لا يعني موتها.',3:'خطأ: الاتجاه معكوس؛ التي تتحول هي R إلى S.'});
F('DNA بدائيات النواة شكله:',{0:'خطأ: DNA ذو شريطين (مزدوج) وليس مفردًا.',1:'خطأ: المادة الوراثية هي DNA وليست بروتينًا.',3:'خطأ: الشكل الخطي لحقيقيات النواة، وفي البدائيات حلقي.'});
F('تيرنر ينتج عن:',{0:'خطأ: تبديل نيوكليوتيدة طفرة جينية، وتيرنر طفرة عددية.',1:'خطأ: التضاعف الكامل يسمى تعدد الصبغيات.',3:'خطأ: زيادة صبغي جنسي هي كلاينفلتر.'});
F('الطفرة الصبغية في التركيب تشمل:',{1:'خطأ: نقص صبغي كامل طفرة صبغية عددية.',2:'خطأ: تبديل قاعدة طفرة جينية.',3:'خطأ: مضاعفة المجموعة تعدد صبغي (عددية).'});
F('علل: تنتج النباتات متعددة الصبغيات ثمارًا أكبر.',{1:'خطأ: عدد الصبغيات فيها أكبر لا أقل.',2:'خطأ: لا تفقد جيناتها بل تضاعف.',3:'خطأ: لخلاياها نواة كاملة.'});
F('طالب عالج قمة ساق نبات بالكولشيسين. نتيجة متوقعة:',{0:'خطأ: تغيير ترتيب القواعد طفرة جينية، أما الكولشيسين فيمنع تكوين المغزل.',2:'خطأ: لا يموت النبات دائمًا؛ تنقسم خلايا أخرى.',3:'خطأ: يضاعف العدد ولا ينقصه.'});
F('علل: لحقيقيات النواة أكثر من 600 نسخة من جينات rRNA.',{0:'خطأ: يُنسخ RNA من DNA.',1:'خطأ: rRNA ضروري لبناء الريبوسومات.',2:'خطأ: DNA مزدوج الشريط.'});
F('علل: يوجد لكل حمض أميني نوع خاص من tRNA.',{0:'خطأ: لا علاقة لخروجها من الريبوسوم بتخصصها.',2:'خطأ: لـ tRNA شكل ورقة البرسيم.',3:'خطأ: tRNA حمض نووي لا بروتين.'});
F('علل: يمكن أن يزدوج RNA المفرد في بعض أجزائه.',{0:'خطأ: لا علاقة للسكر بالازدواج.',2:'خطأ: RNA في العادة شريط مفرد.',3:'خطأ: RNA لا يحتوي الثايمين بل اليوراسيل.'});
F('الشفرة عالمية تعني:',{1:'خطأ: العالمية تعني أن الشفرة واحدة.',2:'خطأ: تنطبق في الفيروسات أيضًا.',3:'خطأ: الشفرة ثابتة.'});
F('عديد ببتيد من 12 حمضًا أمينيًا يحتاج أقل عدد من نيوكليوتيدات mRNA (دون كودون الوقف):',{0:'خطأ: 96 أكبر بكثير من اللازم.',2:'خطأ: 12 تعني نيوكليوتيدة واحدة لكل حمض، والواقع ثلاث.',3:'خطأ: 24 تعني نيوكليوتيدتين لكل حمض.'});
F('الكودونات التي لا تشفر لحمض أميني:',{0:'خطأ: AUG كودون بدء ويشفر الميثيونين.',1:'خطأ: GGG يشفر الجلايسين.',2:'خطأ: CCA تتابع في نهاية tRNA.'});
F('طفرة غيرت UAC إلى UAA في mRNA وسط الجين. النتيجة المتوقعة:',{0:'خطأ: UAA كودون وقف يوقف الترجمة فيحدث تأثير.',1:'خطأ: الوقف المبكر يقصر البروتين.',3:'خطأ: UAA لا يشفر لحمض أميني.'});
F('بعد تكوين الرابطة يغادر الريبوسوم:',{0:'خطأ: الحمض الأميني يبقى في السلسلة.',1:'خطأ: الوحدة الكبيرة تبقى حتى نهاية الترجمة.',3:'خطأ: mRNA يبقى ويتحرك الريبوسوم عليه.'});
F('عدد مرات تكرار قراءة mRNA واحد بوساطة ريبوسومات متعددة:',{0:'خطأ: يُقرأ مرات كثيرة.',1:'خطأ: لا يهدم أثناء القراءة.',2:'خطأ: تتم القراءة.'});
F('mRNA فيه 30 كودونًا حقيقيًا قبل كودون الوقف. عدد الروابط الببتيدية في الببتيد (دون الميثيونين ا',{0:'خطأ: 31 أكثر من العدد الممكن.',1:'خطأ: 60 ضعف العدد.',3:'خطأ: 30 هو عدد الأحماض وعدد الروابط أقل بواحد.'});
F('يفصل التسخين إلى 100 م شريطي DNA بكسر:',{0:'خطأ: الببتيدية في البروتين.',1:'خطأ: الفوسفاتية تبقى.',2:'خطأ: تبقى سليمة.'});
F('تعرف إنزيمات القصر تتابعًا طوله نحو:',{0:'خطأ: التتابع أقصر من 1000.',2:'خطأ: 100 أطول بكثير.',3:'خطأ: تتابع من نيوكليوتيدتين غير كافٍ.'});
F('الإنزيم الذي يربط قطع DNA:',{1:'خطأ: القصر يقطع.',2:'خطأ: تاك بلمرة تضاعف DNA.',3:'خطأ: النسخ العكسي يصنع DNA من RNA.'});
F('لا تقطع إنزيمات القصر DNA البكتيريا لأن:',{0:'خطأ: الإنزيم موجود.',1:'خطأ: DNA مزدوج.',3:'خطأ: المواقع موجودة لكن معدلة.'});
F('لبناء DNA مكمل لـ mRNA نستخدم:',{1:'خطأ: البلمرة تحتاج قالب DNA.',2:'خطأ: الربط يوصل القطع.',3:'خطأ: القصر يقطع.'});
F('عينتان DNA، الأولى تحتاج 85 م لفصلها بعد التهجين مع الثانية، وأخرى 70 م. أيهما أقرب تطوريًا؟',{0:'خطأ: الثانية أقل التصاقًا.',1:'خطأ: الفرق يدل على اختلاف.',2:'خطأ: يقاس بحرارة الفصل.'});
F('تتابع قطع GAATTC. ماذا يقرأ الشريط المقابل في اتجاه 5 إلى 3؟',{0:'خطأ: AAGCTT موقع إنزيم آخر.',2:'خطأ: CTTAAG قراءة الشريط من 3 إلى 5.',3:'خطأ: TTAAGG ليس مكملًا للتتابع.'});
F('فائدة معرفة جينات الجينوم:',{0:'خطأ: الشفرة ثابتة.',2:'خطأ: لا تزيد الجينات طولًا.',3:'خطأ: لا تلغى الطفرات.'});
F('مجال تثبيت النيتروجين في المحاصيل يهدف إلى:',{0:'خطأ: الهدف ليس الماء.',2:'خطأ: يقلل الأسمدة.',3:'خطأ: لا يغير لون الثمار.'});
F('علل: دراسة الجينوم تفيد دراسة التطور.',{0:'خطأ: الصبغيات تختلف.',2:'خطأ: الجينات لا تختفي.',3:'خطأ: الجينوم متشابه في أجزاء.'});
F('أي المعادن أصلد؟',{0:'خطأ: الكوارتز 7.',1:'خطأ: الكالسيت 3.',2:'خطأ: الجبس 2.'});
F('قطعة زجاج صلادتها 5.5 تخدش:',{0:'خطأ: الكورندوم 9.',2:'خطأ: الكوارتز 7 أصلد من الزجاج.',3:'خطأ: التوباز 8.'});
F('لماذا لا يعتمد على اللون وحده في تعريف الكوارتز؟',{0:'خطأ: للكوارتز ألوان.',1:'خطأ: لونه يتغير بالشوائب.',2:'خطأ: اللون غير ثابت.'});
F('خاصية الطرق والسحب تتميز بها:',{0:'خطأ: الجبس هش.',2:'خطأ: الكوارتز هش.',3:'خطأ: الهاليت هش.'});
F('تحديد الصلادة في الحقل باستخدام الظفر والعملة النحاسية والزجاج يعتبر:',{0:'خطأ: القيم تقريبية.',1:'خطأ: ممكن.',2:'خطأ: عام.'});
F('آخر المعادن تبلورًا في سلسلة بوين:',{1:'خطأ: الأوليفين أولها.',2:'خطأ: البيروكسين ثانيها.',3:'خطأ: الأمفيبول ثالثها.'});
F('الأوبسيديان صخر:',{0:'خطأ: ناري وليس رسوبيًا.',1:'خطأ: ناري.',3:'خطأ: لم يتبلور لسرعة تبريده.'});
F('أشهر الصخور البركانية سطحيًا:',{0:'خطأ: الجرانيت جوفي.',1:'خطأ: الجابرو جوفي.',2:'خطأ: الديوريت جوفي.'});
F('البيوميس خفيف الوزن بسبب:',{1:'خطأ: الحديد يزيد الوزن.',2:'خطأ: التبلور الكامل لا يعطي خفة.',3:'خطأ: العمر لا يفسر الخفة.'});
F('عند ارتفاع السيليكا:',{1:'خطأ: السيليكا تفتح اللون.',2:'خطأ: الحديد يقل.',3:'خطأ: يتغير اللون والوزن.'});
F('صخر لونه فاتح وبه كوارتز كثير ونسيجه خشن:',{0:'خطأ: الجابرو قاعدي داكن.',1:'خطأ: البيريدوتيت فوق قاعدي أسود.',3:'خطأ: البازلت داكن دقيق.'});
F('صخر أسود دقيق النسيج به بيروكسين وفلسبار كلسي:',{0:'خطأ: الجرانيت فاتح.',1:'خطأ: الريوليت فاتح.',2:'خطأ: الديوريت جوفي خشن.'});
F('الصخور الرسوبية الشائعة تشكل نحو:',{1:'خطأ: 50% أقل من الواقع.',2:'خطأ: 10% أقل من الواقع.',3:'خطأ: 1% أقل بكثير.'});
F('الكونجلوميرات تتكون من حبيبات:',{0:'خطأ: الأملاح في المتبخرات.',1:'خطأ: الكوارتز الدقيق في الرمل.',3:'خطأ: الطين الدقيق في الطفل.'});
F('كوارتزيت يتكون من:',{1:'خطأ: الجيري يعطي الرخام.',2:'خطأ: الطفل يعطي الأردواز.',3:'خطأ: البازلت ناري.'});
F('تتحول الأنواع الطينية إلى أردواز عند:',{0:'خطأ: الحرارة الشديدة تنتج نيس.',1:'خطأ: التبخر لا يكون صخرًا متحولًا.',2:'خطأ: تتحول بالتحول الإقليمي.'});
F('ما العلاقة بين الحجر الجيري والرخام؟',{0:'خطأ: الرخام متحول.',2:'خطأ: مختلفان في البنية.',3:'خطأ: الجيري رسوبي.'});
F('الصخر الناري إذا تجوى ونقل وترسب ثم تماسك صار:',{0:'خطأ: يحتاج صهيرًا ليصبح ناريًا.',1:'خطأ: ممكن في دورة الصخور.',2:'خطأ: الناتج صخر وليس معدنًا.'});
})();


;
/* ===== fx_bi3.js ===== */
(function(){const F=FIX;
F('mRNA فيه 30 كودونًا حقيقيًا قبل كودون الوقف. عدد الروابط الببتيدية في الببتيد (دون الميثيونين الأول كاملًا):',{0:'خطأ: 31 أكثر من الممكن؛ عدد الروابط أقل بواحد من عدد الأحماض.',1:'خطأ: 60 ضعف العدد؛ كل كودون يعطي حمضًا واحدًا.',3:'خطأ: 30 هو عدد الأحماض الأمينية، والروابط بينها 29.'});
F('تحديد الصلادة في الحقل باستخدام الظفر والعملة النحاسية والزجاج يعتبر:',{0:'خطأ: القيم تقريبية وليست قياسًا دقيقًا.',1:'خطأ: هذا الاختبار ممكن ويستخدم فعلًا في الحقل.',2:'خطأ: ينطبق على المعادن عمومًا لا الذهب وحده.'});
F('الأوبسيديان صخر:',{1:'خطأ: الأوبسيديان صخر ناري وليس متحولًا.'});
})();


;
/* ===== fxrun.js ===== */
window.applyFixes&&applyFixes();


;
