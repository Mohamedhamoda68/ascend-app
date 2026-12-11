/* ASCEND v2 — lesson page + question page skin. Additive: wraps R(), never replaces existing screens. */
(function(){
  var V2 = window.V2 = {};
  /* رقم واحد لعناصر محتوى الدرس: الملفات + صف الفيديو لو ظهر. السطر فوق والهيدر لازم يقولوا نفس الرقم. */
  V2.setExtra = function (extra) {
    var els = document.querySelectorAll('#main .v2nf, #main .v2nfs');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], base = +el.getAttribute('data-n') || 0;
      el.textContent = arNum(base) + ' ملفات' + (extra ? ' + فيديو' : '');
    }
  };
  function arNum(x){return String(x==null?'':x);}
  var ESC=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  function blobs(){
    if(document.getElementById('v2blobs')) return;
    var d=document.createElement('div'); d.id='v2blobs';
    d.innerHTML='<div class="v2blob a"></div><div class="v2blob b"></div><div class="v2blob c"></div><div class="v2blob d"></div>';
    document.body.appendChild(d);
    document.body.classList.add('v2navon');
  }
  function name(){ try{ var s=NBx.settings(); return (s&&s.name)||''; }catch(e){ return ''; } }
  function streak(){
    try{ var T=NBx.tools()||{}; var days=(T.streak&&T.streak.days)||0; if(days>0) return days+' أيام ورا بعض'; }catch(e){}
    return '';
  }
  function headHTML(){
    var nm=name()||'محمد';
    var stk=streak();
    return '<div class="v2head" id="v2head"><div class="v2hi">أهلًا يا '+ESC(nm)+'</div>'+
      '<div class="v2hr">'+(stk?'<div class="v2streak"><svg width="13" height="13" viewBox="0 0 24 24" fill="#E08A2E"><path d="M12 2c.6 3.2-1.8 4.4-3.2 6.2C7.3 10 6 11.7 6 14a6 6 0 0 0 12 0c0-2.6-1.4-4.4-2.9-6-.6-.7-1.2-1.4-1.6-2.1-1 1.3-1.5 2.6-1.5 4 0 .8-.6 1.3-1.2 1.1-.8-.2-1.3-1-1.3-1.9C9.5 7.3 10.6 4.4 12 2z"/></svg>'+ESC(stk)+'</div>':'')+
      '<button class="v2menu" aria-label="القائمة" onclick="nbxToggleMenu()"><svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div>';
  }
  function barHTML(title,back){
    var ba=back||"st={};R()";
    return '<div class="v2head" id="v2head"><div class="v2hb"><button class="v2back" aria-label="رجوع" onclick="'+ba+'"><svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button><div class="v2h1">'+ESC(title)+'</div></div>'+
      '<button class="v2menu" aria-label="القائمة" onclick="nbxToggleMenu()"><svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>';
  }
  function cur(){ return window.NB_CURRENT_LESSON||null; }
  function subjectObj(id){
    var m={ph:'SUBJ_PH',ch:'SUBJ_CH',bi:'SUBJ_BI',ar:'SUBJ_AR',en:'SUBJ_EN',geo:'SUBJ_GEO'};
    return window[m[id]]||null;
  }
  var SHARED_NOTE={'bi|0|1':'\u064a\u063a\u0637\u064a \u0627\u0644\u062f\u0631\u0633\u064a\u0646 1-1 \u0648 1-2',
                   'bi|0|3':'\u064a\u063a\u0637\u064a \u0627\u0644\u062f\u0631\u0633\u064a\u0646 1-3 \u0648 1-4'};
  function withNote(c,arr){
    var k=c.s+'|'+c.i+'|'+c.l, note=SHARED_NOTE[k];
    if(!note) return arr;
    return arr.map(function(x){ var o={}; for(var q in x) o[q]=x[q]; o.t=(x.t||'')+' \u00b7 '+note; return o; });
  }
  function isBundleLesson(t){ return /أسئلة وامتحانات|ملفات الباب كاملًا|بنك أسئلة/.test(String(t||'')); }
  function vids(c){
    var out=[];
    try{
      var L=(c&&c.lesson)||{};
      if(isBundleLesson(L.t)) return out;
      var arr=(L.yt&&L.yt.length)?L.yt:((((window.YT_LESSON||{})[c.s]||{})[L.t])||((window.YT_FILL||{})[c.s]||{})[L.t]);
      if(!arr||!arr.length) return out;
      for(var i=0;i<arr.length;i++){
        var v=arr[i]||{};
        if(!/^[A-Za-z0-9_-]{11}$/.test(String(v.id||''))) continue;
        if(out.some(function(o){return o.id===v.id})) continue;
        out.push({id:v.id,title:v.title||'',teacher:v.teacher||''});
      }
    }catch(e){}
    return out;
  }
  function vidBlock(){
    var c=cur(); var V=vids(c); if(!V.length) return '';
    return '<div class="v2vid">'+V.map(function(v){
      return '<button type="button" class="v2vb" data-yt="'+v.id+'" data-tt="'+ESC(v.title||'')+'" data-tc="'+ESC(v.teacher||'')+'" aria-label="شاهد الشرح جوه التطبيق">'+
        '<span class="v2vth"><img src="https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg" alt="" loading="lazy"><i class="v2vpl"><svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></i></span>'+
        '<span class="v2vt"><b>'+ESC(v.title||'شاهد الشرح')+'</b>'+(v.teacher?'<i>'+ESC(v.teacher)+'</i>':'')+'<span class="v2vin">▶ يشتغل جوه التطبيق</span></span></button>';
    }).join('')+'</div>';
  }
  /* شرائح الدرس الخمسة: نفس الخمس كلمات بنفس الترتيب في كل مادة.
     أي ملف مش من الخمس بيتعرض في الآخر بلقبه زي ما هو — مفيش ملف بيتخفي ومفيش شريحة بتتملى بملف متكرر. */
  function nFiles(n){
    n=+n||0;
    if(n===1) return 'ملف واحد';
    if(n===2) return 'ملفين';
    if(n>=3&&n<=10) return arNum(n)+' ملفات';
    return arNum(n)+' ملفًا';
  }
  var SLOT_ORDER=['شرح','ملخص','أسئلة','إجابات','مراجعة'];
  var SLOT_KEY={'sharh':'شرح','molakhas':'ملخص','summary':'ملخص','notes':'شرح','defs':'ملخص',
                'asela':'أسئلة','qs':'أسئلة','questions':'أسئلة','egabat':'إجابات','answers':'إجابات',
                'moragaa':'مراجعة','review':'مراجعة'};
  function slotOf(f){
    if(SLOT_ORDER.indexOf(f.k)>=0) return f.k;
    var m=/(sharh|molakhas|summary|notes|defs|asela|qs|questions|egabat|answers|moragaa|review)(?:_v\d+)?\.pdf$/i.exec(String(f.p||''));
    return m?(SLOT_KEY[m[1].toLowerCase()]||null):null;
  }
  function normSlots(files){
    var bySlot={},extra=[];
    files.forEach(function(f){
      var k=slotOf(f);
      if(!k){ extra.push(f); return; }
      var cur=bySlot[k];
      if(!cur) bySlot[k]=f;
      else if(!cur.pg&&f.pg) bySlot[k]=f;   /* النسخة اللي معاها عدد صفحات أوثق */
    });
    var out=SLOT_ORDER.filter(function(k){return bySlot[k]}).map(function(k){
      var f=bySlot[k];
      /* عدد الصفحات المخزّن في البيانات مابيتعرضش لملف بيتخدم من raw: الرقم بيتغيّر مع أي توليد،
         والقارئ نفسه بيقرأ العدد الحقيقي من الملف لما يتفتح. */
      var pg=0; /* الرقم المتخزّن مابيتعرضش على الكارت: القارئ بيقرأ العدد الحقيقي من الملف */
      return {k:k,p:f.p,t:f.t,pg:pg};
    });
    return out.concat(extra);
  }
  function lessonFiles(){
    var c=cur(); if(!c||!c.lesson) return [];
    var f=((c.lesson.pdfs)||[]).filter(function(x){return x&&x.p});
    if(f.length) return withNote(c,normSlots(f));
    /* ملفات مربوطة من الديسك (pdf_links.js) لما الدرس مالوش ملفات في بياناته */
    try{
      var LK=window.NB_PDF_LINKS||{};
      var lk=LK[c.s+'_c'+(c.i+1)+'l'+(c.l+1)]||LK[c.s+'_ch'+(c.i+1)];
      if(lk&&lk.length){
        c.lesson.pdfs=lk.map(function(x){return {k:x.k,p:x.p,t:String(c.lesson.t||'').replace(/^الدرس\s+[^:]+:\s*/,'')+' — '+x.k}});
        return withNote(c,normSlots(c.lesson.pdfs));
      }
    }catch(e){}
    /* الدرس ممكن يكون نسخة من الهيكل بملفات فاضية، فنقرأ من بيانات المادة نفسها */
    try{
      var S=subjectObj(c.s); if(!S) return f;
      var u=(S.units||[])[c.sec==='f'?c.i:c.i]; if(!u) return f;
      var L=(u.lessons||[])[c.l]; if(!L) return f;
      return withNote(c,normSlots(((L.pdfs)||[]).filter(function(x){return x&&x.p})));
    }catch(e){ return f; }
  }
  function qset(){
    var c=cur(); if(!c||!c.lesson) return {list:[],kind:'q'};
    var L=c.lesson;
    if(L.q&&L.q.length) return {list:L.q,kind:'q'};
    if(L.qb&&L.qb.length) return {list:L.qb,kind:'qb'};
    var B=window.V2BANK||{}; var kk=c.s+'|'+c.i+'|'+c.l;
    if(B[kk]&&B[kk].length) return {list:B[kk],kind:'qb'};
    return {list:[],kind:'q'};
  }

  /* ---------- lesson page ---------- */
  var TYPE={'شرح':{bg:'rgba(246,200,107,.12)',fg:'#F6C86B'},'ملخص':{bg:'rgba(246,200,107,.20)',fg:'#FFD98A'},'أسئلة':{bg:'rgba(246,200,107,.10)',fg:'#E9AE45'},'إجابات':{bg:'rgba(246,200,107,.10)',fg:'#E9AE45'},'مراجعة':{bg:'rgba(246,200,107,.16)',fg:'#FFE3A8'},'بنك أسئلة':{bg:'rgba(246,200,107,.10)',fg:'#E9AE45'}};
  function cleanTitle(t){
    t=String(t||'');
    t=t.replace(/^الدرس\s+[^:]{1,40}:\s*/,'');
    t=t.replace(/^فيزياء\s*-\s*الباب[^-]*-/,'');
    return t.trim()||String(t);
  }
  function subjName(){ var c=cur(); return c?c.subject:''; }
  function topicName(){ var c=cur(); var u=c&&c.unit?String(c.unit):''; var i=u.indexOf(':'); return (i>=0?u.slice(i+1):u).trim(); }
  function unitName(){ var c=cur(); return c&&c.unit?String(c.unit).split(':')[0].trim():''; }
  function lessonPct(){
    try{
      var c=cur(); if(!c) return 0;
      var s=ALL.find(function(x){return x.id==c.s}); if(!s) return 0;
      var u=(s.units||[])[c.i]; if(!u||!u.lessons) return 0;
      var done=0; u.lessons.forEach(function(L,li){ if(S.done[key(s.id,c.sec==='f'?'f':'u',c.i,li)]) done++; });
      return Math.round(100*done/u.lessons.length);
    }catch(e){ return 0; }
  }

  /* ---------- وصل ملفات موجودة فعلاً في الريبو لكن الشاشة مش بتعرضها ---------- */
  var WIRED=false;
  var SHARED={'bi|0|1':{from:'bi|0|0',note:'\u064a\u063a\u0637\u064a \u0627\u0644\u062f\u0631\u0633\u064a\u0646 1-1 \u0648 1-2'},
              'bi|0|3':{from:'bi|0|2',note:'\u064a\u063a\u0637\u064a \u0627\u0644\u062f\u0631\u0633\u064a\u0646 1-3 \u0648 1-4'}};
  var ENK={'شرح':'sharh','ملخص':'molakhas','أسئلة':'asela','إجابات':'egabat','مراجعة':'moragaa'};
  function wirePdfs(){
    if(WIRED) return;
    var A=[window.SUBJ_PH,window.SUBJ_CH,window.SUBJ_BI,window.SUBJ_AR,window.SUBJ_EN,window.SUBJ_GEO].filter(Boolean);
    if(!A.length) return;
    WIRED=true;
    function sub(id){ for(var i=0;i<A.length;i++){ if(A[i].id===id) return A[i]; } return null; }
    function les(id,ui,li){ var s=sub(id); if(!s) return null; var u=(s.units||[])[ui]; if(!u) return null; return (u.lessons||[])[li]||null; }
    Object.keys(SHARED).forEach(function(k){
      var p=k.split('|'), tgt=les(p[0],+p[1],+p[2]); if(!tgt) return;
      if(tgt.pdfs && tgt.pdfs.length) return;
      var sp=SHARED[k].from.split('|'), src=les(sp[0],+sp[1],+sp[2]); if(!src||!src.pdfs) return;
      tgt.pdfs=src.pdfs.map(function(f){
        var o={}; for(var q in f) o[q]=f[q];
        o.t=(f.t||'')+' \u00b7 '+SHARED[k].note;
        return o;
      });
      tgt.noLegacy=false;
    });
    var E=sub('en');
    var EN12=[
      {l:1,k:'شرح',p:'units/en/en_u12_l1_sharh.pdf',pg:2,mb:0.18},
      {l:1,k:'ملخص',p:'units/en/en_u12_l1_molakhas.pdf',pg:1,mb:0.1},
      {l:1,k:'أسئلة',p:'units/en/en_u12_l1_asela.pdf',pg:3,mb:0.28},
      {l:1,k:'إجابات',p:'units/en/en_u12_l1_egabat.pdf',pg:5,mb:0.45},
      {l:1,k:'مراجعة',p:'units/en/en_u12_l1_moragaa.pdf',pg:1,mb:0.11},
      {l:2,k:'شرح',p:'units/en/en_u12_l2_sharh.pdf',pg:2,mb:0.16},
      {l:2,k:'ملخص',p:'units/en/en_u12_l2_molakhas.pdf',pg:1,mb:0.11},
      {l:2,k:'أسئلة',p:'units/en/en_u12_l2_asela.pdf',pg:2,mb:0.22},
      {l:2,k:'إجابات',p:'units/en/en_u12_l2_egabat.pdf',pg:3,mb:0.33},
      {l:2,k:'مراجعة',p:'units/en/en_u12_l2_moragaa.pdf',pg:1,mb:0.11},
      {l:3,k:'شرح',p:'units/en/en_u12_l3_sharh.pdf',pg:2,mb:0.16},
      {l:3,k:'ملخص',p:'units/en/en_u12_l3_molakhas.pdf',pg:1,mb:0.12},
      {l:3,k:'أسئلة',p:'units/en/en_u12_l3_asela.pdf',pg:3,mb:0.27},
      {l:3,k:'إجابات',p:'units/en/en_u12_l3_egabat.pdf',pg:5,mb:0.45},
      {l:3,k:'مراجعة',p:'units/en/en_u12_l3_moragaa.pdf',pg:1,mb:0.12},
      {l:4,k:'شرح',p:'units/en/en_u12_l4_sharh.pdf',pg:2,mb:0.16},
      {l:4,k:'ملخص',p:'units/en/en_u12_l4_molakhas.pdf',pg:1,mb:0.11},
      {l:4,k:'أسئلة',p:'units/en/en_u12_l4_asela.pdf',pg:2,mb:0.22},
      {l:4,k:'إجابات',p:'units/en/en_u12_l4_egabat.pdf',pg:4,mb:0.35},
      {l:4,k:'مراجعة',p:'units/en/en_u12_l4_moragaa.pdf',pg:1,mb:0.11},
      {l:5,k:'شرح',p:'units/en/en_u12_l5_sharh.pdf',pg:2,mb:0.16},
      {l:5,k:'ملخص',p:'units/en/en_u12_l5_molakhas.pdf',pg:1,mb:0.1},
      {l:5,k:'أسئلة',p:'units/en/en_u12_l5_asela.pdf',pg:3,mb:0.26},
      {l:5,k:'إجابات',p:'units/en/en_u12_l5_egabat.pdf',pg:4,mb:0.42},
      {l:5,k:'مراجعة',p:'units/en/en_u12_l5_moragaa.pdf',pg:1,mb:0.11}
    ];
    if(E){
      var u12=(E.units||[])[14];
      if(u12 && u12.lessons){
        u12.lessons.forEach(function(L,li){
          if(L.pdfs && L.pdfs.length) return;
          L.pdfs=EN12.filter(function(x){return x.l===li+1}).map(function(x){
            return {k:x.k,t:'إنجليزي - الوحدة 12 - الدرس '+(li+1)+' - '+x.k,p:x.p,mb:x.mb,pg:x.pg};
          });
        });
      }
    }
  }

  V2.skin=function(){
    var main=document.getElementById('main'); if(!main) return;
    wirePdfs();
    document.body.classList.remove('v2tool');
    if(st && st.play){
      document.body.classList.remove('v2les','v2home','v2sub','v2chap','v2files','v2unit');
      blobs(); V2.nav();
      return;
    }
    var isLesson = !!(st && st.s && st.sec!=null && !st.tool && !st.subjects && !st.files && !st.videos && !st.myfiles && !st.backlog);
    if(st && st.tool==='cards' && !document.getElementById('v2gamecard')){
      main.insertAdjacentHTML('afterbegin', '<a class="v2game" id="v2gamecard" href="https://mohamedhamoda68.github.io/ascend-app/game.html?v=1&subj='+(st.s||'ph')+'"><div class="v2g-ic">\u25b6</div><div class="v2g-tx"><b>\u0645\u0637\u0627\u0631\u062f\u0629 \u0627\u0644\u062a\u064a\u0627\u0631</b><span>\u0627\u062c\u0631\u0650 \u0641\u064a \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062a\u060c \u062c\u0627\u0648\u0628 \u0635\u062d\u060c \u0648\u0627\u0647\u0632\u0645 \u0627\u0644\u0648\u062d\u0634</span></div><div class="v2g-go">\u0627\u0644\u0639\u0628</div></a>');
    }
    var isHome = !(st && (st.s||st.tool||st.subjects||st.files||st.videos||st.myfiles||st.backlog||st.v2q));
    var isSubs = !!(st && st.subjects && !st.tool);
    var isChap = !!(st && st.s && !st.sec && st.u==null && !st.tool && !st.files && !st.videos && !st.myfiles && !st.backlog && !st.v2q);
    var isUnit = !!(st && st.s && !st.sec && st.u!=null && !st.tool && !st.files && !st.videos && !st.myfiles && !st.backlog && !st.v2q);
    document.body.classList.toggle('v2unit', isUnit);
    if(isUnit){
      document.body.classList.remove('v2les','v2home','v2sub','v2chap','v2files');
      blobs(); V2.nav();
      if(!document.getElementById('v2head')){
        var su=null,un='';
        try{ var A2=(typeof ALL!=='undefined')?ALL:[]; su=A2.find(function(x){return x.id==st.s}); if(su&&su.units&&su.units[st.u]) un=String(su.units[st.u].t||''); }catch(e){}
        main.insertAdjacentHTML('afterbegin', barHTML(un, "st.u=null;R()"));
      }
      return;
    }
    var isFiles = !!(st && st.files && !st.tool);
    document.body.classList.toggle('v2files', isFiles);
    if(isFiles){
      document.body.classList.remove('v2les','v2home','v2sub','v2chap');
      blobs(); V2.nav();
      if(!document.getElementById('v2head')) main.insertAdjacentHTML('afterbegin', barHTML('\u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0648\u0627\u0644\u0645\u0635\u0627\u062f\u0631'));
      return;
    }
    document.body.classList.remove('v2home'); /* الرئيسية بقت بتتظبط من home-light.css — سكين v2home القديم كان بيغطي عليها ويخفي الهيدر والتابات */
    document.body.classList.toggle('v2sub', isSubs);
    document.body.classList.toggle('v2chap', isChap);
    if(isChap){
      document.body.classList.remove('v2les');
      blobs(); V2.nav();
      if(!document.getElementById('v2head')){
        var sj=null; try{ var AL=(typeof ALL!=='undefined')?ALL:[]; sj=AL.find(function(x){return x.id==st.s}); }catch(e){}
        main.insertAdjacentHTML('afterbegin', barHTML(sj?sj.name:''));
      }
      try{
        [].forEach.call(main.querySelectorAll('.u3st'),function(t){
          var sp=t.querySelector('span');
          if(sp && sp.textContent.trim()==='\u0645\u0643\u062a\u0645\u0644'){ sp.textContent='\u0645\u0646 \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0627\u0644\u0643\u0627\u0645\u0644\u0629'; t.classList.add('v2contentstat'); }
        });
        try{
          var _sj=sj; if(!_sj){ try{ _sj=(window.ALL||[]).find(function(x){return x.id==st.s}); }catch(e){} }
          var _u=(_sj&&_sj.units&&_sj.units[st.i])||null;
          var _reals=_u?((_u.lessons||[]).filter(function(L){return !isBundleLesson(L.t)})):[];
          var _B=window.V2BANK||{};
          [].forEach.call(main.querySelectorAll('.u3c'),function(card,ci){
            var n=(_B[st.s+'|'+st.i+'|'+ci]||[]).length; if(!n) return;
            if(!_reals[ci]) return;
            if(card.querySelector('.v2qcnt')) return;
            var chip=[].find.call(card.querySelectorAll('.u3pp'),function(e){return e.textContent.trim()==='أسئلة'});
            if(chip) chip.insertAdjacentHTML('afterend','<span class="v2qcnt">'+arNum(n)+' سؤال</span>');
          });
        }catch(e){}
        [].forEach.call(main.querySelectorAll('.u3c'),function(card){
          var pp=[].map.call(card.querySelectorAll('.u3pp'),function(e){return e.textContent.trim()});
          if(pp.length===3 && pp[0]===pp[1] && pp[1]===pp[2]){
            [].forEach.call(card.querySelectorAll('.u3pr'),function(r){r.style.display='none'});
            var bd=card.querySelector('.u3body');
            if(bd && !bd.querySelector('.v2full')) bd.insertAdjacentHTML('beforeend','<div class="v2full">\u0645\u062d\u062a\u0648\u0649 \u0627\u0644\u0628\u0627\u0628 \u0643\u0627\u0645\u0644 \u00b7 '+ESC(pp[0])+'</div>');
          }
        });
      }catch(e){}
      return;
    }
    if(isSubs){
      document.body.classList.remove('v2les');
      blobs(); V2.nav();
      if(!document.getElementById('v2head')) main.insertAdjacentHTML('afterbegin', barHTML('المواد'));
      return;
    }
    if(isHome){
      document.body.classList.remove('v2les');
      blobs(); V2.nav();
      if(!document.getElementById('v2head')) main.insertAdjacentHTML('afterbegin', headHTML());
      try{
        var ln=[].find.call(main.querySelectorAll('.hero a'),function(x){return (x.textContent||'').indexOf('\u0627\u0643\u062a\u0628 \u0627\u0633\u0645\u0643')>=0});
        if(ln){ ln.className='v2namebtn'; }
      }catch(e){}
      return;
    }
    var isPlay = !!(st && st.tool==='cards');
    document.body.classList.toggle('v2play', isPlay);
    if(isPlay){
      document.body.classList.remove('v2les');
      blobs(); V2.nav();

      return;
    }
    if(!isLesson){
      document.body.classList.remove('v2les');
      document.body.classList.add('v2tool');
      blobs(); V2.nav();
      return;
    }
    var c=cur(); if(!c) return;
    document.body.classList.add('v2les','v4les'); blobs(); V2.nav();
    var files=lessonFiles();
    var pct=lessonPct();
    var nm=name()||'محمد';
    var ttl=topicName()||cleanTitle(c.lesson&&c.lesson.t);
    var chip=ESC(subjName())+' · '+ESC(ttl);
    var cards=files.map(function(f,i){
      var ty=TYPE[f.k]||{bg:'#F0EEF5',fg:'#5A5F70'};
      var pg=f.pg?('<span>'+arNum(f.pg)+' صفحة</span>'):'';
      var openPill = i===0?'كمّل':'ابدأ';
      return '<div class="v2fc">'+
        '<div class="v2fi" style="background:'+ty.bg+';color:'+ty.fg+'">'+ESC(f.k||'ملف')+'</div>'+
        '<div class="v2fb"><div class="v2ft">'+ESC(cleanTitle(f.t))+'</div>'+
        '<div class="v2fm">'+(pg||'ملف')+'</div>'+
        '<div class="v2fl"><i style="width:0%;background:'+ty.fg+'"></i></div></div>'+
        '<button class="v2fp" style="background:'+ty.bg+';color:'+ty.fg+'" onclick="V2.openFile('+i+')">'+openPill+'</button>'+
      '</div>';
    }).join('');
    var Q=qset();
    var pages=files.reduce(function(a,f){return a+(+f.pg||0)},0);
    main.innerHTML=
      headHTML()+
      '<div class="v2hero">'+
        '<div class="v2chip">'+chip+'</div>'+
        '<h1 class="v2ht">'+ESC(ttl)+'</h1>'+
        '<div class="v2hs">'+ESC(subjName())+' · '+ESC(unitName())+' · ثالثة ثانوي</div>'+
        '<div class="v2hrow">'+(pct>0?('<div class="v2bar"><i style="width:'+pct+'%"></i></div><div class="v2hp">'+arNum(pct)+'٪</div>'):'')+'<button class="v2cta" onclick="V2.openFile(0)">كمّل</button></div>'+
      '</div>'+
      '<div class="v2note">'+(files.length?('الدرس فيه <b class="v2nf" data-n="'+files.length+'">'+nFiles(files.length)+'</b>'+(pages?' · '+arNum(pages)+' صفحة':'')+(Q.list.length?' · '+arNum(Q.list.length)+' سؤال تدريب':'')+(pct>=100?' · <b>خلصته</b>':'')):'الدرس ليس له ملفات.')+'</div>'+
      (Q.list.length?('<button class="v2drill v2drilltop" onclick="V2.openQuiz()">تدرّب على الدرس · '+arNum(Q.list.length)+' سؤال<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>'):'')+
      vidBlock()+
      '<div class="v2sec"><h3>محتوى الدرس</h3><span class="v2nfs" data-n="'+files.length+'">'+arNum(files.length)+' ملفات</span></div>'+
      '<div id="v2exbar" class="v2exbar"></div>'+
      '<div class="v2files">'+cards+'</div>';
    try{ examBar(); }catch(e){}
    window.scrollTo(0,0);
  };
  /* ---------- زرار الدرس: امتحان الكتروني + تنزيل PDF ---------- */
  var EXM=null, EXMW=false;
  function examMap(cb){
    if(EXM) return cb(EXM);
    if(EXMW){ setTimeout(function(){ examMap(cb); },120); return; }
    EXMW=true;
    fetch('exam/lessons.json',{cache:'force-cache'}).then(function(r){ return r.ok?r.json():{}; })
      .then(function(m){ EXM=m||{}; cb(EXM); }).catch(function(){ EXM={}; cb(EXM); });
  }
  function examBar(){
    var c=cur(); if(!c||!c.lesson||c.s!=='ph') return;
    var bar=document.getElementById('v2exbar'); if(!bar) return;
    var s=(window.ALL||[]).find(function(x){return x.id===c.s;}); if(!s) return;
    var u=(s.units||[])[c.i]; if(!u||!u.lessons) return;
    var reals=(u.lessons||[]).filter(function(L){ return !(/بنك أسئلة/.test(L.t||'')||/كاملًا/.test(L.t||'')); });
    var pos=reals.indexOf(c.lesson); if(pos<0) return;
    var id=(c.i+1)+'-'+(pos+1);
    var files=lessonFiles()||[];
    var dl=files.filter(function(f){return f.k==='شرح';})[0]||files[0];
    examMap(function(map){
      var b=document.getElementById('v2exbar'); if(!b) return;
      var h='';
      if(map[id]) h+='<a class="v2exgo" href="#" onclick="st={s:\'ph\',exl:\''+id+'\'};R();return false">ادخل الامتحان الإلكتروني</a>';
      if(dl&&dl.p) h+='<a class="v2exdl" href="'+encodeURI(String(dl.p))+'" download>نزّل PDF</a>';
      b.innerHTML=h;
    });
  }
  V2.openFile=function(i){
    var files=lessonFiles(); var f=files[i]; if(!f) return;
    try{ NBPDF.open(String(f.p).replace(/'/g,''), String(f.t||'').replace(/'/g,'')); }
    catch(e){ try{ NBx.toast('تعذر فتح الملف') }catch(_){} }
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
    var pct=(100*(V2.qi+1)/Q.list.length).toFixed(2);
    var tags='';
    if(Q.kind==='qb'&&q.lv){ tags+='<span class="v2tag" style="background:#F1E9FA;color:#6B2D8C">'+ESC(['','سهل','متوسط','صعب','تحدٍّ'][q.lv]||'غير مصنف')+'</span>'; }
    if(q.sr&&q.sr.k) tags+='<span class="v2tag" style="background:#E9F6EE;color:#1F7A4D">'+ESC(q.sr.k)+'</span>';
    var srcTxt=(q.src||'').trim();
    if(srcTxt) tags+='<span class="v2tag" style="background:#F0EEF5;color:#6B6F80">'+ESC(srcTxt)+'</span>';
    if(q.gen) tags+='<span class="v2tag" style="background:#F1E9FA;color:#6B2D8C">سؤال من إعداد التطبيق</span>';
    if(!srcTxt&&!q.gen) tags+='<span class="v2tag" style="background:#F0EEF5;color:#6B6F80">تدريب من إعداد التطبيق</span>';
    var opts=q.o.map(function(o,j){
      var cls='v2opt', mark='';
      if(answered!=null&&q.a!=null){ if(j===q.a){cls+=' ok'; mark='<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M5 13l4.5 4.5L19 7"/></svg>';} else if(j===answered){cls+=' no'; mark='<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg>';} }
      return '<button class="'+cls+'" '+(answered!=null?'disabled':'')+' onclick="V2.answer('+j+')"><span class="rd">'+mark+'</span><span>'+MTH(o)+'</span></button>';
    }).join('');
    var why='';
    if(answered!=null&&q.a==null){
      why='<div class="v2why"><h3>اتسجل جوابك</h3><p>السؤال ده مالوش مفتاح إجابة، فمفيش تصحيح آلي.</p>'+(q.why?('<p>'+MTH(q.why)+'</p>'):'')+'</div>';
    }
    if(answered!=null&&q.a!=null){
      var ok=answered===q.a;
      var src=q.sr&&q.sr.s?('<span class="v2src"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8A6A24" stroke-width="2"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z"/><path d="M8 7h7"/></svg>'+ESC(q.sr.s)+'</span>'):'';
      why='<div class="v2why"><h3 class="'+(ok?'':'bad')+'">'+(ok?'برافو عليك!':'مش المرة دي')+'</h3><p>'+MTH(q.why||('الإجابة الصحيحة: '+q.o[q.a]))+'</p>'+src+'</div>'+
        '<div class="v2ask"><div class="ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A3E9D" stroke-width="2"><path d="M21 12a8 8 0 1 1-3.2-6.4"/><path d="M3.5 20.5 5 16l1.6 1.6L3.5 20.5z"/></svg></div><div class="tx">مش فاهم؟ ارجع للشرح واقرا الجزء ده تاني</div><button class="v2ghost" style="background:#fff;color:#7A3E9D;padding:9px 14px" onclick="V2.closeQuiz()">ارجع ›</button></div>';
    }
    main.innerHTML='<div class="v2qhead"><button class="v2qx" aria-label="إغلاق" onclick="V2.closeQuiz()"><svg width="14" height="14" viewBox="0 0 24 24" stroke="#6B6F80" stroke-width="2.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
      '<div class="v2qbar"><i style="width:'+pct+'%"></i></div><div class="v2qcount">'+ESC((V2.qi+1)+' / '+Q.list.length)+'</div></div>'+
      '<div class="v2tags">'+tags+'</div>'+
      '<div class="v2qt">'+MTH(q.q)+'</div>'+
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

  V2.nav=function(){
    var old=document.getElementById('v2nav'); if(old) old.remove();
    var bad=0; try{ bad=Object.keys((NBx.tools()||{}).mistakes||{}).length; }catch(e){}
    var items=[['الرئيسية','st={}'],['المواد','st={subjects:1}'],['العب',"st={play:1}"],['أخطائي',"st={tool:'mistakes'}"],['حسابي',"st={tool:'settings'}"]];
    var cur0 = st.play?'العب':!st.s&&!st.tool?'الرئيسية':st.subjects?'المواد':st.tool==='mistakes'?'أخطائي':st.tool==='settings'?'حسابي':'';
    var ic=['<path d="M4 11 12 4l8 7v8.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5V11z"/>',
            '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
            '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M7.5 12h2M15.5 12h.01"/>',
            '<path d="M12 4 3 20h18L12 4z"/><path d="M12 10v4M12 17h.01"/>',
            '<circle cx="12" cy="8" r="3.4"/><path d="M4.5 20c1.6-3.6 4-5.2 7.5-5.2S18 16.4 19.5 20"/>'];
    var d=document.createElement('nav'); d.id='v2nav'; d.className='v2nav';
    d.innerHTML=items.map(function(it,k){
      return '<button class="v2nb'+(it[0]===cur0?' on':'')+'" onclick="'+it[1]+';R()">'+(k===3&&bad?'<span class="v2badge">'+bad+'</span>':'')+'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+ic[k]+'</svg><span>'+it[0]+'</span></button>';
    }).join('');
    document.body.appendChild(d);
    document.body.classList.add('v2navon');
  };

  /* ---------- play tab (review cards) rebuilt in the v2 language ---------- */
  V2.playRender=function(){
    var main=document.getElementById('main'); if(!main) return false;
    var T=window.TOOLS; if(!T) return false;
    var STf=(typeof ST==='function')?ST:null, lessonsFn=(typeof lessons==='function')?lessons:null;
    if(!STf||!lessonsFn) return false;
    var f=T._f||(T._f={s:'',q:null,i:0,show:0});
    var t=STf(); t.fc=t.fc||{};
    var all=lessonsFn(f.s), now=Date.now();
    var due=all.filter(function(l){return !t.fc[l.k]||t.fc[l.k].due<=now;});
    if(!f.q||f.q.s!=f.s){
      var list=due.slice();
      if(typeof sh==='function'){ try{ list=sh(list); }catch(e){} }
      f.q={s:f.s,list:list.map(function(l){return l.k;})}; f.i=0; f.show=0;
    }
    var dueN=due.length, cur=f.q.list[f.i], L=null;
    for(var i=0;i<all.length;i++){ if(all[i].k==cur){ L=all[i]; break; } }
    var subs=[['','كل المواد']].concat((typeof ALL!=='undefined'?ALL:[]).map(function(x){return [x.id,x.name];}));
    var chips=subs.map(function(x){
      var on=(f.s||'')===(x[0]||'');
      return '<button class="v2fchip'+(on?' on':'')+'" onclick="TOOLS.cs(\''+x[0]+'\')">'+ESC(x[1])+'</button>';
    }).join('');
    var cardHTML;
    if(!L){
      cardHTML='<div class="v2rcard"><div class="v2rtitle">خلصت بطاقات اليوم</div><div class="v2rbody">مفيش بطاقات مستحقة في الاختيار ده. ارجع بكرة أو غيّر المادة.</div></div>';
    } else {
      var col=(typeof SCOL!=='undefined'&&SCOL[L.sid])?SCOL[L.sid]:'#6B2D8C';
      var sum=(L.sum||[]).map(function(x){return '<li>'+ESC(x)+'</li>';}).join('');
      cardHTML='<div class="v2rcard">'+
        '<div class="v2rtags"><span class="v2rtag" style="background:'+col+'22;color:'+col+'">'+ESC(L.subj||'')+'</span><span class="v2rtag" style="background:#F1E9FA;color:#6B2D8C">من إعداد التطبيق</span></div>'+
        '<div class="v2rtitle">'+ESC(L.t||'')+'</div>'+
        (f.show
          ? '<ul class="v2rsum">'+sum+'</ul>'+
            '<div class="v2rrate"><button class="v2rbtn no" onclick="TOOLS.cr(0)">لم أتذكر</button><button class="v2rbtn mid" onclick="TOOLS.cr(1)">تذكرت جزءًا</button><button class="v2rbtn ok" onclick="TOOLS.cr(2)">تذكرت</button></div>'
          : '<div class="v2rbody">ما أهم ما تتذكره عن هذا الدرس؟ قله بصوت عالٍ ثم اكشف.</div>'+
            '<button class="v2rreveal" onclick="TOOLS._f.show=1;TOOLS.cards()">اكشف الملخص</button>')+
      '</div>';
    }
    main.innerHTML='<div class="v2rhead"><div class="v2rhi">بطاقات المراجعة</div><div class="v2rhs">'+dueN+' بطاقة مستحقة · التقييم يحدد موعد عودتها (١ و٢ و٤ و٨ و١٦ يومًا)</div></div>'+
      '<div class="v2fchips">'+chips+'</div>'+cardHTML;
    if(!document.getElementById('v2gamecard')){
      main.insertAdjacentHTML('afterbegin','<a class="v2game" id="v2gamecard" href="https://mohamedhamoda68.github.io/ascend-app/game.html?v=1&subj='+(st.s||'ph')+'"><div class="v2g-ic">\u25b6</div><div class="v2g-tx"><b>\u0645\u0637\u0627\u0631\u062f\u0629 \u0627\u0644\u062a\u064a\u0627\u0631</b><span>\u0627\u062c\u0631\u0650 \u0641\u064a \u0627\u0644\u0645\u0633\u0627\u0631\u0627\u062a\u060c \u062c\u0627\u0648\u0628 \u0635\u062d\u060c \u0648\u0627\u0647\u0632\u0645 \u0627\u0644\u0648\u062d\u0634</span></div><div class="v2g-go">\u0627\u0644\u0639\u0628</div></a>');
    }
    window.scrollTo(0,0);
    return true;
  };
  /* ---------- wrap the router ---------- */
  var _R=window.R;
  window.R=function(p){
    if(st && st.v2q){ V2.quiz(); return; }
    _R(p);
    try{ V2.skin(); }catch(e){ console.error('v2skin',e); }
    /* شريط لعبة/كروت الدرس: v2 بترسم الدرس بنفسها فمش بتعدي على الراوتر القديم */
    try{ if(window.PLAY && !(window.st&&window.st.play)) setTimeout(function(){try{PLAY.skin()}catch(e){}},0); }catch(e){}
  };
})();

/* عدد أسئلة الدرس على كارت الدرس في شاشة الباب (يعمل مع أي طريقة رسم) */
(function(){
  function ar(n){ return String(n); }
  function badge(){
    try{
      var s=(typeof st!=='undefined'&&st&&st.s)||null; if(!s) return;
      var B=window.V2BANK||{};
      [].forEach.call(document.querySelectorAll('.u3c .u3chips'),function(g){
        if(g.querySelector('.v2qcnt')) return;
        var card=g.closest('.u3c'); if(!card) return;
        var oc=card.getAttribute('onclick')||'';
        var mi=/st\.i=(\d+)/.exec(oc), ml=/st\.l=(\d+)/.exec(oc);
        if(!mi||!ml) return;
        var n=(B[s+'|'+mi[1]+'|'+ml[1]]||[]).length; if(!n) return;
        var sp=[].find.call(g.querySelectorAll('span'),function(e){return e.textContent.trim()==='أسئلة'});
        if(!sp) return;
        sp.insertAdjacentHTML('afterend','<span class="v2qcnt">'+ar(n)+' سؤال</span>');
      });
    }catch(e){}
  }
  window.V2QCNT=badge;
  document.addEventListener('DOMContentLoaded',badge);
  try{ new MutationObserver(badge).observe(document.getElementById('main')||document.body,{childList:true,subtree:true}); }catch(e){}
})();
