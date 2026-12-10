/* ASCEND · تبويب «العب» — لعبة وكروت لكل باب وكل درس
   كل الأسئلة من محتوى التطبيق نفسه (بنك الأسئلة والتدريب) — مفيش أسئلة مخترعة. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
function AD(){return window.AD||{bank:function(s){try{return window.TOOLS.bank(s)}catch(e){return[]}},SUBS:function(){return[]},state:function(){try{return st}catch(e){return window.st||{}}}}}
var GLB={ph:'SUBJ_PH',ch:'SUBJ_CH',bi:'SUBJ_BI',ar:'SUBJ_AR',en:'SUBJ_EN',geo:'SUBJ_GEO'};
function okQ(x){return x&&x.q&&x.o&&x.o.length>1&&typeof x.a==='number'}
/* بنقرا المادة من الـglobal نفسه مش من ALL المحفوظ وقت الإقلاع — عشان الفيزياء
   والكيمياء أسئلتهم بتوصل بعد الإقلاع (V2BANK وملفات ch_q*) */
/* الفيزياء بتيجي من مصدرين: دروس المادة (٧ أبواب: الأول، الثالث، الرابع…) وV2BANK
   (٨ أبواب بترتيب ١..٨). بنوحّد الترقيم على رقم الباب نفسه عشان العنوان والأسئلة يتطابقوا */
var ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن'];
function ordIndex(t){t=String(t||'');for(var i=0;i<ORD.length;i++){if(t.indexOf('الباب '+ORD[i])>=0||t.indexOf(' '+ORD[i])>=0)return i}return -1}
/* بنحفظ عناوين الأبواب الثمانية وقت تحميل الملف قبل ما محتوى المادة يستبدل المادة */
var PH_T0=(function(){try{return ((window.SUBJ_PH&&window.SUBJ_PH.units)||[]).map(function(u){return u.t||''})}catch(e){return[]}})();
function phTitle(ui){var s=window.SUBJ_PH||{},us=s.units||[];
  if(PH_T0[ui]&&ordIndex(PH_T0[ui])===ui)return PH_T0[ui];
  var u=us[ui];
  if(u&&ordIndex(u.t)===ui)return u.t;
  for(var i=0;i<us.length;i++){if(ordIndex(us[i].t)===ui)return us[i].t}
  return 'الباب '+(ORD[ui]||Number(ui)+1);
}
function ownBank(sid){
  var s=window[GLB[sid]]; if(!s)return [];
  var out=[],name=s.name||sid;
  function add(L,sec,ui,li){
    if(!L)return;
    (L.q||[]).forEach(function(q,i){out.push({id:sid+'|'+sec+'|'+ui+'|'+li+'|q'+i,kind:'q',subj:name,sid:sid,q:q.q,o:q.o,a:q.a,why:q.why||'',sec:sec,ui:ui,li:li})});
    (L.qb||[]).forEach(function(q,i){out.push({id:sid+'|'+sec+'|'+ui+'|'+li+'|b'+i,kind:'qb',subj:name,sid:sid,q:q.q,o:q.o,a:q.a,why:q.why||'',sec:sec,ui:ui,li:li})});
  }
  (s.foundation||[]).forEach(function(L,i){add(L,'f',i,0)});
  (s.units||[]).forEach(function(u,ui){
    var key=ui;
    if(sid==='ph'){var oi=ordIndex(u.t);if(oi>=0)key=oi}
    (u.lessons||[]).forEach(function(L,li){add(L,'u',key,li)})
  });
  return out;
}
/* بنك الفيزياء التفاعلي (bank/physics_ch*.js) مخزّن في V2BANK بمفاتيح sid|باب|درس */
function v2Bank(sid){
  var V=window.V2BANK||{},out=[],s=window[GLB[sid]]||{},name=s.name||sid;
  Object.keys(V).forEach(function(k){
    var p=k.split('|'); if(p[0]!==sid)return;
    (V[k]||[]).forEach(function(x,i){out.push({id:'v2|'+k+'|'+i,kind:'v2',subj:name,sid:sid,q:x.q,o:x.o,a:x.a,why:x.why||'',sec:p[2]==='f'?'f':'u',ui:p[1],li:p[2]})});
  });
  return out;
}
/* الأسئلة بتتجمّع من أكتر من مصدر (دروس المادة + بنك اللعبة)، ونفس السؤال ممكن
   ييجي من الاتنين. بنشيل المكرر بمفتاح = نص السؤال + خياراته مرتبة، عشان الرقم
   اللي على الشاشة يبقى عدد أسئلة فريدة فعلًا */
function normQ(t){return String(t||'').replace(/<[^>]*>/g,'').replace(/[\s\u064B-\u0652\u200f\u200e]+/g,' ').trim()}
function qKey(x){return normQ(x.q)+'||'+(x.o||[]).map(normQ).sort().join('|')}
function qbank(sid){
  var out=ownBank(sid).concat(v2Bank(sid)),seen={},uniq=[];
  for(var i=0;i<out.length;i++){
    var x=out[i]; if(!okQ(x))continue;
    var k=qKey(x); if(seen[k])continue;
    seen[k]=1; uniq.push(x);
  }
  return uniq;
}
/* تحميل بنوك الفيزياء والكيمياء مرة واحدة عند فتح تبويب «العب» */
var PHB=['bank/physics_ch1.js','bank/physics_ch2.js','bank/physics_ch3.js','bank/physics_ch4.js','bank/physics_ch5.js','bank/physics_ch6.js','bank/physics_ch7.js','bank/physics_ch8.js'];
var CHB=['ch_q1.js','ch_q2.js','ch_q3.js','ch_q4.js','ch_q5a.js','ch_q5b.js'];
function oneScript(src){return new Promise(function(res){var s=document.createElement('script');s.src=src;s.async=false;s.onload=function(){res(1)};s.onerror=function(){res(0)};(document.body||document.documentElement).appendChild(s)})}
function loadGroup(files,flag){if(window[flag])return Promise.resolve(1);return Promise.all(files.map(oneScript)).then(function(rs){var ok=rs.every(function(x){return x===1});if(ok)window[flag]=1;return ok})}
var banksReady=null,banksTried=false;
function ensureBanks(){
  if(banksReady)return banksReady;
  banksReady=Promise.all([loadGroup(PHB,'__PL_PH'),loadGroup(CHB,'__PL_CH')]).then(function(rs){
    if(!(rs[0]&&rs[1])){banksReady=null}
    return rs;
  });
  return banksReady;
}
function subs(){try{var L=AD().SUBS()||[];if(L.length)return L;var seen={},out=[];(AD().bank()||[]).forEach(function(x){if(x&&x.sid&&!seen[x.sid]){seen[x.sid]=1;out.push({id:x.sid,name:x.subj,units:[]})}});return out}catch(e){return[]}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* نصوص بنك الأسئلة فيها وسوم بسيطة (sub/sup/br) — نسمح بيها بس ونشيل أي حاجة تانية */
function rich(s){return esc(s).replace(/&lt;(\/?)(sub|sup|b|i|em|strong|br)\s*\/?&gt;/gi,function(m,sl,t){return '<'+sl+t.toLowerCase()+'>'})}
/* عزل المقاطع اللاتينية/الرقمية عشان ترتيب الوحدات ميتقلبش جوه جملة عربية */
function bdi(t){return String(t).split(/(<[^>]+>)/).map(function(p){return p.charAt(0)==='<'?p:p.replace(/[A-Za-z0-9][A-Za-z0-9.,%°×÷+\/\-=]*/g,function(r){return '<bdi>'+r+'</bdi>'})}).join('')}
function fmt(s){return bdi(rich(s))}
var KEY='ascend_play_best_v1';
function best(k){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');return o[k]||0}catch(e){return 0}}
function setBest(k,v){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');if(v>(o[k]||0)){o[k]=v;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- تجميع الأسئلة ---------- */
function unitTitle(s,ui){try{if(ui==='f')return 'تأسيسي';if(s.id==='ph')return phTitle(Number(ui));var u=(s.units||[])[ui];return u&&u.t?u.t:'باب '+(Number(ui)+1)}catch(e){return 'باب'}}
function pick(sid,ui,sec){
  var all=qbank(sid);
  return all.filter(function(x){
    if(sec==='f')return x.sec==='f';
    return x.sec!=='f'&&String(x.ui)===String(ui);
  });
}
/* باب أسئلته قليلة: نكمّل من باقي أسئلة المادة عشان كل باب يبقى فيه لعبة وكروت */
var noPool=false; /* جوّه لعبة/كروت الدرس مفيش سحب من برّه الدرس */
function poolFor(sid,g){
  var own=pick(sid,g);
  if(own.length>=3||noPool)return{list:own,own:own.length,pooled:0};
  var seen={}; own.forEach(function(x){seen[qKey(x)]=1});
  var rest=shuf(qbank(sid).filter(function(x){return !seen[qKey(x)]}));
  var add=rest.slice(0,Math.max(3-own.length,0));
  return{list:own.concat(add),own:own.length,pooled:add.length};
}
function lessonQs(sid,sec,ui,li){
  return qbank(sid).filter(function(x){return x.sec===sec&&String(x.ui)===String(ui)&&String(x.li)===String(li)});
}

/* ---------- شاشة العب ---------- */
function screen(){
  var main=$('#main'); if(!main)return;
  document.body.classList.add('pl-dark');
  document.body.classList.remove('v2les','v2home','v2sub','v2chap','v2files','v2unit','v2tool');
  if(window.AD_CONTENT_READY&&!window.AD_CONTENT_READY()){
    main.innerHTML='<div class="pl-load"><div class="pl-spin"></div><b>بنجهّز الأسئلة…</b><span>بنحمّل بنك أسئلة المواد أول مرة. ثواني.</span></div>';
    (window.AD_LOAD_CONTENT?window.AD_LOAD_CONTENT():Promise.resolve()).then(function(){
      var S0=AD().state(); if(S0&&S0.play)screen();
    });
    return;
  }
  if(!window.__PL_PH||!window.__PL_CH){
    if(banksTried){
      /* فشل تحميل البنوك — نعرض المتاح بدل ما نلفّ في حلقة */
    }else{
      banksTried=true;
      main.innerHTML='<div class="pl-load"><div class="pl-spin"></div><b>بنجهّز الألعاب…</b><span>بنحمّل بنك أسئلة الفيزياء والكيمياء أول مرة. ثواني.</span></div>';
      var pc=(window.AD_LOAD_CONTENT?window.AD_LOAD_CONTENT():Promise.resolve(true));
      pc.then(function(){return ensureBanks()}).then(function(){
        var S1=AD().state(); if(S1&&S1.play)screen();
      });
      return;
    }
  }
  var S=subs(),rows='',tot=0,chap=0;
  S.forEach(function(s){
    var items=qbank(s.id); if(!items.length)return;
    var groups={};
    items.forEach(function(x){var g=x.sec==='f'?'f':String(x.ui);(groups[g]=groups[g]||[]).push(x)});
    var cards='';
    Object.keys(groups).forEach(function(g){
      var list=groups[g]; if(!list.length)return;
      var pf=poolFor(s.id,g);
      chap++; tot+=list.length;
      var k=s.id+'|'+g, b=best(k);
      var qline=pf.pooled?('<b>'+list.length+'</b> سؤال في الباب + <b>'+pf.pooled+'</b> من باقي المادة'):(list.length+' سؤال');
      cards+='<div class="pl-chap">'+
        '<div class="pl-ct"><b>'+esc(unitTitle(s,g))+'</b><span>'+qline+(b?' • أفضل نتيجة '+b+'%':'')+'</span></div>'+
        '<div class="pl-ca">'+
          '<button class="pl-b g" onclick="PLAY.game(\''+s.id+'\',\''+g+'\')"><span class="pl-bi">▶</span> العب</button>'+
          '<button class="pl-b c" onclick="PLAY.cards(\''+s.id+'\',\''+g+'\')"><span class="pl-bi">▤</span> كروت</button>'+
        '</div></div>';
    });
    if(!cards)return;
    rows+='<section class="pl-sub"><h3 class="sec">'+esc(s.name)+'</h3>'+cards+'</section>';
  });
  main.innerHTML='<div class="pl-hero"><div class="pl-hi">🎮</div><div><b>العب وذاكر</b>'+
    '<span>لعبة سريعة وكروت مراجعة لكل باب ولكل درس — الأسئلة من محتوى المنهج نفسه.</span></div></div>'+
    '<div class="pl-stats"><div><b>'+chap+'</b><span>باب فيه لعبة</span></div><div><b>'+tot+'</b><span>سؤال متاح</span></div></div>'+
    (rows||'<div class="card"><b>لسه مفيش أسئلة كفاية</b><div class="mut">اللعبة والكروت بتتفتح لما يكون للباب ٣ أسئلة على الأقل في بنك الأسئلة.</div></div>')+
    '<div class="mut" style="margin:16px 4px 0;font-size:13px">الأسئلة والاختيارات زي ما هي في الدرس. النتيجة بتتحفظ على جهازك بس.</div>';
}

/* ---------- الأوفرلاي ---------- */
function ov(html){
  var old=document.getElementById('plOv'); if(old)old.remove();
  var d=document.createElement('div'); d.id='plOv'; d.className='pl-ov'; d.innerHTML='<div class="pl-box">'+html+'</div>';
  document.body.appendChild(d); document.body.style.overflow='hidden';
  d.addEventListener('click',function(e){if(e.target===d)close()});
  return d;
}
function close(){var d=document.getElementById('plOv'); if(d)d.remove(); document.body.style.overflow=''; if(window.clearInterval)clearInterval(T)}
var T=null,ST=null;

/* ---------- اللعبة ---------- */
function game(sid,g){
  var s=subs().filter(function(x){return x.id===sid})[0]||{name:sid};
  var all=poolFor(sid,g).list; if(all.length<3){alert('الأسئلة مش كفاية في الباب ده');return}
  var list=shuf(all).slice(0,10);
  var key=sid+'|'+g, i=0, score=0, hearts=3, lock=false;
  function head(){return '<div class="pl-top"><button class="pl-x" onclick="PLAY.close()" aria-label="إغلاق">✕</button>'+
    '<div class="pl-tt"><b>'+esc(s.name)+' • '+esc(unitTitle(s,g))+'</b><span>سؤال <b id="plN">'+(i+1)+'</b> من '+list.length+'</span></div>'+
    '<div class="pl-hp">'+Array(3).fill(0).map(function(_,k){return '<i class="'+(k<hearts?'on':'')+'">♥</i>'}).join('')+'</div></div>'+
    '<div class="pl-prog"><i id="plP" style="width:'+Math.round(100*i/list.length)+'%"></i></div>'}
  function q(){
    var x=list[i]; lock=false;
    var h=head()+'<div class="pl-q">'+fmt(x.q)+'</div><div class="pl-opts">'+
      x.o.map(function(o,j){return '<button class="pl-o" data-j="'+j+'" onclick="PLAY._ans('+j+')">'+fmt(o)+'</button>'}).join('')+
      '</div><div class="pl-why" id="plWhy" hidden></div>'+
      '<div class="pl-foot"><span class="pl-tm" id="plTm">٢٥</span><button class="pl-next" id="plNext" onclick="PLAY._next()" hidden>التالي</button></div>';
    ov(h);
    window._plAns=x.a; window._plWhy=x.why||('الإجابة الصحيحة: '+x.o[x.a]);
    var t=25; var tm=document.getElementById('plTm');
    if(T)clearInterval(T);
    T=setInterval(function(){t--; if(tm)tm.textContent=t; if(t<=0){clearInterval(T); if(!lock)answer(-1)}},1000);
  }
  function answer(j){
    lock=true; if(T)clearInterval(T);
    var x=list[i], ok=j===x.a;
    document.querySelectorAll('.pl-o').forEach(function(b,idx){
      if(idx===x.a)b.classList.add('ok');
      else if(idx===j)b.classList.add('bad');
      b.disabled=true;
    });
    var w=document.getElementById('plWhy'); if(w){w.hidden=false; w.innerHTML=(ok?'<b class="ok">صح ✔</b> ':'<b class="bad">غلط ✘</b> ')+fmt(window._plWhy)}
    if(ok)score++; else hearts--;
    var hp=document.querySelector('.pl-hp'); if(hp)hp.innerHTML=Array(3).fill(0).map(function(_,k){return '<i class="'+(k<hearts?'on':'')+'">♥</i>'}).join('');
    var nx=document.getElementById('plNext'); if(nx)nx.hidden=false;
    if(hearts<=0&&nx){nx.textContent='شوف النتيجة'}
  }
  function next(){
    if(hearts<=0)return result();
    i++;
    if(i>=list.length)return result();
    q();
  }
  function result(){
    if(T)clearInterval(T);
    var pct=Math.round(100*score/list.length); var b=best(key);
    if(pct>b){setBest(key,pct);b=pct}
    ov('<div class="pl-res"><div class="pl-rk">'+(pct>=80?'🏆':pct>=50?'👏':'💪')+'</div>'+
      '<b class="pl-rp">'+pct+'%</b><span>'+score+' صح من '+list.length+' • أفضل نتيجة '+b+'%</span>'+
      '<div class="pl-ra"><button class="pl-b g" onclick="PLAY.game(\''+sid+'\',\''+g+'\')">العب تاني</button>'+
      '<button class="pl-b c" onclick="PLAY.cards(\''+sid+'\',\''+g+'\')">كروت الباب</button>'+
      '<button class="pl-b" onclick="PLAY.close()">إغلاق</button></div></div>');
  }
  PLAY._ans=answer; PLAY._next=next;
  q();
}

/* ---------- الكروت ---------- */
function cards(sid,g){
  var s=subs().filter(function(x){return x.id===sid})[0]||{name:sid};
  var list=shuf(poolFor(sid,g).list); if(!list.length){alert('مفيش أسئلة للباب ده');return}
  var i=0,flip=false;
  function draw(){
    var x=list[i];
    ov('<div class="pl-top"><button class="pl-x" onclick="PLAY.close()" aria-label="إغلاق">✕</button>'+
      '<div class="pl-tt"><b>كروت • '+esc(s.name)+'</b><span>'+esc(unitTitle(s,g))+'</span></div>'+
      '<div class="pl-cn">'+(i+1)+'/'+list.length+'</div></div>'+
      '<div class="pl-card '+(flip?'flip':'')+'" onclick="PLAY._flip()">'+
        '<div class="pl-face front"><small>السؤال</small><div>'+fmt(x.q)+'</div><span class="pl-hint">اضغط للكشف</span></div>'+
        '<div class="pl-face back"><small>الإجابة</small><div class="pl-an">'+rich(x.o[x.a])+'</div>'+
        '<p>'+fmt(x.why||'')+'</p></div>'+
      '</div>'+
      '<div class="pl-cbar"><button class="pl-b" onclick="PLAY._prev()">السابق</button>'+
      '<button class="pl-b g" onclick="PLAY._flip()">اقلب</button>'+
      '<button class="pl-b" onclick="PLAY._nextc()">التالي</button></div>');
  }
  PLAY._flip=function(){flip=!flip;draw()};
  PLAY._prev=function(){i=(i-1+list.length)%list.length;flip=false;draw()};
  PLAY._nextc=function(){i=(i+1)%list.length;flip=false;draw()};
  draw();
}

/* ---------- أزرار الدرس ---------- */
function chapKey(ST){
  if(ST.sec==='f')return 'f';
  var s=window[GLB[ST.s]]||{};
  if(ST.s==='ph'){var t=((s.units||[])[ST.i]||{}).t;var oi=ordIndex(t);if(oi>=0)return String(oi)}
  return String(ST.i);
}
function skin(){
  if(!(AD().state()&&AD().state().play))document.body.classList.remove('pl-dark');
  var bar=document.getElementById('plLessonBar');
  var ST=AD().state();
  var onLesson=ST&&ST.s&&ST.sec!=null&&!ST.tool&&!st.subjects&&!st.files&&!st.videos&&!ST.myfiles&&!ST.backlog&&!ST.play;
  var main=$('#main');
  if(!onLesson||!main){if(bar)bar.remove();return}
  if(bar)return;
  var n=lessonQs(ST.s,ST.sec,ST.i,ST.l).length;
  if(n<1&&window.AD_CONTENT_READY&&!window.AD_CONTENT_READY()){
    try{window.AD_LOAD_CONTENT&&window.AD_LOAD_CONTENT().then(function(){setTimeout(function(){try{skin()}catch(e){}},200)})}catch(e){}
    return;
  }
  var g=chapKey(ST);
  var left;
  if(n>=3){
    left='<button class="pl-b g" onclick="PLAY.gameL()"><span class="pl-bi">▶</span> لعبة الدرس ('+n+')</button>'+
         '<button class="pl-b c" onclick="PLAY.cardsL()"><span class="pl-bi">▤</span> كروت الدرس ('+n+')</button>';
  }else if(n>0){
    left='<button class="pl-b g" onclick="PLAY.gameCh()"><span class="pl-bi">▶</span> لعبة الباب</button>'+
         '<button class="pl-b c" onclick="PLAY.cardsL()"><span class="pl-bi">▤</span> كروت الدرس ('+n+')</button>';
  }else{
    left='<button class="pl-b g" onclick="PLAY.gameCh()"><span class="pl-bi">▶</span> لعبة الباب</button>'+
         '<button class="pl-b c" onclick="PLAY.cardsCh()"><span class="pl-bi">▤</span> كروت الباب</button>';
  }
  var d=document.createElement('div'); d.id='plLessonBar'; d.className='pl-lbar';
  d.innerHTML=left;
  var hero=main.querySelector('.v2hero')||main.querySelector('.u3hdr');
  if(hero&&hero.parentNode) hero.parentNode.insertBefore(d,hero.nextSibling);
  else main.insertBefore(d,main.firstChild);
}
function gameCh(){var ST=AD().state();game(ST.s,chapKey(ST))}
function cardsCh(){var ST=AD().state();cards(ST.s,chapKey(ST))}

function gameL(){
  var ST=AD().state(); var list=lessonQs(ST.s,ST.sec,ST.i,ST.l); if(list.length<3)return;
  var s=subs().filter(function(x){return x.id===ST.s})[0]||{name:ST.s};
  var g=(ST.sec==='f')?'f':String(ST.i);
  // لعبة على أسئلة الدرس بس
  var saved=pick;
  pick=function(){return lessonQs(ST.s,ST.sec,ST.i,ST.l)};noPool=true;
  try{game(ST.s,g)}finally{pick=saved;noPool=false}
}
function cardsL(){
  var ST=AD().state(); var list=lessonQs(ST.s,ST.sec,ST.i,ST.l); if(!list.length)return;
  var s=subs().filter(function(x){return x.id===ST.s})[0]||{name:ST.s};
  var g=(st.sec==='f')?'f':String(st.i);
  var saved=pick; pick=function(){return lessonQs(st.s,st.sec,st.i,st.l)};noPool=true;
  try{cards(st.s,g)}finally{pick=saved;noPool=false}
}

window.PLAY={screen:screen,game:game,cards:cards,close:close,skin:skin,gameL:gameL,cardsL:cardsL,gameCh:gameCh,cardsCh:cardsCh,_ans:null,_next:null,_flip:null,_prev:null,_nextc:null};
})();
