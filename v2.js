/* ASCEND v2 — lesson page + question page skin. Additive: wraps R(), never replaces existing screens. */
(function(){
  var V2 = window.V2 = {};
  var ESC=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  function blobs(){
    if(document.getElementById('v2blobs')) return;
    var d=document.createElement('div'); d.id='v2blobs';
    d.innerHTML='<div class="v2blob a"></div><div class="v2blob b"></div><div class="v2blob c"></div><div class="v2blob d"></div>';
    document.body.appendChild(d);
  }
  function name(){ try{ var s=NBx.settings(); return (s&&s.name)||''; }catch(e){ return ''; } }
  function streak(){
    try{ var T=NBx.tools()||{}; var days=(T.streak&&T.streak.days)||0; if(days>0) return days+' أيام ورا بعض'; }catch(e){}
    return 'يلا نبدأ';
  }
  function cur(){ return window.NB_CURRENT_LESSON||null; }
  function lessonFiles(){
    var c=cur(); if(!c||!c.lesson) return [];
    return ((c.lesson.pdfs)||[]).filter(function(f){return f&&f.p});
  }
  function qset(){
    var c=cur(); if(!c||!c.lesson) return {list:[],kind:'q'};
    var L=c.lesson;
    if(L.q&&L.q.length) return {list:L.q,kind:'q'};
    if(L.qb&&L.qb.length) return {list:L.qb,kind:'qb'};
    return {list:[],kind:'q'};
  }

  /* ---------- lesson page ---------- */
  V2.skin=function(){
    var main=document.getElementById('main'); if(!main) return;
    var isLesson = !!(st && st.s && st.sec!=null && !st.tool && !st.subjects && !st.files && !st.videos && !st.myfiles && !st.backlog);
    if(!isLesson){ document.body.classList.remove('v2les'); var b=document.getElementById('v2blobs'); if(b) b.remove(); return; }
    document.body.classList.add('v2les'); blobs();
    if(main.querySelector('.v2head')) return;
    var c=cur(); if(!c) return;
    var nm=name()||'بيك';
    var head='<div class="v2head"><div><div class="hi">أهلًا يا</div><div class="nm">'+ESC(nm)+'</div></div>'+
      '<div style="display:flex;align-items:center"><div class="v2streak"><svg width="13" height="13" viewBox="0 0 24 24" fill="#E08A2E"><path d="M12 2c.6 3.2-1.8 4.4-3.2 6.2C7.3 10 6 11.7 6 14a6 6 0 0 0 12 0c0-2.6-1.4-4.4-2.9-6-.6-.7-1.2-1.4-1.6-2.1-1 1.3-1.5 2.6-1.5 4 0 .8-.6 1.3-1.2 1.1-.8-.2-1.3-1-1.3-1.9C9.5 7.3 10.6 4.4 12 2z"/></svg>'+ESC(streak())+'</div>'+
      '<button class="v2menu" aria-label="القائمة" onclick="nbxToggleMenu()"><svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div>';
    main.insertAdjacentHTML('afterbegin', head);
    var hero=main.querySelector('.u3hdr');
    var files=lessonFiles(), Q=qset();
    if(hero && !hero.querySelector('.v2heroact')){
      var pages=files.reduce(function(a,f){return a+(+f.pg||0)},0);
      hero.insertAdjacentHTML('beforeend','<div class="v2heroact"><button class="v2cta" onclick="V2.openFirst()">كمّل</button>'+
        (Q.list.length?'<button class="v2ghost" onclick="V2.openQuiz()">تدريب سريع</button>':'')+'</div>');
    }
    var hdr=main.querySelector('.u3hdr');
    if(hdr && !main.querySelector('.v2note')){
      var pages2=files.reduce(function(a,f){return a+(+f.pg||0)},0);
      var done=false; try{ done=!!S.done[key(c.s,c.sec,c.i,c.l)]; }catch(e){}
      var msg = files.length? ('الدرس فيه <b>'+files.length+' ملفات</b>'+(pages2?' · '+pages2+' صفحة':'')+(Q.list.length?' · '+Q.list.length+' سؤال تدريب':'')+(done?' · <b>خلصته</b>':'')) : 'الدرس لسه من غير ملفات.';
      hdr.insertAdjacentHTML('afterend','<div class="v2note">'+msg+'</div>');
    }
    if(!main.querySelector('.v2sec')){
      var anchor=main.querySelector('.u2tabs');
      var secH='<div class="v2sec"><h3>محتوى الدرس</h3><span>'+files.length+' ملفات</span></div>';
      if(anchor) anchor.insertAdjacentHTML('beforebegin',secH);
    }
  };
  V2.openFirst=function(){
    var b=document.querySelector('#main .u5open'); if(b){ b.click(); return; }
    var f=lessonFiles()[0]; if(f && window.NBPDF) NBPDF.open(String(f.p).replace(/'/g,''), String(f.t||'').replace(/'/g,''));
  };
  V2.openQuiz=function(){
    var Q=qset(); if(!Q.list.length){ try{NBx.toast('مفيش أسئلة تدريب للدرس ده لسه')}catch(e){} return; }
    V2.qi=0; V2.state={}; V2.quiz();
  };
  V2.closeQuiz=function(){
    var c=cur(); document.body.classList.remove('v2q');
    if(c){ st={s:c.s,sec:c.sec,i:c.i,l:c.l}; } else { st={}; }
    R();
  };
  V2.quiz=function(){
    var c=cur(); if(!c){ st={}; return R(); }
    var Q=qset(); var q=Q.list[V2.qi]; if(!q){ V2.closeQuiz(); return; }
    document.body.classList.add('v2q'); document.body.classList.remove('v2les'); blobs();
    var main=document.getElementById('main'); if(!main) return;
    var answered=V2.state[V2.qi];
    var pct=Math.round(100*(V2.qi+1)/Q.list.length);
    var tags='';
    if(Q.kind==='qb'&&q.lv){ tags+='<span class="v2tag" style="background:#F1E9FA;color:#6B2D8C">'+ESC(['','سهل','متوسط','صعب','تحدٍّ'][q.lv]||'غير مصنف')+'</span>'; }
    if(q.sr&&q.sr.k) tags+='<span class="v2tag" style="background:#E9F6EE;color:#1F7A4D">'+ESC(q.sr.k)+'</span>';
    tags+='<span class="v2tag" style="background:#F0EEF5;color:#6B6F80">تدريب من إعداد التطبيق</span>';
    var opts=q.o.map(function(o,j){
      var cls='v2opt', mark='';
      if(answered!=null){ if(j===q.a){cls+=' ok'; mark='<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M5 13l4.5 4.5L19 7"/></svg>';} else if(j===answered){cls+=' no'; mark='<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg>';} }
      return '<button class="'+cls+'" '+(answered!=null?'disabled':'')+' onclick="V2.answer('+j+')"><span class="rd">'+mark+'</span><span>'+ESC(o)+'</span></button>';
    }).join('');
    var why='';
    if(answered!=null){
      var ok=answered===q.a;
      var src=q.sr&&q.sr.s?('<span class="v2src"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8A6A24" stroke-width="2"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z"/><path d="M8 7h7"/></svg>'+ESC(q.sr.s)+'</span>'):'';
      why='<div class="v2why"><h3 class="'+(ok?'':'bad')+'">'+(ok?'برافو عليك!':'مش المرة دي')+'</h3><p>'+ESC(q.why||('الإجابة الصحيحة: '+q.o[q.a]))+'</p>'+src+'</div>'+
        '<div class="v2ask"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A3E9D" stroke-width="2"><path d="M21 12a8 8 0 1 1-3.2-6.4"/><path d="M3.5 20.5 5 16l1.6 1.6L3.5 20.5z"/></svg></div><div class="tx">مش فاهم؟ ارجع للشرح واقرا الجزء ده تاني</div><button class="v2ghost" style="background:#fff;color:#7A3E9D;padding:9px 14px" onclick="V2.closeQuiz()">ارجع ›</button></div>';
    }
    main.innerHTML='<div class="v2qhead"><button class="v2qx" aria-label="إغلاق" onclick="V2.closeQuiz()"><svg width="14" height="14" viewBox="0 0 24 24" stroke="#6B6F80" stroke-width="2.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<div class="v2qbar"><i style="width:'+pct+'%"></i></div><div class="v2qcount">'+ESC((V2.qi+1)+' / '+Q.list.length)+'</div></div>'+
      '<div class="v2tags">'+tags+'</div>'+
      '<div class="v2qt">'+ESC(q.q)+'</div>'+
      opts+why+
      '<button class="v2next" '+(answered==null?'disabled':'')+' onclick="V2.next()">'+(V2.qi+1<Q.list.length?'السؤال اللي بعده':'خلصت التدريب')+'</button>';
    window.scrollTo(0,0);
  };
  V2.answer=function(j){
    if(V2.state[V2.qi]!=null) return;
    var Q=qset(); var q=Q.list[V2.qi];
    V2.state[V2.qi]=j;
    try{ trackPractice(Q.kind, V2.qi, j); }catch(e){}
    V2.quiz();
  };
  V2.next=function(){
    var Q=qset();
    if(V2.qi+1<Q.list.length){ V2.qi++; V2.quiz(); } else { V2.closeQuiz(); }
  };

  /* ---------- wrap the router ---------- */
  var _R=window.R;
  window.R=function(p){
    if(st && st.v2q){ V2.quiz(); return; }
    _R(p);
    try{ V2.skin(); }catch(e){ console.error('v2skin',e); }
  };
})();
