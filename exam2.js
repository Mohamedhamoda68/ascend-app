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

