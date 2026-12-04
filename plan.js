// ASCEND: day-by-day study plan from today to the exam date. Stored in tools().plan (included in backup).
(function(){
var DAYMS=864e5,PER=45,REV=21;
function dk(d){return NBx.dayKey(d)}
function fromKey(k){var p=k.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function today0(){var d=new Date();d.setHours(0,0,0,0);return d}
function defExam(){var d=new Date();var y=d.getFullYear();var e=new Date(y,5,12);if(e<=new Date(d.getTime()+30*DAYMS))e=new Date(y+1,5,12);return dk(e)}
function getPlan(){var t=NBx.tools();return t.plan||null}
function setPlan(p){var t=NBx.tools();t.plan=p;NBx.saveTools(t)}
function remaining(){var out=[];ALL.forEach(function(s){seq(s).forEach(function(x){var k=key(s.id,x[0],x[1],x[2]);if(!S.done[k])out.push({s:s.id,k:k,x:x})})});return out}
function gen(exam,rest,keepToday){
 var start=today0(),ex=fromKey(exam);
 var revStart=new Date(ex.getTime()-REV*DAYMS);
 if(revStart<=new Date(start.getTime()+7*DAYMS))revStart=new Date(ex.getTime()-Math.max(3,Math.floor((ex-start)/DAYMS/4))*DAYMS);
 var days=[];for(var d=new Date(start);d<revStart;d=new Date(d.getTime()+DAYMS)){if(rest!==-1&&d.getDay()===rest)continue;days.push(dk(d))}
 var bySub={};remaining().forEach(function(o){(bySub[o.s]=bySub[o.s]||[]).push(o)});
 var tot=0,ids=Object.keys(bySub);ids.forEach(function(i){bySub[i].n0=bySub[i].length;tot+=bySub[i].length});
 var order=[];
 while(order.length<tot){var best=null,br=-1;ids.forEach(function(i){var a=bySub[i];if(!a.length)return;var r=a.length/a.n0;if(r>br){br=r;best=i}});order.push(bySub[best].shift())}
 var per=days.length?Math.max(1,Math.ceil(tot/days.length)):tot;
 var plan={exam:exam,rest:rest,gen:dk(start),days:{},rdone:{}};
 var di=0;order.forEach(function(o,i){var d=days[Math.min(days.length-1,Math.floor(i/per))];if(!d)d=dk(start);(plan.days[d]=plan.days[d]||[]).push({s:o.s,k:o.k,x:o.x})});
 // revision phase
 var n=0;for(var d2=new Date(revStart);d2<ex;d2=new Date(d2.getTime()+DAYMS)){var k=dk(d2);var sid=ALL[n%ALL.length].id;var arr=plan.days[k]=plan.days[k]||[];
  if(n%3===2)arr.push({rev:'exam',s:sid});else{arr.push({rev:'review',s:sid});arr.push({rev:'review',s:ALL[(n+1)%ALL.length].id})}
  n++}
 plan.days[dk(ex)]=[{rev:'last'}];
 return plan}
function ensure(){var p=getPlan();if(!p){p=gen(defExam(),5);p.v=2;setPlan(p)}else if(p.v!==2){var ex=p.exam,rs=p.rest;if(fromKey(ex)<=new Date(today0().getTime()+30*DAYMS))ex=defExam();var np=gen(ex,rs);np.v=2;if(p.rdone)np.rdone={};p=np;setPlan(p)}return p}
function subj(id){return ALL.find(function(s){return s.id==id})}
function itemView(o,ix,k){
 if(o.rev){var sb=o.s&&subj(o.s);var txt=o.rev=='exam'?'امتحان تجريبي: '+(sb?sb.name:''):o.rev=='last'?'يوم الامتحان: راجع ملخصاتك ونم مبكرًا':'مراجعة: '+(sb?sb.name:'');var dn=!!(getPlan().rdone||{})[k+'#'+ix];
  return {sub:sb?sb.name:'',col:sb?SC[sb.id]:'#F4C65B',title:txt,m:o.rev=='last'?0:o.rev=='exam'?60:40,done:dn,rev:1,tok:k+'#'+ix,go:o.rev=='exam'?"st={tool:'examHome'};R()":sb?"st={s:'"+sb.id+"',sec:null,i:null,l:null};R()":''}}
 var s=subj(o.s),L=s&&getL(s,o.x[0],o.x[1],o.x[2]);
 return {sub:s?s.name:'',col:s?SC[s.id]:'#22d3ee',title:L?L.t:'درس',m:PER,done:!!S.done[o.k],rev:0,k:o.k,go:s?goStr(s.id,o.x):''}}
function dayItems(k){var p=ensure();return (p.days[k]||[]).map(function(o,ix){return itemView(o,ix,k)})}
function dname(k){return fromKey(k).toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}
function row(v,from){var tok=v.rev?"'"+v.tok+"'":"'"+v.k+"'";
 return '<div class="task" style="--c:'+v.col+'"><span class="tm">'+(v.rev?'':'')+'</span><div style="flex:1;min-width:0"><b style="unicode-bidi:plaintext">'+(v.go?'<a href="#" onclick="'+v.go+';return false" style="color:inherit">'+esc(v.title)+'</a>':esc(v.title))+'</b><div class="mut" style="font-size:13px">'+esc(v.sub)+(v.m?' • '+v.m+' دقيقة':'')+'</div></div><button class="chk '+(v.done?'on':'')+'" onclick="TOOLS.planTog('+tok+','+(v.rev?1:0)+')" aria-label="'+(v.done?'إلغاء الإنجاز':'تعليم كمنتهية')+'" aria-pressed="'+v.done+'">'+(v.done?ic('check'):'')+'</button></div>'}
var T=window.TOOLS;function head(i,t,sub){return '<div class="card"><h3 style="margin:0 0 4px">'+(typeof icm=='function'?icm(i,'vertical-align:-5px;color:var(--cy)')+' ':'')+t+'</h3><div class="mut">'+sub+'</div></div>'}
T.planTog=function(tok,rev){var p=ensure();if(rev){p.rdone=p.rdone||{};if(p.rdone[tok])delete p.rdone[tok];else p.rdone[tok]=1;setPlan(p);R()}else{toggleDone(tok)}};
T.planSet=function(){var e=document.getElementById('pl_ex').value,r=+document.getElementById('pl_rest').value;if(!e){NBx.toast('اختر تاريخ الامتحان');return}var ex=fromKey(e);if(ex<=today0()){NBx.toast('تاريخ الامتحان يجب أن يكون بعد اليوم');return}
 NBx.dialog({title:'إعادة بناء الخطة؟',body:'ستُعاد جدولة الدروس غير المنتهية من اليوم حتى تاريخ الامتحان. الدروس المكتملة لا تتأثر.',okText:'أعد البناء',ok:function(){var np=gen(e,r);np.v=2;setPlan(np);T.sched();NBx.toast('تم بناء الخطة')}})};
T.planRe=function(){var p=ensure();var np=gen(p.exam,p.rest);np.v=2;setPlan(np);T.sched();NBx.toast('أُعيد توزيع الدروس المتبقية')};
function overdue(){var p=ensure(),t=dk(today0()),out=[];Object.keys(p.days).sort().forEach(function(k){if(k>=t)return;p.days[k].forEach(function(o,ix){if(o.rev)return;if(!S.done[o.k])out.push(Object.assign(itemView(o,ix,k),{day:k}))})});return out}
T.sched=function(){
 var p=ensure(),td=dk(today0()),ex=fromKey(p.exam),left=Math.max(0,Math.ceil((ex-today0())/DAYMS));
 var tot=ALL.reduce(function(a,s){return a+prog(s)[1]},0),dn=ALL.reduce(function(a,s){return a+prog(s)[0]},0);
 var todayV=dayItems(td),od=overdue();
 var h=head('cal','خطة المذاكرة','خطة يومية من اليوم حتى يوم الامتحان. علّم الدرس كمنتهٍ هنا أو من صفحة الدرس.');
 h+='<div class="card"><div class="row spread"><b>المتبقي حتى الامتحان</b><span class="tag e">'+left+' يوم</span></div><div class="mut" style="margin-top6px">تاريخ الامتحان المضبوط: '+dname(p.exam)+' • أنجزت '+dn+' من '+tot+' درسًا</div><div class="bar e" style="margin:10px 0"><i style="width:'+Math.round(100*dn/Math.max(1,tot))+'%"></i></div></div>';
 if(od.length)h+='<div class="card warn"><b>دروس متأخرة ('+od.length+')</b>'+od.slice(0,6).map(function(v){return '<div class="mut" style="margin-top:4px">'+dname(v.day)+' — '+esc(v.sub)+': '+esc(v.title)+'</div>'}).join('')+(od.length>6?'<div class="mut">و'+(od.length-6)+' أخرى</div>':'')+'<button class="btn pri" style="margin-top:10px" onclick="TOOLS.planRe()">أعد توزيع المتبقي من اليوم</button></div>';
 h+='<div class="card"><div class="row spread"><b>اليوم: '+dname(td)+'</b><span class="tag e">'+todayV.filter(function(v){return v.done}).length+'/'+todayV.length+'</span></div><div style="margin-top:10px">'+(todayV.length?todayV.map(function(v){return row(v)}).join(''):'<div class="mut">يوم راحة. استرح وراجع ما تعلمته إن أحببت.</div>')+'</div></div>';
 var up='';for(var i=1;i<=7;i++){var d=new Date(today0().getTime()+i*DAYMS),k=dk(d);if(d>ex)break;var v=dayItems(k);up+='<div class="dayg"><div class="row spread"><b>'+dname(k)+'</b><span class="mut" style="font-size:13px">'+(v.length?v.length+' مهام':'راحة')+'</span></div>'+v.map(function(x){return row(x)}).join('')+'</div>'}
 h+='<h3 class="sec">الأيام القادمة</h3>'+up;
 // months overview
 var months={};Object.keys(p.days).sort().forEach(function(k){if(k<=dk(new Date(today0().getTime()+7*DAYMS)))return;var m=k.slice(0,7);(months[m]=months[m]||[]).push(k)});
 var mh='';Object.keys(months).forEach(function(m){var ks=months[m],cnt=ks.reduce(function(a,k){return a+p.days[k].length},0);mh+='<details class="card"><summary><b>'+fromKey(m+'-01').toLocaleDateString('ar-EG',{month:'long',year:'numeric'})+'</b> <span class="tag">'+cnt+' مهمة</span></summary>'+ks.map(function(k){var v=dayItems(k);return '<div class="dayg"><b>'+dname(k)+'</b>'+v.map(function(x){return row(x)}).join('')+'</div>'}).join('')+'</details>'});
 if(mh)h+='<h3 class="sec">باقي الخطة</h3>'+mh;
 h+='<div class="card"><h3 style="margin-top:0">إعدادات الخطة</h3><div class="mut" style="margin-bottom:8px">التاريخ المبدئي تقدير لموعد امتحانات الثانوية العامة (منتصف يونيو). عدّله إلى موعدك الرسمي.</div><div class="row" style="gap:10px"><label class="mut">تاريخ الامتحان <input id="pl_ex" type="date" value="'+p.exam+'"></label><label class="mut">يوم الراحة <select id="pl_rest">'+[['5','الجمعة'],['6','السبت'],['0','الأحد'],['-1','بدون راحة']].map(function(x){return '<option value="'+x[0]+'" '+(String(p.rest)==x[0]?'selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label><button class="btn pri" onclick="TOOLS.planSet()">أعد بناء الخطة</button></div></div>';
 document.getElementById('main').innerHTML=h};
// home integration
window.schedInfo=function(){var p=ensure(),t=dk(today0()),ti=dayItems(t);window.__planToday=ti;var od=overdue();return{items:ti,today:ti.map(function(v,i){return{t:'',s:v.sub,note:v.title,m:v.m,done:v.done,i:i}}),overdue:od.map(function(v){return{d:dname(v.day),t:'',s:v.sub+': '+v.title}})}};
T.togS=function(i,from){var v=(window.__planToday||[])[i];if(!v)return;if(v.rev)T.planTog(v.tok,1);else toggleDone(v.k)};
})();

