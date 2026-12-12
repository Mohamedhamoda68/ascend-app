/* ASCEND · مطاردة التيار — لعبة جري لا نهائية بأسئلة
   canvas + requestAnimationFrame، من غير أي مكتبات أو أصول خارجية.
   لو الصفحة مش صفحة اللعبة (يعني التطبيق)، الملف بيسجّل مدخل اللعبة في تبويب «العب». */
(function(){
'use strict';

var canvas = document.getElementById('game-canvas');
if(!canvas) return;

/* ===== سبرايت الولد الواقعي =====
   تبديل الشخصية بعدين = تغيير الملف ده بس (الصورة + الأبعاد + الفريمات). */
var SPR = { src:'assets/runner.webp', img:new Image(), ready:false, ratio:0.242, frames:[0], fps:8 };
SPR.img.onload = function(){ SPR.ready = true; };
SPR.img.src = SPR.src;

/* ==================== بنك الأسئلة ==================== */
var SUBJ = window.ASCEND_RUNNER_SUBJECT || 'ph';
var BANK = window.ASCEND_RUNNER_BANK || null;
/* كتاب game_q.js أسئلة فيزياء مكتوبة جوّه الملف — بيتستخدم للفيزياء بس */
var BOOK = (SUBJ === 'ph' && BANK && BANK.book) ? BANK.book.slice() : [];
var EXTRA = (BANK && BANK.extra) ? BANK.extra.slice() : [];

/* بنك التطبيق (V2BANK) ليه الأولوية لو موجود، وأي بنك مصادر جديد بيتحط مكانه */
try{
  var vb = (window.V2BANK && window.V2BANK[SUBJ + '|0|0']) || null;
  if(vb && vb.length){
    BOOK = vb.map(function(q, i){
      var old = BOOK.filter(function(b){ return b.q === q.q; })[0] || {};
      return {
        id: 'vb' + i, q: q.q, o: q.o, a: q.a, why: q.why, sr: q.sr,
        lv: old.lv || 2, num: !!old.num, hint: old.hint || ''
      };
    });
  }
}catch(e){}

var ALLQ = BOOK.concat(EXTRA).filter(function(q){
  return q && q.q && q.o && q.o.length > 2 && typeof q.a === 'number';
});
if(!ALLQ.length){ ALLQ = [{q:'السؤال', o:['أ','ب','ج'], a:0, why:'', hint:'', sr:{s:''}, lv:1, num:false}]; }

/* ==================== بنك المصادر (بيتحمّل وقت التشغيل) ==================== */
/* كل ملف درس فيه: questions (من مفتاح رسمي) · derived_questions (من إعداد التطبيق، فيها basis)
   · needs_figure (أسئلة محتاجة شكل — مش بتُستخدم خالص). */
var BANK_BASE = 'bank/physics_ch1_lesson';
var BANK_N = 6;
var BANK_ST = {asked:0, loaded:0, failed:0, questions:0, done:false};

function hasDigits(t){ return /[0-9\u0660-\u0669]/.test(String(t == null ? '' : t)); }
function normKey(t){ return String(t||'').replace(/[\s\u0640]+/g,' ').replace(/[؟?.:،,]/g,'').trim(); }

function normOptions(raw){
  var arr = raw.o || raw.options || raw.choices || raw.answers || raw.answer_options || raw.answerOptions || [];
  var out = [], flagged = -1;
  if(!Array.isArray(arr)) return {o:out, a:-1};
  for(var i=0;i<arr.length;i++){
    var it = arr[i];
    if(it == null) continue;
    if(typeof it === 'string' || typeof it === 'number'){ out.push(String(it)); continue; }
    var txt = it.t || it.text || it.label || it.value || it.v || it.body || it.choice || '';
    out.push(String(txt));
    if(it.correct === true || it.is_correct === true || it.isCorrect === true || it.right === true || it.answer === true) flagged = out.length-1;
  }
  return {o:out, a:flagged};
}
var LETTER = {'أ':0,'ا':0,'ب':1,'ج':2,'د':3,'a':0,'b':1,'c':2,'d':3,'A':0,'B':1,'C':2,'D':3,'1':0,'2':1,'3':2,'4':3};
function normAnswerIndex(raw, opts, flagged){
  var a = raw.a;
  if(a === undefined || a === null) a = raw.answer;
  if(a === undefined || a === null) a = raw.correct;
  if(a === undefined || a === null) a = raw.correct_index;
  if(a === undefined || a === null) a = raw.answer_index;
  if(typeof a === 'number' && a >= 0 && a < opts.length) return a;
  if(typeof a === 'string'){
    var s = a.trim();
    var byText = opts.indexOf(s);
    if(byText >= 0) return byText;
    if(s.length === 1 && LETTER[s] !== undefined && LETTER[s] < opts.length) return LETTER[s];
  }
  return flagged;
}

function mapBankQ(raw, meta){
  if(!raw || typeof raw !== 'object') return null;
  if(raw.needs_figure === true || raw.need_figure === true) return null;
  if(raw.figure_ref === true || raw.needs_figure === true) return null;
  if(raw.figure || raw.fig || raw.img || raw.image || raw.diagram) return null;
  if(raw.blocked_reason) return null;
  var text = String(raw.q || raw.question || raw.text || raw.stem || raw.prompt || raw.title || '').trim();
  if(!text) return null;
  var o = normOptions(raw);
  if(o.o.length < 3) return null;
  var a = normAnswerIndex(raw, o.o, o.a);
  if(typeof a !== 'number' || a < 0 || a >= o.o.length) return null;

  var gen = !!(raw.generated === true || meta.generated);
  var basis = String(raw.basis || raw.derived_from || meta.basis || '').trim();
  var num = hasDigits(text);
  var lv = gen ? 3 : (num ? 2 : (text.length > 90 ? 2 : 1));

  var sr = raw.sr && raw.sr.s ? raw.sr : null;
  if(!sr){
    var page = raw.page || raw.book_page || raw.page_number || raw.pg || '';
    var src = raw.source || raw.ref || raw.exam || raw.key || '';
    var line = page ? ('كتاب الوزارة ص ' + page) : (src ? String(src) : ('بنك الفصل الأول · درس ' + meta.lesson));
    if(gen) line += ' · سؤال من إعداد التطبيق';
    sr = {s: line};
  }

  return {
    id: 'bk' + meta.lesson + '_' + (raw.id || (gen ? 'g' : 'o') + (meta.i || 0)),
    q: text,
    o: o.o,
    a: a,
    why: String(raw.why || raw.explain || raw.explanation || raw.solution || '').trim(),
    hint: String(raw.hint || basis || '').trim(),
    sr: sr,
    lv: lv,
    num: num,
    gen: gen,
    basis: basis
  };
}

function loadBank(){
  if(!window.fetch) return;
  /* ملفات bank/physics_* أسئلة فيزياء — مالهاش لازمة في مادة تانية */
  if(SUBJ !== 'ph'){ BANK_ST.done = true; return; }
  var seen = {};
  ALLQ.forEach(function(q){ seen[normKey(q.q)] = 1; });
  var got = [], done = 0;
  function finish(){
    BANK_ST.done = true;
    BANK_ST.questions = got.length;
    if(got.length){
      ALLQ = ALLQ.concat(got);
      if(typeof paintPicks === 'function') paintPicks();
      if(G.state === 'start') toast('بنك المصادر اتحمّل · ' + got.length + ' سؤال');
    }
  }
  function one(n){
    BANK_ST.asked++;
    fetch(BANK_BASE + n + '.json', {cache:'no-store'}).then(function(r){
      if(!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function(data){
      var arr = [], i = 0;
      (data.questions || []).forEach(function(raw){ arr.push(mapBankQ(raw, {lesson:n, generated:false, i:i++})); });
      (data.derived_questions || []).forEach(function(raw){ arr.push(mapBankQ(raw, {lesson:n, generated:true, i:i++})); });
      arr.forEach(function(q){
        if(!q) return;
        var k = normKey(q.q);
        if(seen[k]) return;
        seen[k] = 1;
        got.push(q);
      });
      BANK_ST.loaded++;
    }).catch(function(){ BANK_ST.failed++; }).then(function(){
      done++;
      if(done >= BANK_N) finish();
    });
  }
  for(var n=1;n<=BANK_N;n++) one(n);
}

/* الصعوبة = ترتيب أفضلية مش حائط: المستوى المطلوب الأول وبعده الأقرب له */
function buildPool(level){
  var order = level === 1 ? [1,2,3] : level === 3 ? [3,2,1] : [2,1,3];
  var out = [];
  order.forEach(function(lv){
    out = out.concat(shuffle(ALLQ.filter(function(q){ return (q.lv || 2) === lv; })));
  });
  return out;
}
function isStop(q){ return !!(q && (q.num || (q.lv || 2) >= 3)); }

/* ==================== التخزين ==================== */
var SKEY = 'ascend_runner_v1';
function loadS(){
  var d = {badges:{}, totalCorrect:0, bestDistance:0, runs:0, monsterWins:0, bestStreak:0};
  try{
    var raw = JSON.parse(localStorage.getItem(SKEY) || 'null');
    if(raw && typeof raw === 'object'){
      d.badges = raw.badges || {};
      d.totalCorrect = +raw.totalCorrect || 0;
      d.bestDistance = +raw.bestDistance || 0;
      d.runs = +raw.runs || 0;
      d.monsterWins = +raw.monsterWins || 0;
      d.bestStreak = +raw.bestStreak || 0;
    }
  }catch(e){}
  return d;
}
function saveS(){ try{ localStorage.setItem(SKEY, JSON.stringify(ST)); }catch(e){} }
var ST = loadS();

/* ==================== الشارات ==================== */
var IC = {
  star:'<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>',
  ten:'<path d="M4 5h16M4 12h10M4 19h16"/><path d="M17 9.5l2 2 3-3.5"/>',
  flame:'<path d="M12 3c.6 3.2-1.8 4.4-3.2 6.2C7.3 11 6 12.7 6 15a6 6 0 0 0 12 0c0-2.6-1.4-4.4-2.9-6-.6-.7-1.2-1.4-1.6-2.1-1 1.3-1.5 2.6-1.5 4 0 .8-.6 1.3-1.2 1.1-.8-.2-1.3-1-1.3-1.9C9.5 8.3 10.6 5.4 12 3z"/>',
  shield:'<path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z"/>',
  crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  dodge:'<path d="M4 12h9"/><path d="M13 7l5 5-5 5"/><path d="M4 6v12"/>',
  bolt:'<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>',
  flag:'<path d="M6 21V4"/><path d="M6 4h11l-2 4 2 4H6"/>'
};
function svg(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+p+'</svg>'; }

var BADGES = [
  {id:'first',  ic:'star',   t:'أول إجابة',   d:'جاوبت أول سؤال صح'},
  {id:'ten',    ic:'ten',    t:'عشرة على عشرة', d:'10 إجابات صح على بعض'},
  {id:'streak', ic:'flame',  t:'سلسلة',       d:'3 إجابات صح ورا بعض في جولة'},
  {id:'five',   ic:'bolt',   t:'قوة خمسة',    d:'5 إجابات صح في جولة واحدة'},
  {id:'clean',  ic:'shield', t:'جولة نظيفة',  d:'كل الأسئلة صح من غير غلطة'},
  {id:'dodge',  ic:'dodge',  t:'مراوغ',       d:'عدّيت 5 أسئلة من غير ما تجاوب'},
  {id:'monster',ic:'crown',  t:'قاتل الوحوش', d:'هزّمت الوحش'},
  {id:'finish', ic:'flag',   t:'وصلت للنهاية',d:'وصلت لآخر الطريق'}
];

var pendingBadges = [];
function unlock(id){
  if(ST.badges[id]) return false;
  ST.badges[id] = Date.now();
  saveS();
  pendingBadges.push(id);
  var b = BADGES.filter(function(x){ return x.id === id; })[0];
  if(b && G.state === 'running') toast('شارة جديدة · ' + b.t);
  return true;
}

/* ==================== الصوت ==================== */
var AC = null, soundOn = false, soundWanted = true;
function audioCtx(){
  if(AC) return AC;
  try{
    var K = window.AudioContext || window.webkitAudioContext;
    if(!K) return null;
    AC = new K();
  }catch(e){ AC = null; }
  return AC;
}
function tone(freq, dur, type, vol, slide){
  if(!soundOn) return;
  var a = audioCtx(); if(!a) return;
  try{
    if(a.state === 'suspended' && a.resume) a.resume();
    var o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }catch(e){}
}
function sfx(name){
  if(!soundOn) return;
  if(name === 'gate'){ tone(520,0.12,'sine',0.10); setTimeout(function(){ tone(680,0.14,'sine',0.09); }, 90); }
  else if(name === 'stop'){ tone(300,0.20,'triangle',0.12,210); }
  else if(name === 'ok'){ tone(680,0.10,'sine',0.12); setTimeout(function(){ tone(900,0.16,'sine',0.11); }, 80); }
  else if(name === 'wrong'){ tone(220,0.22,'sawtooth',0.09,140); }
  else if(name === 'crate'){ tone(740,0.09,'square',0.07); setTimeout(function(){ tone(980,0.14,'square',0.06); }, 80); }
  else if(name === 'hint'){ tone(620,0.09,'sine',0.07); }
  else if(name === 'hit'){ tone(180,0.14,'square',0.10,90); }
  else if(name === 'win'){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.18,'sine',0.11); }, i*110); }); }
  else if(name === 'lose'){ [392,330,262].forEach(function(f,i){ setTimeout(function(){ tone(f,0.24,'triangle',0.10); }, i*140); }); }
}
function unlockSound(){
  if(soundOn) return;
  var a = audioCtx();
  if(a && a.state === 'suspended' && a.resume){ try{ a.resume(); }catch(e){} }
  soundOn = !!soundWanted;
  paintSound();
}
function paintSound(){
  var b = $('btn-sound');
  if(b){ b.classList.toggle('off', !soundWanted); b.setAttribute('aria-pressed', soundWanted ? 'true' : 'false'); }
  var w = $('snd-wave');
  if(w) w.style.opacity = soundWanted ? '1' : '0.28';
}

/* ==================== أدوات ==================== */
function $(id){ return document.getElementById(id); }
function clamp(v,a,b){ return v<a?a:v>b?b:v; }
function rnd(a,b){ return a + Math.random()*(b-a); }
function rint(a,b){ return Math.floor(rnd(a,b+1)); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

/* ==================== ثوابت العالم ==================== */
var FOCAL = 340;          // بُعد بؤري للرسم المنظوري
var LANE_X = 104;         // مسافة كل مسار عن النص (وحدات عالم)
var ROAD_HALF = 166;
var RUN_LEN = 13500;      // طول الجولة بالوحدات (450 متر)
var METER = 30;           // 30 وحدة = متر
var BASE_SPEED = 240;     // وحدة/ثانية = 8 م/ث
var SLOW_SPEED = 150;     // سرعة السؤال
var GATE_OPEN_D = 620;    // المسافة اللي عندها يفتح السؤال
var POWER_NEED = 5;       // القوة المطلوبة لهزيمة الوحش

var GATE_AT = [1500, 3300, 5100, 6900, 8700, 10500, 12300];
var OBS_AT = [
  {at:2400, kind:'barrel'}, {at:3300-420, kind:'bar'},
  {at:4200, kind:'barrel'}, {at:6000, kind:'bar'}, {at:6600, kind:'barrel'},
  {at:7800, kind:'barrel'}, {at:9000, kind:'bar'}, {at:9600, kind:'barrel'},
  {at:11100, kind:'bar'}, {at:11700, kind:'barrel'}, {at:12900, kind:'barrel'}
];

/* ==================== حالة اللعبة ==================== */
var G = {
  state:'start', t:0, traveled:0, speed:0, lane:0, laneX:0,
  jump:0, jumpV:0, slide:0, power:0, correct:0, wrong:0, dodges:0, hits:0,
  streak:0, bestStreak:0, objs:[], gate:null, openGate:null,
  boost:0, stumble:0, shake:0, particles:[], monster:null,
  endT:0, win:false, answerLock:false, wrongT:0, runBadges:[],
  total:7, need:5, runLen:RUN_LEN, stopped:false, crateT:0, crate:null,
  help:{hint:1, fifty:1, skip:1}, skipped:0, fight:null, level:2, usedQ:[]
};
var CFG = {level:2, count:7};

/* ==================== الكانفس ==================== */
var ctx = canvas.getContext('2d', {alpha:false});
var W=0, H=0, DPR=1, horizon=0, camH=0, cx=0, skyGrad=null, groundGrad=null;

function resize(){
  W = window.innerWidth; H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W*DPR); canvas.height = Math.round(H*DPR);
  canvas.style.width = W+'px'; canvas.style.height = H+'px';
  ctx.setTransform(DPR,0,0,DPR,0,0);
  horizon = Math.round(H*0.40);
  camH = Math.round(H*0.86) - horizon;
  cx = (W > H) ? Math.round(W*0.34) : W/2;
  groundGrad = null;
  skyGrad = ctx.createLinearGradient(0,0,0,horizon+40);
  skyGrad.addColorStop(0,'#15303f');
  skyGrad.addColorStop(.30,'#3b6a7c');
  skyGrad.addColorStop(.58,'#7ea6ad');
  skyGrad.addColorStop(.80,'#cdb9a0');
  skyGrad.addColorStop(1,'#f0cfa3');
}

function proj(d){ return FOCAL/(d+FOCAL); }
function groundY(s){ return horizon + camH*s; }

/* ==================== بناء الجولة ==================== */
function buildRun(){
  G.state='running'; G.t=0; G.traveled=0; G.speed=BASE_SPEED*0.55;
  G.lane=0; G.laneX=0; G.jump=0; G.jumpV=0; G.slide=0;
  G.power=0; G.correct=0; G.wrong=0; G.dodges=0; G.hits=0; G.skipped=0;
  G.streak=0; G.bestStreak=0; G.objs=[]; G.gate=null; G.openGate=null;
  G.boost=0; G.stumble=0; G.shake=0; G.particles=[]; G.monster=null;
  G.endT=0; G.win=false; G.answerLock=false; G.wrongT=0; G.runBadges=[];
  G.stopped=false; G.crateT=0; G.crate=null; G.fight=null;
  G.help={hint:1, fifty:1, skip:1};
  pendingBadges=[];

  var pool = buildPool(CFG.level);
  var n = Math.max(3, Math.min(CFG.count, pool.length));
  G.level = CFG.level;
  G.total = n;
  G.need = Math.max(2, Math.ceil(n * 0.7));
  G.usedQ = pool.slice(0, n);

  var start = 1500, gap = 1750;
  G.usedQ.forEach(function(q, i){
    G.objs.push({kind:'gate', z: start + i*gap, lane:null, q:q, forceStop:isStop(q),
                 done:false, brk:0, near:false});
  });
  G.runLen = start + n*gap + 950;

  /* صندوقين: مراجعة ومضاعفة */
  G.objs.push({kind:'crate', ck:'review', z:start + gap*0.55, lane:rint(-1,1), done:false});
  G.objs.push({kind:'crate', ck:'double', z:start + gap*(n-1) + gap*0.55, lane:rint(-1,1), done:false});

  /* عوائق بين الأسئلة، وبعيدة عن البوابات */
  for(var z = 900; z < G.runLen - 500; z += 760){
    var nearGate = G.usedQ.some(function(_, i){
      return Math.abs((start + i*gap) - z) < 520;
    });
    if(nearGate) continue;
    G.objs.push({kind: (Math.random() < 0.55 ? 'barrel' : 'bar'), z:z, lane:rint(-1,1), done:false});
  }
  G.objs.push({kind:'monster', z:G.runLen, lane:0, done:false});
  G.objs.sort(function(a,b){ return b.z-a.z; });
  updateHUD();
  updateHelpUI();
}

/* ==================== التحديث ==================== */
function update(dt){
  G.t += dt;
  if(G.paused || G.frozen) return;

  if(G.state === 'monster'){ updateMonster(dt); updateParticles(dt); return; }
  if(G.state === 'wrong'){
    G.wrongT -= dt;
    if(G.wrongT <= 0) resumeAfterWrong();
    updateParticles(dt);
    return;
  }
  if(G.state !== 'running'){ updateParticles(dt); return; }

  if(G.closeT > 0){
    G.closeT -= dt;
    if(G.closeT <= 0) closeGate();
  }

  /* السرعة */
  var sp = BASE_SPEED;
  if(G.openGate) sp = G.openGate.forceStop ? 0 : SLOW_SPEED;
  if(G.crateT > 0){ G.crateT -= dt; sp = 0; if(G.crateT <= 0) hideCrate(); }
  if(G.boost > 0){ sp *= 1.55; G.boost -= dt; }
  if(G.stumble > 0){ sp *= 0.42; G.stumble -= dt; }
  if(G.traveled < 600) sp *= 0.55 + 0.45*(G.traveled/600);   // بداية هادية
  G.speed = sp;
  G.traveled += sp*dt;

  /* المسار */
  var targetX = G.lane * LANE_X;
  G.laneX += (targetX - G.laneX) * Math.min(1, dt*13);

  /* نطة / تزحلق */
  if(G.jump > 0 || G.jumpV > 0){
    G.jump += G.jumpV*dt;
    G.jumpV -= 1900*dt;
    if(G.jump <= 0){ G.jump = 0; G.jumpV = 0; }
  }
  if(G.slide > 0) G.slide -= dt;
  if(G.shake > 0) G.shake = Math.max(0, G.shake - dt*2.4);

  /* الأجسام */
  var prev = G.traveled - sp*dt;
  for(var i=0;i<G.objs.length;i++){
    var o = G.objs[i];
    if(o.done) continue;
    var d0 = o.z - prev, d1 = o.z - G.traveled;

    if(o.kind === 'gate'){
      /* تثبيت مسار البوابة على مسار اللاعب قبل ما تقرب */
      if(o.lane === null && d1 < 1100) o.lane = G.lane;
      if(!o.near && d1 < GATE_OPEN_D && d1 > 0){ o.near = true; openGate(o); }
      if(d1 <= 0 && !o.forceStop){
        if(o.lane !== G.lane){
          o.done = true; o.brk = 1; G.dodges++;
          if(G.openGate === o) closeGate();
          if(G.dodges >= 5) unlock('dodge');
          burst(laneScreenX(o.lane), groundY(1)*0.8, '#B9A6CC', 8, 0.6);
          updateHUD();
        } else if(!o.done){
          answerWrong(-1, o);          // الوقت خلص = إجابة غلط
        }
      }
    } else if(o.kind === 'crate'){
      if(d0 > 0 && d1 <= 0 && o.lane === G.lane && !o.done){
        o.done = true;
        collectCrate(o);
      }
    } else if(o.kind === 'barrel' || o.kind === 'bar'){
      if(d0 > 0 && d1 <= 0 && o.lane === G.lane && !o.done){
        var clear = (o.kind === 'barrel') ? (G.jump > 46) : (G.slide > 0);
        if(!clear){
          o.done = true; G.hits++; G.stumble = 0.55; G.shake = 1;
          burst(laneScreenX(G.lane), groundY(1)*0.82, '#F5A02C', 14, 0.7);
          if(navigator.vibrate) { try{ navigator.vibrate(30); }catch(e){} }
        }
      }
    } else if(o.kind === 'monster'){
      if(d1 < 950 && !o.near){ o.near = true; startMonster(); }
    }
  }

  if(G.traveled >= G.runLen && G.state === 'running') startMonster();
  updateParticles(dt);
  updateHUD();
}

/* ==================== جزيئات ==================== */
function burst(x,y,color,n,life){
  if(G.particles.length > 90) return;
  for(var i=0;i<n;i++){
    var a = rnd(0, Math.PI*2), s = rnd(60, 300);
    G.particles.push({x:x, y:y, vx:Math.cos(a)*s, vy:Math.sin(a)*s - 90,
      life:life||0.7, max:life||0.7, c:color, r:rnd(2,5)});
  }
}
function updateParticles(dt){
  for(var i=G.particles.length-1;i>=0;i--){
    var p = G.particles[i];
    p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 900*dt; p.life -= dt;
    if(p.life <= 0) G.particles.splice(i,1);
  }
}

/* ==================== الوحش ==================== */
var MONCFG = {
  physics: {c1:'#3A2350', c2:'#251634', eye:'#F5A02C', glow:'rgba(245,160,44,.9)',
            mark:'\u26A1', name:'شبح التيار'}
};
function monCfg(){
  var sub = (window.ASCEND_RUNNER_BANK && window.ASCEND_RUNNER_BANK.subject) || 'physics';
  return MONCFG[sub] || MONCFG.physics;
}

function startMonster(){
  if(G.state === 'monster' || G.state === 'end') return;
  closeGate();
  G.state = 'monster';
  G.endT = 0;
  G.win = G.power >= G.need;
  G.monster = {z:G.runLen, lane:0, flinch:0};
  var seq = [], gi = 0, bi = 0;
  var good = Math.min(G.correct, G.total), bad = G.wrong;
  while(gi < good || bi < bad){
    if(bi < bad){ seq.push('hurt'); bi++; }
    if(gi < good){ seq.push('strike'); gi++; }
  }
  G.fight = {t:0, seq:seq, idx:0, next:0, phase:'intro', dmg:0, hurt:0, taken:0};
  G.shake = 1.4;
  var sk = $('btn-skip'); if(sk) sk.classList.add('on');
  if(navigator.vibrate){ try{ navigator.vibrate([40,60,40]); }catch(e){} }
  sfx('stop');
  unlock('finish');
}

function updateMonster(dt){
  G.endT += dt;
  var f = G.fight, m = G.monster;
  if(!f || !m){ finishRun(); return; }
  f.t += dt;
  if(m.flinch > 0) m.flinch = Math.max(0, m.flinch - dt*2.6);
  if(f.hurt > 0) f.hurt = Math.max(0, f.hurt - dt*2);

  if(f.phase === 'intro'){
    m.z -= 420*dt;
    if(f.t > 0.9){ f.phase = 'fight'; f.next = f.t + 0.2; }
    return;
  }
  if(f.phase === 'fight'){
    if(f.t >= f.next && f.idx < f.seq.length){
      var ev = f.seq[f.idx++];
      if(ev === 'strike'){
        f.dmg++; m.flinch = 1;
        burst(cx + rnd(-50,50), groundY(1)-120, '#F5A02C', 12, 0.75);
        G.shake = Math.max(G.shake, 0.6);
        sfx('hit');
      } else {
        f.hurt = 1; f.taken++;
        G.shake = Math.max(G.shake, 0.9);
        burst(cx + rnd(-40,40), groundY(1)-46, '#D0453B', 10, 0.7);
        sfx('wrong');
      }
      f.next = f.t + 0.52;
    }
    var done = (f.idx >= f.seq.length && f.t > f.next + 0.55);
    if(f.t > 5.8 || done){
      f.phase = 'outro';
      f.next = f.t + 1.15;
      G.win = G.power >= G.need;
      if(G.win){ sfx('win'); } else { sfx('lose'); }
    }
    return;
  }
  if(G.win) m.z += 340*dt; else m.z -= 150*dt;
  if(f.t > f.next) finishRun();
}

function fightStrike(){
  var f = G.fight;
  if(!f || G.state !== 'monster' || f.phase !== 'fight') return;
  if(f.dmg >= Math.min(G.correct, G.total)) return;
  f.seq.splice(f.idx, 0, 'strike');
  f.next = 0;
}
function skipFight(){
  if(G.state !== 'monster' || !G.fight) return;
  G.fight.phase = 'outro';
  G.fight.idx = G.fight.seq.length;
  G.fight.dmg = Math.min(G.correct, G.total);
  G.win = G.power >= G.need;
  finishRun();
}

/* ==================== النتيجة ==================== *//* ==================== النتيجة ==================== */
function finishRun(){
  if(G.state === 'end') return;
  G.state = 'end';
  ST.runs++;
  ST.totalCorrect += G.correct;
  if(G.traveled/METER > ST.bestDistance) ST.bestDistance = Math.round(G.traveled/METER);
  if(G.bestStreak > ST.bestStreak) ST.bestStreak = G.bestStreak;
  if(G.win) ST.monsterWins++;
  saveS();
  showEnd();
}

/* ==================== الأحداث ==================== */
function laneScreenX(lane){
  var s = 1;
  return cx + lane*LANE_X*s + (cx - W/2);
}
function setLane(dir){
  if(G.openGate && G.openGate.forceStop) return;
  var nl = clamp(G.lane + dir, -1, 1);
  if(nl === G.lane) return;
  G.lane = nl;
  if(G.openGate && G.openGate.lane !== G.lane){
    closeGate();                       // لفي وهرب من السؤال
  }
}
function jumpNow(){
  if(G.state !== 'running') return;
  if(G.jump > 0) return;
  G.jumpV = 730; G.jump = 1; G.slide = 0;
}
function slideNow(){
  if(G.state !== 'running') return;
  G.slide = 0.72;
  if(G.jump > 0){ G.jump = 0; G.jumpV = -900; }
}

/* نافذة للاختبار */
window.ASCEND_RUNNER = {G:G, start:function(){}, answer:null};

/* ==================== تشغيل ==================== */
function loop(ts){
  var last = loop._last || ts;
  var dt = Math.min(0.05, Math.max(0, (ts-last)/1000));
  loop._last = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

/* ==================== الحلقة الأولى ==================== */
resize();
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', function(){ setTimeout(resize, 220); });
requestAnimationFrame(loop);

/* ==================== الرسم ==================== */
function camX(){ return G.laneX*0.22; }
function sx(worldX, s){ return cx - camX() + worldX*s; }

function draw(){
  var sh = G.shake>0 ? G.shake*7 : 0;
  ctx.fillStyle = '#F6EEDF';
  ctx.fillRect(0,0,W,H);
  ctx.save();
  if(sh) ctx.translate(rnd(-sh,sh), rnd(-sh,sh));
  drawSky();
  drawRoad();
  drawObjects();
  drawPlayer();
  drawParticles();
  ctx.restore();
  if(G.fight && G.fight.hurt > 0){
    ctx.fillStyle = 'rgba(208,69,59,' + (G.fight.hurt*0.20).toFixed(3) + ')';
    ctx.fillRect(0,0,W,H);
  }
  if(G.state === 'monster') drawFightHUD();
}

function pipRow(x, y, left, total, color){
  var n = Math.min(Math.max(1, total), 12), step = 9;
  var on = Math.round(left/total*n);
  for(var i=0;i<n;i++){
    ctx.beginPath();
    ctx.arc(x + i*step, y, 3.2, 0, 6.2832);
    ctx.fillStyle = (i < on) ? color : 'rgba(107,45,140,.16)';
    ctx.fill();
  }
}
function drawFightHUD(){
  var f = G.fight; if(!f) return;
  var w = Math.min(W-44, 330), h = 58;
  var x = (W-w)/2, y = Math.max(12, horizon*0.40);
  ctx.save();
  ctx.globalAlpha = Math.min(1, Math.max(0, f.t*2.5));
  roundRect(x, y, w, h, 18);
  ctx.fillStyle = 'rgba(255,255,255,.93)'; ctx.fill();
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(107,45,140,.16)'; ctx.stroke();
  var total = Math.max(1, G.total);
  pipRow(x+16, y+18, Math.max(0, total - f.dmg), total, '#6B2D8C');
  pipRow(x+16, y+38, Math.max(0, 3 - f.taken), 3, '#D0453B');
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.font = '800 12px Cairo, Tahoma, sans-serif';
  ctx.fillStyle = '#3B2F55';
  ctx.fillText('الوحش', x+w-14, y+18);
  ctx.fillText('إنت', x+w-14, y+38);
  ctx.restore();
}

function drawSky(){
  var g = ctx.createLinearGradient(0,0,0,horizon+30);
  g.addColorStop(0,'#15303f'); g.addColorStop(.30,'#3b6a7c'); g.addColorStop(.58,'#7ea6ad');
  g.addColorStop(.80,'#cdb9a0'); g.addColorStop(1,'#f0cfa3');
  ctx.fillStyle = g; ctx.fillRect(0,0,W,horizon+30);

  var sunX = W*0.20, sunY = horizon*0.88, R = Math.max(W,H)*0.62;
  var s = ctx.createRadialGradient(sunX,sunY,3,sunX,sunY,R);
  s.addColorStop(0,'rgba(255,243,212,.95)'); s.addColorStop(.14,'rgba(255,210,146,.55)');
  s.addColorStop(.42,'rgba(255,190,124,.18)'); s.addColorStop(1,'rgba(255,182,122,0)');
  ctx.fillStyle = s; ctx.fillRect(0,0,W,horizon+30);

  for(var i=0;i<7;i++){
    var cy2 = horizon*(0.18 + i*0.11), cx2 = ((i*151)%W), ww = 90+i*22, hh = 6+(i%3)*3;
    var cg = ctx.createLinearGradient(0,cy2-hh,0,cy2+hh);
    cg.addColorStop(0,'rgba(255,240,220,0)');
    cg.addColorStop(.5,'rgba(255,238,214,'+(0.05+i*0.012).toFixed(3)+')');
    cg.addColorStop(1,'rgba(255,240,220,0)');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx2,cy2,ww,hh,0,0,6.2832); ctx.fill();
  }

  var ridges = [[horizon-0.10*horizon, 0.055*horizon,'rgba(104,126,131,.50)',30,14],
                [horizon-0.06*horizon, 0.040*horizon,'rgba(84,106,107,.60)',120,12]];
  for(var k=0;k<ridges.length;k++){
    var yb=ridges[k][0], amp=ridges[k][1], col=ridges[k][2], seed=ridges[k][3], stp=ridges[k][4];
    ctx.beginPath(); ctx.moveTo(-20,horizon+10);
    for(var x=-20;x<=W+20;x+=stp){
      var yy = yb + Math.sin((x+seed)/72)*amp + Math.sin((x+seed)/27)*amp*0.38;
      ctx.lineTo(x,yy);
    }
    ctx.lineTo(W+20,horizon+10); ctx.closePath(); ctx.fillStyle=col; ctx.fill();
  }
  var hz = ctx.createLinearGradient(0,horizon-0.14*horizon,0,horizon+8);
  hz.addColorStop(0,'rgba(243,211,166,0)'); hz.addColorStop(1,'rgba(243,211,166,.80)');
  ctx.fillStyle = hz; ctx.fillRect(0,horizon-0.14*horizon,W,0.14*horizon+8);

  /* الأرض */
  var gg = ctx.createLinearGradient(0,horizon,0,H);
  gg.addColorStop(0,'#c3ae87'); gg.addColorStop(.18,'#a68f66'); gg.addColorStop(.55,'#8a744f'); gg.addColorStop(1,'#6b5839');
  ctx.fillStyle = gg; ctx.fillRect(0,horizon,W,H-horizon);
  for(var f=-9;f<=9;f++){
    ctx.beginPath(); ctx.moveTo(W/2+f*9,horizon+1); ctx.lineTo(W/2+f*260,H);
    ctx.strokeStyle='rgba(70,55,32,'+(0.05+Math.abs(f)*0.004).toFixed(3)+')';
    ctx.lineWidth=2+Math.abs(f)*0.5; ctx.stroke();
  }
}
function blob(x,y,r,color){
  ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.fillStyle=color; ctx.fill();
}

function roadPt(side, d){
  var sc = proj(d);
  return [sx(side*ROAD_HALF, sc), groundY(sc)];
}
function drawRoad(){
  var dN=-160, dF=7000, N=18, ds=[];
  for(var i=0;i<=N;i++) ds.push(dN + (dF-dN)*Math.pow(i/N,2.1));
  var p;

  ctx.beginPath();
  p = roadPt(-1,dF); ctx.moveTo(p[0],p[1]);
  for(i=N;i>=0;i--){ p=roadPt(-1,ds[i]); ctx.lineTo(p[0],p[1]); }
  for(i=0;i<=N;i++){ p=roadPt(1,ds[i]); ctx.lineTo(p[0],p[1]); }
  ctx.closePath();
  var sF=proj(dF), sN=proj(dN);
  var g=ctx.createLinearGradient(0,groundY(sF),0,groundY(sN));
  g.addColorStop(0,'#9d8f7d'); g.addColorStop(.28,'#655c53');
  g.addColorStop(.68,'#463f3b'); g.addColorStop(1,'#332e2b');
  ctx.fillStyle=g; ctx.fill();

  /* انعكاس ضوء الشمس على الأسفلت */
  ctx.save(); ctx.beginPath();
  p=roadPt(-1,dF); ctx.moveTo(p[0],p[1]);
  for(i=N;i>=0;i--){ p=roadPt(-1,ds[i]); ctx.lineTo(p[0],p[1]); }
  for(i=0;i<=N;i++){ p=roadPt(1,ds[i]); ctx.lineTo(p[0],p[1]); }
  ctx.closePath(); ctx.clip();
  var sp=ctx.createLinearGradient(0,groundY(sF),0,groundY(sN));
  sp.addColorStop(0,'rgba(255,214,168,0)'); sp.addColorStop(.45,'rgba(255,214,168,.11)'); sp.addColorStop(1,'rgba(255,214,168,.02)');
  ctx.fillStyle=sp; ctx.fillRect(0,groundY(sF),W,groundY(sN)-groundY(sF));
  ctx.restore();

  ctx.fillStyle='rgba(255,246,228,.85)';
  for(var k=-1;k<=1;k+=2){
    var wx=k*LANE_X*0.5;
    for(var d=0; d<1700; d+=76){
      var a1=proj(d), a2=proj(d+34);
      var y1=groundY(a1), y2=groundY(a2);
      var w1=Math.max(1,7*a1), w2=Math.max(1,7*a2);
      ctx.beginPath();
      ctx.moveTo(sx(wx,a1)-w1/2,y1); ctx.lineTo(sx(wx,a1)+w1/2,y1);
      ctx.lineTo(sx(wx,a2)+w2/2,y2); ctx.lineTo(sx(wx,a2)-w2/2,y2);
      ctx.closePath(); ctx.fill();
    }
  }

  for(var e=-1;e<=1;e+=2){
    ctx.beginPath();
    p=roadPt(e,dF); ctx.moveTo(p[0],p[1]);
    for(i=N;i>=0;i--){ p=roadPt(e,ds[i]); ctx.lineTo(p[0],p[1]); }
    ctx.lineWidth=2.6; ctx.strokeStyle='rgba(255,246,228,.8)'; ctx.stroke();
  }

  /* أعمدة بظلها */
  for(i=0;i<26;i++){
    var z=i*260, dd=z-(G.traveled%6760);
    if(dd<30||dd>1800) continue;
    var ss=proj(dd), gy2=groundY(ss);
    var hgt=58*ss, wdt=Math.max(1.4,6*ss);
    for(var side=-1;side<=1;side+=2){
      var px=sx(side*(ROAD_HALF+16),ss);
      ctx.fillStyle='rgba(28,22,16,.30)';
      ctx.beginPath(); ctx.ellipse(px+side*16*ss,gy2+2,wdt*2.2,wdt*0.7,0,0,6.2832); ctx.fill();
      var pg=ctx.createLinearGradient(px-wdt/2,0,px+wdt/2,0);
      pg.addColorStop(0,'#4a3826'); pg.addColorStop(.45,'#8a6c4d'); pg.addColorStop(1,'#33281c');
      ctx.fillStyle=pg; ctx.fillRect(px-wdt/2,gy2-hgt,wdt,hgt);
      ctx.fillStyle='rgba(255,206,150,.45)'; ctx.fillRect(px-wdt/2,gy2-hgt,wdt*0.32,hgt);
    }
  }

  /* شجر */
  for(i=0;i<16;i++){
    var z2=300+i*220, d2=z2-(G.traveled%3520);
    if(d2<40||d2>1500) continue;
    var s2=proj(d2), gy3=groundY(s2), side2=(i%2)?-1:1;
    var bx=sx(side2*(ROAD_HALF+70),s2), rr=26*s2;
    ctx.fillStyle='rgba(28,22,16,.24)';
    ctx.beginPath(); ctx.ellipse(bx+side2*18*s2,gy3+2,rr*1.6,rr*0.45,0,0,6.2832); ctx.fill();
    ctx.strokeStyle='#463522'; ctx.lineWidth=Math.max(1,4*s2);
    ctx.beginPath(); ctx.moveTo(bx,gy3); ctx.lineTo(bx,gy3-rr*1.1); ctx.stroke();
    for(var t=0;t<5;t++){
      var tx=bx+(t-2)*rr*0.48, ty=gy3-rr*1.28-Math.sin(t*1.7)*rr*0.3, trr=rr*(0.6+0.1*Math.sin(t*2.1));
      var tg2=ctx.createRadialGradient(tx-trr*0.32,ty-trr*0.36,trr*0.12,tx,ty,trr);
      tg2.addColorStop(0,'#93a56d'); tg2.addColorStop(.55,'#5e7448'); tg2.addColorStop(1,'#39492f');
      ctx.fillStyle=tg2; ctx.beginPath(); ctx.arc(tx,ty,trr,0,6.2832); ctx.fill();
    }
  }
}

function drawObjects(){
  for(var i=0;i<G.objs.length;i++){
    var o = G.objs[i];
    if(o.kind === 'monster'){ continue; }
    var d = o.z - G.traveled;
    if(d < -30 || d > 1500) continue;
    if(o.done && !o.brk) continue;
    if(o.kind === 'gate') drawGate(o, d);
    else if(o.kind === 'barrel') drawBarrel(o, d);
    else if(o.kind === 'bar') drawBar(o, d);
    else if(o.kind === 'crate') drawCrate(o, d);
  }
  if(G.monster){
    var dm = G.monster.z - G.traveled;
    if(dm > -40) drawMonster(dm);
  }
}

function drawGate(o, d){
  var s = proj(d), gy = groundY(s);
  var lane = (o.lane === null ? G.lane : o.lane);
  var x = sx(lane*LANE_X, s);
  var w = 98*s, h = 170*s;
  if(s <= 0.02) return;
  /* هالة على الأرض */
  ctx.beginPath();
  ctx.ellipse(x, gy, w*0.72, w*0.24, 0, 0, 6.2832);
  ctx.fillStyle = 'rgba(107,45,140,.16)'; ctx.fill();
  /* البوابة */
  var r = Math.max(3, 16*s);
  roundRect(x-w/2, gy-h, w, h, r);
  ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
  var active = (G.openGate === o);
  ctx.lineWidth = Math.max(1.4, (active?4:2.6)*s);
  ctx.strokeStyle = active ? '#F5A02C' : '#6B2D8C';
  ctx.stroke();
  /* علامة السؤال */
  var fs = Math.max(9, 62*s);
  ctx.fillStyle = '#6B2D8C';
  ctx.font = '900 '+fs+'px Cairo, Tahoma, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('؟', x, gy-h*0.55);
  /* شريط سفلي */
  ctx.fillStyle = active ? '#F5A02C' : '#E4D8F0';
  roundRect(x-w*0.32, gy-h*0.2, w*0.64, Math.max(2, 7*s), 99);
  ctx.fill();
}

function drawBarrel(o, d){
  var s = proj(d), gy = groundY(s);
  var x = sx(o.lane*LANE_X, s);
  var w = 64*s, h = 66*s;
  if(s <= 0.02) return;
  ctx.beginPath(); ctx.ellipse(x, gy, w*0.62, w*0.2, 0, 0, 6.2832);
  ctx.fillStyle = 'rgba(120,80,30,.14)'; ctx.fill();
  roundRect(x-w/2, gy-h, w, h, Math.max(2,10*s));
  ctx.fillStyle = '#F5A02C'; ctx.fill();
  ctx.fillStyle = '#E08A2E';
  roundRect(x-w/2, gy-h*0.62, w, h*0.16, Math.max(1,4*s)); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.45)';
  roundRect(x-w*0.30, gy-h*0.88, w*0.14, h*0.6, Math.max(1,4*s)); ctx.fill();
}

function drawBar(o, d){
  var s = proj(d), gy = groundY(s);
  var x = sx(o.lane*LANE_X, s);
  var w = 108*s, h = 34*s, lift = 92*s;
  if(s <= 0.02) return;
  ctx.fillStyle = '#5B2C7E';
  roundRect(x-w/2, gy-lift-h, w, h, Math.max(2,8*s)); ctx.fill();
  ctx.fillStyle = '#F5A02C';
  roundRect(x-w/2, gy-lift-h+h*0.62, w, h*0.24, 99); ctx.fill();
  ctx.fillStyle = 'rgba(91,44,126,.5)';
  roundRect(x-w/2+2*s, gy-lift, Math.max(2,7*s), lift, 99); ctx.fill();
  roundRect(x+w/2-Math.max(2,9*s), gy-lift, Math.max(2,7*s), lift, 99); ctx.fill();
}

function drawCrate(o, d){
  var s = proj(d), gy = groundY(s);
  if(s <= 0.02) return;
  var x = sx(o.lane*LANE_X, s);
  var w = 78*s, h = 78*s;
  ctx.beginPath(); ctx.ellipse(x, gy, w*0.6, w*0.2, 0, 0, 6.2832);
  ctx.fillStyle = 'rgba(120,80,30,.16)'; ctx.fill();
  roundRect(x-w/2, gy-h, w, h, Math.max(2,10*s));
  ctx.fillStyle = '#F5A02C'; ctx.fill();
  ctx.fillStyle = '#E08A2E';
  roundRect(x-w/2, gy-h*0.72, w, h*0.12, Math.max(1,3*s)); ctx.fill();
  ctx.fillStyle = '#6B2D8C';
  roundRect(x-w*0.09, gy-h, w*0.18, h, Math.max(1,3*s)); ctx.fill();
  roundRect(x-w/2, gy-h*0.5, w, h*0.14, Math.max(1,3*s)); ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.font = '900 '+Math.max(8, 26*s)+'px Cairo, Tahoma, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.ck === 'double' ? '\u00D72' : '\u061F', x, gy-h*0.28);
}

function drawMonster(d){
  var s = proj(d);
  if(s <= 0.03) return;
  var gy = groundY(s), x = sx(0, s);
  var H2 = 300*s, Wd = 210*s;
  var MC = monCfg();
  var fl = (G.monster && G.monster.flinch) ? G.monster.flinch : 0;
  var pulse = 1 + Math.sin(G.t*7)*0.02;
  ctx.save();
  ctx.translate(x + Math.sin(G.t*54)*7*fl, gy);
  ctx.scale(pulse*(1 + 0.05*fl), pulse*(1 - 0.07*fl));
  /* هالة */
  ctx.beginPath(); ctx.ellipse(0, 0, Wd*0.62, Wd*0.2, 0, 0, 6.2832);
  ctx.fillStyle = 'rgba(60,30,90,.25)'; ctx.fill();
  /* جسم */
  ctx.beginPath();
  ctx.moveTo(-Wd*0.42, 0);
  ctx.quadraticCurveTo(-Wd*0.52, -H2*0.62, -Wd*0.20, -H2*0.80);
  ctx.quadraticCurveTo(0, -H2*0.98, Wd*0.20, -H2*0.80);
  ctx.quadraticCurveTo(Wd*0.52, -H2*0.62, Wd*0.42, 0);
  ctx.closePath();
  var mg = ctx.createLinearGradient(0,-H2,0,0);
  mg.addColorStop(0,MC.c1); mg.addColorStop(1,MC.c2);
  ctx.fillStyle = mg; ctx.fill();
  /* قرون */
  ctx.fillStyle = MC.c2;
  ctx.beginPath();
  ctx.moveTo(-Wd*0.28, -H2*0.74); ctx.lineTo(-Wd*0.42, -H2*1.02); ctx.lineTo(-Wd*0.10, -H2*0.82);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(Wd*0.28, -H2*0.74); ctx.lineTo(Wd*0.42, -H2*1.02); ctx.lineTo(Wd*0.10, -H2*0.82);
  ctx.closePath(); ctx.fill();
  /* عيون */
  var eg = ctx.createRadialGradient(0,-H2*0.62,1,0,-H2*0.62,Wd*0.42);
  eg.addColorStop(0,MC.glow); eg.addColorStop(1,'rgba(245,160,44,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(0,-H2*0.62, Wd*0.42, 0, 6.2832); ctx.fill();
  ctx.fillStyle = MC.eye;
  ctx.beginPath(); ctx.ellipse(-Wd*0.17,-H2*0.62, Wd*0.075, H2*0.045, 0,0,6.2832); ctx.fill();
  ctx.beginPath(); ctx.ellipse( Wd*0.17,-H2*0.62, Wd*0.075, H2*0.045, 0,0,6.2832); ctx.fill();
  /* فم */
  ctx.fillStyle = '#120A1C';
  ctx.beginPath(); ctx.ellipse(0,-H2*0.42, Wd*0.16, H2*0.05, 0,0,6.2832); ctx.fill();
  ctx.fillStyle = '#F4EFE6';
  for(var i=-1;i<=1;i++){
    ctx.beginPath();
    ctx.moveTo(i*Wd*0.07, -H2*0.46); ctx.lineTo(i*Wd*0.07+Wd*0.035, -H2*0.46);
    ctx.lineTo(i*Wd*0.07+Wd*0.017, -H2*0.40); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawPlayer(){
  var gy = groundY(1), x = sx(G.laneX, 1);
  var jump = G.jump;
  var sliding = G.slide > 0;
  var power = G.power;
  var scale = 1.36 + power*0.028;
  var bob = Math.sin(G.traveled/26)*3;
  var y = gy - jump;

  /* ظل */
  var shA = 0.18 * (1 - Math.min(0.7, jump/120));
  ctx.beginPath();
  ctx.ellipse(x, gy+3, 26*scale*(1-Math.min(0.35,jump/300)), 8*scale, 0, 0, 6.2832);
  ctx.fillStyle = 'rgba(60,40,30,'+shA.toFixed(3)+')'; ctx.fill();

  /* هالة القوة */
  if(power > 0){
    var a = 0.10 + power*0.035;
    ctx.beginPath();
    ctx.arc(x, y-46*scale, 42*scale, 0, 6.2832);
    ctx.fillStyle = 'rgba(245,160,44,'+a.toFixed(3)+')'; ctx.fill();
  }

  if(SPR.ready){
    var hgt = 182*scale, wdt = hgt*SPR.ratio;
    ctx.save();
    ctx.translate(x, y + bob*(sliding?0:1));
    ctx.rotate(-0.045);
    if(sliding) ctx.scale(1, 0.72);
    ctx.drawImage(SPR.img, -wdt/2, -hgt, wdt, hgt);
    ctx.restore();
  } else {
  ctx.save();
  ctx.translate(x, y + bob*(sliding?0:1));
  ctx.scale(scale, sliding ? 0.72 : scale);

  var runPh = Math.sin(G.traveled/34);
  var legSwing = sliding ? 0 : runPh*9;
  var armSwing = sliding ? 0 : -runPh*8;

  /* رجلين */
  ctx.fillStyle = '#2E2A3A';
  roundRect(-11, -30 + legSwing*0.2, 9, 30 + legSwing, 4); ctx.fill();
  roundRect(2, -30 - legSwing*0.2, 9, 30 - legSwing, 4); ctx.fill();
  /* حذاء */
  ctx.fillStyle = '#F5A02C';
  roundRect(-12, -3 + legSwing*0.2, 11, 6, 3); ctx.fill();
  roundRect(1, -3 - legSwing*0.2, 11, 6, 3); ctx.fill();

  /* جسم */
  ctx.fillStyle = '#6B2D8C';
  roundRect(-16, -76, 32, 48, 11); ctx.fill();
  /* شنطة برتقالي على الضهر */
  ctx.fillStyle = '#F5A02C';
  roundRect(-13, -70, 26, 30, 8); ctx.fill();
  ctx.fillStyle = '#E08A2E';
  roundRect(-8, -62, 16, 8, 4); ctx.fill();
  /* دراعات */
  ctx.fillStyle = '#C97C3A';
  roundRect(-21, -72 + armSwing*0.4, 7, 26, 3.5); ctx.fill();
  roundRect(14, -72 - armSwing*0.4, 7, 26, 3.5); ctx.fill();
  /* رقبة وراس */
  ctx.fillStyle = '#C97C3A';
  roundRect(-4, -84, 8, 10, 3); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -92, 12.5, 0, 6.2832); ctx.fillStyle = '#C97C3A'; ctx.fill();
  /* شعر من ورا */
  ctx.beginPath(); ctx.arc(0, -95, 12.6, Math.PI*1.02, Math.PI*1.98); ctx.fillStyle = '#241C2E'; ctx.fill();
  roundRect(-12.6, -96, 25.2, 9, 4); ctx.fillStyle = '#241C2E'; ctx.fill();
  ctx.restore();
  }

  /* خط سرعة */
  if(G.boost > 0){
    ctx.strokeStyle = 'rgba(245,160,44,.6)'; ctx.lineWidth = 2;
    for(var i=0;i<4;i++){
      var yy = y - 20 - i*18;
      ctx.beginPath(); ctx.moveTo(x-30-i*6, yy); ctx.lineTo(x-52-i*10, yy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x+30+i*6, yy); ctx.lineTo(x+52+i*10, yy); ctx.stroke();
    }
  }
}

function drawParticles(){
  for(var i=0;i<G.particles.length;i++){
    var p = G.particles[i];
    ctx.globalAlpha = Math.max(0, p.life/p.max);
    ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function roundRect(x,y,w,h,r){
  r = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
  ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
  ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
  ctx.closePath();
}

/* ==================== واجهة: HUD ==================== */
var elDistN = $('dist-n'), elPowerN = $('power-n'), elPowerB = $('power-b'),
    elPowerFill = $('power-fill'), elProg = $('prog-i');
var SEGS = 7;

function updateHUD(){
  if(elDistN) elDistN.textContent = Math.round(G.traveled/METER);
  if(elPowerN) elPowerN.textContent = G.power + ' / ' + G.need;
  if(elPowerFill) elPowerFill.style.width = (Math.min(1, G.power/Math.max(1,G.need))*100).toFixed(1) + '%';
  if(elPowerB) elPowerB.className = 'power-b' + (G.power >= G.need ? ' hot' : '');
  if(elProg) elProg.style.width = Math.min(100, (G.traveled/G.runLen)*100).toFixed(1) + '%';
}

/* ==================== واجهة: لوحة السؤال ==================== */
var elPanel = $('gate-panel'), elQ = $('gp-q'), elSrc = $('gp-src'),
    elOpts = $('gp-opts'), elWhy = $('gp-why'), elWhyT = $('gp-why-t'),
    elHint = $('gp-hint'), elNext = $('gp-next'),
    elChip = $('gp-chip'), elHintCard = $('gp-hintcard');

function openGate(o){
  if(G.openGate) return;
  G.openGate = o;
  G.answerLock = false;
  G.closeT = 0;
  var q = o.q || ALLQ[0];
  o.q = q;
  var correct = q.a;
  var others = [];
  for(var i=0;i<q.o.length;i++) if(i !== correct) others.push(i);
  others = shuffle(others).slice(0, 2);
  var picks = shuffle([correct].concat(others));
  o.opts = picks.map(function(idx){ return {text:q.o[idx], correct: idx === correct}; });

  elQ.textContent = q.q;
  elSrc.textContent = (q.sr && q.sr.s) ? q.sr.s : '';
  elSrc.style.display = (q.sr && q.sr.s) ? '' : 'none';
  elWhy.hidden = true;
  elHintCard.hidden = true;
  elChip.hidden = !o.forceStop;
  elHint.style.display = o.forceStop ? 'none' : '';
  var html = '';
  for(var j=0;j<o.opts.length;j++){
    html += '<button class="gp-opt" data-i="'+j+'"><span class="rd">'+
      '<svg class="i-ok" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round">'+
      '<path d="M5 13l4.5 4.5L19 7"/></svg>'+
      '<svg class="i-no" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round">'+
      '<path d="M6 6l12 12M18 6L6 18"/></svg></span><span>'+esc(o.opts[j].text)+'</span></button>';
  }
  elOpts.innerHTML = html;
  updateHelpUI();
  elPanel.classList.add('on');
  sfx(o.forceStop ? 'stop' : 'gate');
}
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

function closeGate(){
  G.openGate = null;
  if(elPanel) elPanel.classList.remove('on');
  if(elWhy) elWhy.hidden = true;
}

function answer(i){
  var o = G.openGate;
  if(!o || G.answerLock || G.state !== 'running') return;
  if(!o.opts || !o.opts[i]) return;
  G.answerLock = true;
  var btns = elOpts.querySelectorAll('.gp-opt');
  for(var k=0;k<btns.length;k++) btns[k].disabled = true;

  if(o.opts[i].correct){ answerRight(o, i, btns); }
  else { answerWrong(i, o, btns); }
}

function answerRight(o, i, btns){
  if(btns[i]) btns[i].className = 'gp-opt ok';
  G.power++; G.correct++; G.streak++;
  if(G.streak > G.bestStreak) G.bestStreak = G.streak;
  G.boost = 0.95;
  o.done = true; o.brk = 1;
  var s = proj(Math.max(0, o.z - G.traveled));
  burst(sx((o.lane===null?G.lane:o.lane)*LANE_X, s), groundY(s)*0.9, '#F5A02C', 18, 0.85);
  burst(cx, groundY(1)*0.8, '#6B2D8C', 10, 0.7);
  if(G.correct === 1) unlock('first');
  if(ST.totalCorrect + G.correct >= 10) unlock('ten');
  if(G.streak >= 3) unlock('streak');
  if(G.correct >= 5) unlock('five');
  G.closeT = 0.45;
  sfx('ok');
  if(G.streak > 0 && G.streak % 3 === 0){
    G.help.hint = Math.min(2, G.help.hint + 1);
    G.help.fifty = Math.min(2, G.help.fifty + 1);
    G.help.skip = Math.min(2, G.help.skip + 1);
    toast('ثلاثة صح ورا بعض · المساعدات رجعت');
  }
  updateHelpUI();
  updateHUD();
}

function answerWrong(i, o, btns){
  if(o){ o.done = true; o.brk = 1; }
  G.wrong++; G.streak = 0;
  G.state = 'wrong';
  G.wrongT = 3.4;
  var q = (o && o.q) || ALLQ[0];
  if(btns){
    if(i >= 0 && btns[i]) btns[i].className = 'gp-opt no';
    for(var k=0;k<btns.length;k++){
      btns[k].disabled = true;
      if(o && o.opts && o.opts[k] && o.opts[k].correct) btns[k].className = 'gp-opt ok';
    }
  }
  elWhyT.innerHTML = '<b>الإجابة الصح: ' + esc(q.o[q.a]) + '</b><br>' + esc(q.why || '');
  elWhy.hidden = false;
  elHint.style.display = 'none';
  G.shake = 0.8;
  sfx('wrong');
  if(navigator.vibrate){ try{ navigator.vibrate(50); }catch(e){} }
  updateHUD();
}

function resumeAfterWrong(){
  G.state = 'running';
  closeGate();
  G.answerLock = false;
}

/* ==================== الصناديق ==================== */
function showCrate(title, body, icon){
  var el = $('crate-card'); if(!el) return;
  $('cc-title').textContent = title;
  $('cc-body').textContent = body;
  $('cc-ic').textContent = icon;
  el.classList.add('on');
  G.crateT = 2.6;
}
function hideCrate(){
  var el = $('crate-card'); if(el) el.classList.remove('on');
  G.crateT = 0;
}
function addQuestions(k){
  var used = {};
  G.usedQ.forEach(function(q){ used[q.id || q.q] = 1; });
  var fresh = ALLQ.filter(function(q){ return !used[q.id || q.q]; });
  var add = Math.min(k, fresh.length);
  if(!add) return 0;
  fresh = shuffle(fresh).slice(0, add);
  var gap = 1750, baseZ = G.runLen - 950;
  fresh.forEach(function(q, i){
    G.objs.push({kind:'gate', z: baseZ + (i+1)*gap, lane:null, q:q,
                 forceStop:isStop(q), done:false, brk:0, near:false});
    G.usedQ.push(q);
  });
  G.total += add;
  G.need = Math.max(2, Math.ceil(G.total * 0.7));
  G.runLen = baseZ + add*gap + 950;
  G.objs.forEach(function(o){ if(o.kind === 'monster') o.z = G.runLen; });
  G.objs.sort(function(a,b){ return b.z-a.z; });
  return add;
}
function collectCrate(o){
  sfx('crate');
  burst(cx + rnd(-30,30), groundY(1)*0.72, '#F5A02C', 14, 0.7);
  if(o.ck === 'double'){
    var added = addQuestions(G.total);
    if(added > 0){
      showCrate('صندوق مضاعفة', 'الأسئلة بقت ' + G.total + '، والوحش محتاج ' + G.need + ' إجابة صح.', '×2');
      updateHUD();
      return;
    }
    G.help.hint = Math.min(2, G.help.hint + 1);
    showCrate('صندوق مضاعفة', 'البنك مفيهوش أسئلة زيادة، خد تلميح بدالها.', '+');
    updateHelpUI();
    return;
  }
  var nq = G.openGate ? G.openGate.q : nextQuestion();
  var idea = (nq && nq.hint) ? nq.hint : 'راجع الفكرة الأساسية للسؤال الجاي.';
  G.help.hint = Math.min(2, G.help.hint + 1);
  showCrate('مراجعة سريعة', idea, '؟');
  updateHelpUI();
}
function nextQuestion(){
  for(var i=0;i<G.objs.length;i++){
    var o = G.objs[i];
    if(o.kind === 'gate' && !o.done && o.z > G.traveled) return o.q;
  }
  return null;
}

/* ==================== المساعدات ==================== */
function updateHelpUI(){
  var h = G.help || {hint:0, fifty:0, skip:0};
  var a = $('h-hint-n'), b = $('h-fifty-n'), c = $('h-skip-n');
  if(a) a.textContent = h.hint;
  if(b) b.textContent = h.fifty;
  if(c) c.textContent = h.skip;
  var bh = $('h-hint'), bf = $('h-fifty'), bs = $('h-skip');
  if(bh) bh.disabled = h.hint <= 0;
  if(bf) bf.disabled = h.fifty <= 0;
  if(bs) bs.disabled = h.skip <= 0;
}
function useHint(){
  var o = G.openGate;
  if(!o || G.help.hint <= 0 || o.hintShown || G.answerLock) return;
  G.help.hint--;
  o.hintShown = true;
  $('gp-hint-t').textContent = (o.q && o.q.hint) ? o.q.hint : 'مفيش تلميح للسؤال ده، راجع القانون.';
  elHintCard.hidden = false;
  updateHelpUI();
  sfx('hint');
}
function useFifty(){
  var o = G.openGate;
  if(!o || G.help.fifty <= 0 || G.answerLock) return;
  var btns = elOpts.querySelectorAll('.gp-opt');
  var removed = 0;
  for(var i=0;i<btns.length;i++){
    var idx = +btns[i].getAttribute('data-i');
    if(o.opts[idx] && !o.opts[idx].correct && removed < 1){
      btns[i].style.display = 'none';
      removed++;
    }
  }
  if(!removed) return;
  G.help.fifty--;
  updateHelpUI();
  sfx('hint');
}
function useSkip(){
  var o = G.openGate;
  if(!o || G.help.skip <= 0 || G.answerLock) return;
  G.help.skip--;
  G.skipped++;
  G.dodges++;
  o.done = true;
  o.brk = 1;
  closeGate();
  G.boost = 0.3;
  updateHelpUI();
  updateHUD();
  sfx('crate');
}

/* ==================== واجهة: أوفيرلاي / توست ==================== */
function show(id){ var el=$(id); if(el) el.classList.add('on'); }
function hide(id){ var el=$(id); if(el) el.classList.remove('on'); }

var toastT = null;
function toast(msg){
  var el = $('toast'); if(!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(function(){ el.classList.remove('on'); }, 1900);
}

/* ==================== واجهة: الشارات ==================== */
function renderBadges(){
  var g = $('badges-grid'); if(!g) return;
  var html = '';
  for(var i=0;i<BADGES.length;i++){
    var b = BADGES[i], on = !!ST.badges[b.id];
    html += '<div class="bdg'+(on?' on':'')+'"><div class="ic">'+svg(IC[b.ic]||IC.star)+'</div>'+
      '<b>'+esc(b.t)+'</b><span>'+esc(b.d)+'</span></div>';
  }
  g.innerHTML = html;
  var n = 0; for(var k in ST.badges) if(ST.badges[k]) n++;
  var sub = $('badges-sub');
  if(sub) sub.textContent = n ? ('معاك '+n+' من '+BADGES.length+' شارة') : 'لسه مفيش شارات. أول سؤال صح يفتح أول شارة.';
}

/* ==================== واجهة: النهاية ==================== */
function showEnd(){
  var m = Math.round(G.traveled/METER);
  var allRight = (G.correct === G.total && G.wrong === 0);
  if(allRight) unlock('clean');
  if(G.win) unlock('monster');
  saveS();

  $('end-emoji').innerHTML = G.win
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="#F5A02C" stroke-width="1.7" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5.5v1.5A3.5 3.5 0 0 0 9 10"/><path d="M16 5h2.5v1.5A3.5 3.5 0 0 1 15 10"/><path d="M12 13v3"/><path d="M8.5 20h7"/><path d="M10 16h4l1 4H9z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="#5B2C7E" stroke-width="1.7" stroke-linejoin="round"><path d="M6 20V11a6 6 0 0 1 12 0v9"/><path d="M4 20h16"/><path d="M9 4l-1.5-2M15 4l1.5-2"/><circle cx="10" cy="11" r="1.4" fill="#5B2C7E"/><circle cx="14" cy="11" r="1.4" fill="#5B2C7E"/><path d="M10 15h4"/></svg>';
  $('end-title').textContent = G.win ? 'هزّمت الوحش' : 'الوحش غلبك';
  $('end-sub').textContent = G.win
    ? 'قوتك وصلت ' + G.power + '، والمطلوب كان ' + G.need + '.'
    : 'قوتك كانت ' + G.power + ' وكنت محتاج ' + G.need + '. جاوب صح أكتر في الجولة اللي بعدها.';

  var stats = [
    ['المسافة', m + ' م'],
    ['إجابات صح', G.correct + ' من ' + G.total],
    ['غلط', String(G.wrong)],
    ['عدّيت أسئلة', String(G.dodges)]
  ];
  $('end-stats').innerHTML = stats.map(function(s){
    return '<div class="stat"><b>'+esc(s[1])+'</b><span>'+esc(s[0])+'</span></div>';
  }).join('');

  var nb = $('end-badges');
  var seen = {};
  pendingBadges = pendingBadges.filter(function(id){ if(seen[id]) return false; seen[id] = 1; return true; });
  var list = pendingBadges.map(function(id){
    var b = BADGES.filter(function(x){ return x.id===id; })[0];
    return b ? '<span class="nb-chip">'+svg(IC[b.ic]||IC.star)+esc(b.t)+'</span>' : '';
  }).join('');
  nb.innerHTML = list;
  var sk = $('btn-skip'); if(sk) sk.classList.remove('on');
  show('ov-end');
}

/* ==================== الإدخال ==================== */
var pt = {x:0, y:0, t:0, on:false};
function ptDown(e){
  if(G.state === 'monster'){ fightStrike(); return; }
  var t = e.touches ? e.touches[0] : e;
  pt.x = t.clientX; pt.y = t.clientY; pt.t = Date.now(); pt.on = true;
}
function ptUp(e){
  if(!pt.on) return;
  pt.on = false;
  var t = (e.changedTouches ? e.changedTouches[0] : e);
  if(!t) return;
  var dx = t.clientX - pt.x, dy = t.clientY - pt.y;
  var adx = Math.abs(dx), ady = Math.abs(dy);
  if(Math.max(adx, ady) < 26) return;
  if(adx > ady) setLane(dx > 0 ? 1 : -1);
  else if(dy < 0) jumpNow();
  else slideNow();
}
canvas.addEventListener('pointerdown', ptDown, {passive:true});
canvas.addEventListener('pointerup', ptUp, {passive:true});
canvas.addEventListener('touchstart', ptDown, {passive:true});
canvas.addEventListener('touchend', ptUp, {passive:true});
canvas.addEventListener('touchmove', function(e){ if(e.cancelable) e.preventDefault(); }, {passive:false});

window.addEventListener('keydown', function(e){
  var k = e.key;
  if(k === 'ArrowLeft' || k === 'a' || k === 'A'){ setLane(-1); e.preventDefault(); }
  else if(k === 'ArrowRight' || k === 'd' || k === 'D'){ setLane(1); e.preventDefault(); }
  else if(k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' '){ jumpNow(); e.preventDefault(); }
  else if(k === 'ArrowDown' || k === 's' || k === 'S'){ slideNow(); e.preventDefault(); }
  else if(k === '1' || k === '2' || k === '3'){ answer(+k - 1); }
});

elOpts.addEventListener('click', function(e){
  var b = e.target.closest ? e.target.closest('.gp-opt') : null;
  if(!b || b.disabled) return;
  answer(+b.getAttribute('data-i'));
});
elNext.addEventListener('click', function(){
  if(G.state === 'wrong'){ G.wrongT = 0; }
});

/* ==================== أزرار ==================== */
$('btn-play').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);
$('btn-badges').addEventListener('click', function(){ renderBadges(); show('ov-badges'); });
$('btn-badges2').addEventListener('click', function(){ renderBadges(); show('ov-badges'); });
$('btn-badges3').addEventListener('click', function(){ renderBadges(); show('ov-badges'); });
$('btn-badges-close').addEventListener('click', function(){ hide('ov-badges'); });
$('btn-back').addEventListener('click', backToApp);
$('btn-back2').addEventListener('click', backToApp);
$('btn-quit').addEventListener('click', backToApp);
$('btn-pause').addEventListener('click', function(){
  if(G.state === 'running' || G.state === 'wrong'){ G.paused = true; show('ov-pause'); }
});
$('btn-resume').addEventListener('click', function(){ G.paused = false; hide('ov-pause'); });
$('btn-restart').addEventListener('click', function(){ hide('ov-pause'); startGame(); });

/* ==================== اختيار المستوى والعدد ==================== */
function paintPicks(){
  var names = {1:'سهل', 2:'متوسط', 3:'صعب'};
  var lvs = document.querySelectorAll('#pills-lv .pill');
  for(var i=0;i<lvs.length;i++) lvs[i].classList.toggle('on', +lvs[i].getAttribute('data-lv') === CFG.level);
  var ns = document.querySelectorAll('#pills-n .pill');
  for(var j=0;j<ns.length;j++) ns[j].classList.toggle('on', +ns[j].getAttribute('data-n') === CFG.count);
  var sum = $('pick-sum');
  if(sum){
    var avail = ALLQ.length;
    var n = Math.min(CFG.count, avail);
    sum.textContent = (names[CFG.level] || 'متوسط') + ' · ' + n + ' أسئلة · محتاج ' +
      Math.max(2, Math.ceil(n*0.7)) + ' صح' + (avail > 7 ? (' · البنك فيه ' + avail) : '');
  }
}
(function bindPicks(){
  var lvs = document.querySelectorAll('#pills-lv .pill');
  for(var i=0;i<lvs.length;i++) lvs[i].addEventListener('click', function(){
    CFG.level = +this.getAttribute('data-lv'); paintPicks(); sfx('hint');
  });
  var ns = document.querySelectorAll('#pills-n .pill');
  for(var j=0;j<ns.length;j++) ns[j].addEventListener('click', function(){
    CFG.count = +this.getAttribute('data-n'); paintPicks(); sfx('hint');
  });
})();
paintPicks();
paintSound();

/* المساعدات */
var bHint = $('h-hint'), bFifty = $('h-fifty'), bSkip = $('h-skip');
if(bHint) bHint.addEventListener('click', useHint);
if(bFifty) bFifty.addEventListener('click', useFifty);
if(bSkip) bSkip.addEventListener('click', useSkip);

/* الصوت */
var bSnd = $('btn-sound');
if(bSnd) bSnd.addEventListener('click', function(e){
  if(e && e.stopPropagation) e.stopPropagation();
  soundWanted = !soundWanted;
  soundOn = soundWanted;
  paintSound();
  if(soundOn) sfx('hint');
});
function firstTap(){
  unlockSound();
  document.removeEventListener('pointerdown', firstTap);
  document.removeEventListener('touchstart', firstTap);
  document.removeEventListener('keydown', firstTap);
}
document.addEventListener('pointerdown', firstTap, {passive:true});
document.addEventListener('touchstart', firstTap, {passive:true});
document.addEventListener('keydown', firstTap);

/* تخطي المعركة */
var bFightSkip = $('btn-skip');
if(bFightSkip) bFightSkip.addEventListener('click', skipFight);

function backToApp(){
  try{ location.href = 'index.html'; }catch(e){}
}

function startGame(){
  hide('ov-start'); hide('ov-end'); hide('ov-badges'); hide('ov-pause');
  G.paused = false;
  buildRun();
  updateHUD();
}

/* ==================== وضع التصوير والاختبار ==================== */
function debugShot(mode){
  document.body.classList.add('noanim');
  var tt = $('toast'); if(tt) tt.classList.remove('on');
  ['ov-start','ov-end','ov-badges','ov-pause'].forEach(function(id){
    var e = $(id); if(e){ e.classList.remove('on'); e.style.display = 'none'; }
  });
  buildRun();
  G.paused = false;
  var gates = G.objs.filter(function(o){ return o.kind === 'gate'; });

  if(mode === 'start'){
    var os = $('ov-start'); if(os){ os.style.display = ''; os.classList.add('on'); }
    paintPicks();
    G.frozen = true; return;
  }
  if(mode === 'run'){
    G.traveled = 4300; G.lane = 1; G.laneX = LANE_X; G.power = 3; G.correct = 3;
    G.objs.forEach(function(o){ if(o.z < G.traveled + 60) o.done = true; });
  } else if(mode === 'gate' || mode === 'wrong'){
    var target = gates[Math.min(1, gates.length-1)] || null;
    if(target){
      G.traveled = target.z - 420;
      G.objs.forEach(function(o){ if(o.z < target.z) o.done = true; });
      target.lane = 0; target.near = true;
      G.lane = 0; G.laneX = 0; G.power = 2; G.correct = 2;
      openGate(target);
      if(mode === 'wrong'){
        var wi = 0;
        for(var i=0;i<target.opts.length;i++) if(!target.opts[i].correct){ wi = i; break; }
        answer(wi);
      }
    }
  } else if(mode === 'stop'){
    var st = null;
    gates.forEach(function(o){ if(!st && o.forceStop) st = o; });
    if(!st){
      var nq = null;
      ALLQ.forEach(function(q){ if(!nq && q.num) nq = q; });
      if(!nq) ALLQ.forEach(function(q){ if(!nq && (q.lv||2) >= 3) nq = q; });
      if(nq && gates[0]){ gates[0].q = nq; gates[0].forceStop = isStop(nq); st = gates[0]; }
    }
    if(st){
      G.traveled = st.z - 340;
      G.objs.forEach(function(o){ if(o.z < st.z) o.done = true; });
      st.lane = 0; st.near = true; G.lane = 0; G.laneX = 0;
      G.power = 2; G.correct = 2;
      openGate(st);
    }
  } else if(mode === 'crate'){
    var cr = null;
    G.objs.forEach(function(o){ if(!cr && o.kind === 'crate') cr = o; });
    if(cr){
      G.traveled = cr.z - 330;
      G.lane = cr.lane; G.laneX = cr.lane*LANE_X;
      G.power = 3; G.correct = 3;
      G.objs.forEach(function(o){ if(o.z < G.traveled - 80) o.done = true; });
      collectCrate(cr);
      cr.done = true;
    }
  } else if(mode === 'fight'){
    G.traveled = G.runLen - 380; G.power = 5; G.correct = 5; G.wrong = 1;
    G.objs.forEach(function(o){ if(o.kind !== 'monster') o.done = true; });
    startMonster();
    if(G.fight){ G.fight.t = 2.4; G.fight.phase = 'fight'; G.fight.idx = 3; G.fight.dmg = 3; G.fight.taken = 1; }
    if(G.monster){ G.monster.z = G.traveled + 300; G.monster.flinch = 0.55; }
    G.shake = 0.4;
    G.frozen = true; updateHUD(); return;
  } else if(mode === 'badges'){
    ST.badges = {first:1, ten:1, streak:1, five:1};
    renderBadges();
    var ob = $('ov-badges'); ob.style.display = ''; ob.classList.add('on');
    G.frozen = true; return;
  } else if(mode === 'win' || mode === 'lose'){
    G.traveled = G.runLen - 420; G.dodges = 2;
    if(mode === 'win'){ G.correct = G.total; G.power = G.total; G.wrong = 0; G.win = true; pendingBadges = ['monster','clean']; }
    else { G.correct = 2; G.power = 2; G.wrong = 3; G.win = false; pendingBadges = []; }
    G.state = 'end';
    showEnd();
    var oe = $('ov-end'); oe.style.display = ''; oe.classList.add('on');
    G.frozen = true; return;
  } else if(mode === 'monster'){
    G.traveled = G.runLen - 420; G.power = 2; G.correct = 2;
    G.objs.forEach(function(o){ if(o.kind !== 'monster') o.done = true; });
    startMonster();
    G.endT = 0.5;
    if(G.fight) G.fight.t = 1.2;
  }
  G.frozen = true;
  updateHUD();
}

function correctIdx(o){
  for(var i=0;i<o.opts.length;i++) if(o.opts[i].correct) return i;
  return 0;
}
function wrongIdx(o){
  for(var i=0;i<o.opts.length;i++) if(!o.opts[i].correct) return i;
  return 0;
}

function autotest(){
  var out = [];
  function log(ok, name, extra){ out.push((ok?'PASS':'FAIL')+' · '+name+(extra?' · '+extra:'')); }
  function noCrates(){ G.objs.forEach(function(o){ if(o.kind === 'crate') o.done = true; }); }
  function gatesOf(){ return G.objs.filter(function(o){ return o.kind === 'gate'; }); }

  function simulate(mode){
    buildRun(); G.paused = false; G.frozen = false;
    noCrates();
    var steps = 0;
    while(G.state !== 'end' && steps < 60000){
      update(1/60); steps++;
      var o = G.openGate;
      if(o && !G.answerLock && G.state === 'running'){
        if(mode === 'right') answer(correctIdx(o));
        else if(mode === 'wrong') answer(wrongIdx(o));
        else if(mode === 'dodge'){
          if(o.forceStop) answer(correctIdx(o));
          else setLane(o.lane === G.lane ? (G.lane === 0 ? 1 : -1) : 0);
        }
      }
      if(mode !== 'dodge'){
        for(var i=0;i<G.objs.length;i++){
          var b = G.objs[i];
          if(b.done || (b.kind !== 'barrel' && b.kind !== 'bar')) continue;
          var d = b.z - G.traveled;
          if(b.lane === G.lane && d > 20 && d < 135){
            if(b.kind === 'barrel') jumpNow(); else slideNow();
          }
        }
      }
    }
    return {state:G.state, correct:G.correct, wrong:G.wrong, power:G.power, dodges:G.dodges,
            hits:G.hits, win:G.win, dist:Math.round(G.traveled/METER), steps:steps,
            total:G.total, need:G.need, fight:G.fight};
  }

  /* ---------- الـ13 الأصلية ---------- */
  var a = simulate('right');
  log(a.state === 'end', 'الجولة الكاملة بتخلص', 'state='+a.state);
  log(a.win === true, 'كل الإجابات صح تهزم الوحش', 'power='+a.power+' need='+a.need);
  log(a.correct === a.total, 'كل أسئلة الجولة اتجاوبت صح', 'correct='+a.correct+' total='+a.total);
  log(a.power === a.total, 'مؤشر القوة اتملى', 'power='+a.power);
  log(a.hits === 0, 'النطة والتزحلق عدّوا العوائق', 'hits='+a.hits);
  log(a.dist >= 380, 'المسافة قربت آخر الطريق', 'dist='+a.dist);

  var b = simulate('wrong');
  log(b.win === false, 'الإجابات الغلط بتخلي الوحش يكسب', 'power='+b.power);
  log(b.wrong === b.total, 'كل الغلط اتسجل', 'wrong='+b.wrong);
  log(b.correct === 0, 'مفيش إجابة صح', 'correct='+b.correct);

  var c = simulate('dodge');
  log(c.state === 'end' && c.dodges >= 2, 'التفادي بيعدّي البوابات العادية', 'dodges='+c.dodges);
  log(c.wrong === 0, 'التفادي من غير أي إجابة غلط', 'wrong='+c.wrong);

  var d0 = ST.totalCorrect;
  buildRun(); noCrates();
  var g = null;
  gatesOf().forEach(function(o){ if(!g && !o.forceStop) g = o; });
  g = g || gatesOf()[0];
  G.traveled = g.z - 500; g.lane = G.lane;
  openGate(g);
  var openedWith = g.lane;
  setLane(1);
  log(g.lane === openedWith && G.openGate === null, 'السحب لمسار تاني بيقفل السؤال', 'lane='+openedWith);
  log(ST.totalCorrect >= d0, 'التخزين شغال', 'total='+ST.totalCorrect);

  /* ---------- أسئلة الوقفة ---------- */
  buildRun(); noCrates();
  var sg = null;
  gatesOf().forEach(function(o){ if(!sg && o.forceStop) sg = o; });
  var planted = false;
  if(!sg){
    var stopQ = null;
    ALLQ.forEach(function(q){ if(!stopQ && isStop(q)) stopQ = q; });
    var g0 = gatesOf()[0];
    if(stopQ && g0){ g0.q = stopQ; g0.forceStop = isStop(stopQ); sg = g0; planted = true; }
  }
  if(sg){
    G.traveled = sg.z - 300; sg.lane = 0; G.lane = 0; G.laneX = 0;
    openGate(sg);
    var t0 = G.traveled, l0 = G.lane;
    setLane(1);
    for(var i=0;i<90;i++) update(1/60);
    log(G.traveled === t0, 'السؤال المحسوب بيوقف الجري', 'd='+(G.traveled-t0));
    log(G.lane === l0, 'مش بتقدر تلف حول السؤال المحسوب');
    log(G.openGate === sg && !sg.done, 'السؤال مستني إجابة مش بيفوت', planted ? 'planted' : 'from-bank');
  } else {
    log(false, 'السؤال المحسوب بيوقف الجري', 'مفيش سؤال وقفة في البنك');
  }

  CFG.level = 3; buildRun(); noCrates();
  var h3 = null;
  gatesOf().forEach(function(o){ if(!h3 && o.q && (o.q.lv||2) >= 3) h3 = o; });
  log(!!h3 && h3.forceStop === true, 'سؤال المستوى 3 بيبقى سؤال وقفة', h3 ? ('lv='+h3.q.lv) : 'مفيش');
  CFG.level = 2; CFG.count = 7;

  /* ---------- الصناديق ---------- */
  CFG.count = 3;
  buildRun();
  var dc = null;
  G.objs.forEach(function(o){ if(!dc && o.kind === 'crate' && o.ck === 'double') dc = o; });
  var t1 = G.total, n1 = G.need;
  if(dc){
    collectCrate(dc);
    log(G.total > t1, 'صندوق المضاعفة بيضيف أسئلة', 'total='+t1+'->'+G.total);
    log(G.need > n1, 'المضاعفة بترفع المطلوب', 'need='+n1+'->'+G.need);
    var seenIds = {}, dup = false;
    G.usedQ.forEach(function(q){ var k = q.id || q.q; if(seenIds[k]) dup = true; seenIds[k] = 1; });
    log(!dup, 'مفيش سؤال متكرر بعد المضاعفة');
    log(gatesOf().length === G.total, 'عدد البوابات = عدد الأسئلة', gatesOf().length+'/'+G.total);
    var addCap = addQuestions(500);
    var seen2 = {}, dup2 = false;
    G.usedQ.forEach(function(q){ var k = q.id || q.q; if(seen2[k]) dup2 = true; seen2[k] = 1; });
    log(!dup2 && G.total <= ALLQ.length, 'المضاعفة بتتقص على اللي البنك يقدر عليه', 'add='+addCap+' total='+G.total+' bank='+ALLQ.length);
  } else {
    log(false, 'صندوق المضاعفة موجود');
  }

  buildRun();
  var rc = null;
  G.objs.forEach(function(o){ if(!rc && o.kind === 'crate' && o.ck === 'review') rc = o; });
  var t2 = G.total, h2 = G.help.hint;
  if(rc){
    collectCrate(rc);
    log(G.total === t2, 'صندوق المراجعة مش بيغيّر عدد الأسئلة', 'total='+G.total);
    log(G.help.hint >= h2, 'صندوق المراجعة بيدي تلميح', 'hint='+G.help.hint);
    log($('crate-card') && $('crate-card').classList.contains('on'), 'كارت الصندوق بيظهر');
    hideCrate();
  } else {
    log(false, 'صندوق المراجعة موجود');
  }

  /* ---------- المساعدات ---------- */
  CFG.count = 7;
  buildRun(); noCrates();
  var g3 = gatesOf()[0];
  G.traveled = g3.z - 400; g3.lane = 0; G.lane = 0; g3.near = true;
  openGate(g3);
  G.help.fifty = 1;
  var before = g3.opts.length;
  useFifty();
  var btns = elOpts.querySelectorAll('.gp-opt'), shown = 0, keptCorrect = false;
  for(var k=0;k<btns.length;k++){
    if(btns[k].style.display === 'none') continue;
    shown++;
    var idx = +btns[k].getAttribute('data-i');
    if(g3.opts[idx] && g3.opts[idx].correct) keptCorrect = true;
  }
  log(shown === before-1 && keptCorrect, 'الحذف بيشيل غلط واحد ويسيب الصح', 'shown='+shown+'/'+before);
  log(G.help.fifty === 0, 'عدّاد الحذف نقص');

  G.help.hint = 1;
  g3.hintShown = false;
  useHint();
  log(!elHintCard.hidden && G.help.hint === 0, 'التلميح بيظهر ويقلّل العدّاد', 'hint='+G.help.hint);

  /* ---------- المعركة ---------- */
  log(!!a.fight && a.fight.dmg === Math.min(a.correct, a.total), 'المعركة بتضرب بعدد الإجابات الصح', 'dmg='+(a.fight?a.fight.dmg:'-'));
  buildRun(); noCrates();
  G.power = 0; G.correct = 0; G.wrong = 2;
  startMonster();
  var inFight = G.state === 'monster' && !!G.fight;
  skipFight();
  log(inFight && G.state === 'end' && G.win === false, 'تخطي المعركة بيوصل للنتيجة على طول', 'state='+G.state);

  /* ---------- الصعوبة ---------- */
  var anyLv3 = ALLQ.some(function(q){ return (q.lv||2) === 3; });
  CFG.level = 3; CFG.count = 5; buildRun();
  log(!anyLv3 || (G.usedQ[0] && (G.usedQ[0].lv||2) === 3), 'المستوى الصعب بيبدأ بأسئلة المستوى 3',
      G.usedQ[0] ? ('lv='+G.usedQ[0].lv) : '-');
  CFG.level = 1; buildRun();
  log(G.usedQ.length > 0 && (G.usedQ[0].lv||2) <= 2, 'المستوى السهل مبيبدأش بسؤال صعب',
      G.usedQ[0] ? ('lv='+G.usedQ[0].lv) : '-');
  CFG.level = 2; CFG.count = 7; buildRun();

  /* ---------- محوّل بنك المصادر ---------- */
  var mq = mapBankQ({q:'شحنة 2 كولوم عدت في 4 ثواني، شدة التيار؟', o:['0.5 أمبير','2 أمبير','8 أمبير'], a:0, page:12},
                    {lesson:1, generated:false, i:0});
  log(!!mq && mq.num === true && isStop(mq) && /ص 12/.test(mq.sr.s),
      'المحوّل: سؤال فيه أرقام = وقفة وبياخد رقم الصفحة', mq ? ('lv='+mq.lv+' num='+mq.num) : '-');
  var mg2 = mapBankQ({question:'علاقة شدة التيار بالجهد', options:[{text:'طردية', correct:true},{text:'عكسية'},{text:'مفيش'}],
                      basis:'قانون أوم'}, {lesson:2, generated:true, i:1});
  log(!!mg2 && mg2.lv === 3 && mg2.a === 0 && /إعداد التطبيق/.test(mg2.sr.s),
      'المحوّل: سؤال مشتق = مستوى 3 ومكتوب إنه من إعداد التطبيق', mg2 ? ('a='+mg2.a) : '-');
  log(mapBankQ({q:'س', o:['أ','ب','ج'], a:0, needs_figure:true}, {lesson:1, generated:false}) === null,
      'المحوّل بيرمي أسئلة الأشكال');
  log(BANK_ST.loaded + BANK_ST.failed === BANK_N || !BANK_ST.done,
      'بنك المصادر: التحميل بيسيب اللعبة شغالة', 'ok='+BANK_ST.loaded+' fail='+BANK_ST.failed+' q='+BANK_ST.questions);

  var el = document.getElementById('testlog');
  if(el){ el.hidden = false; el.textContent = out.join('\n'); }
  window.__ASC_TEST__ = out;
  try{ document.title = 'TEST ' + out.filter(function(x){ return x.indexOf('FAIL')===0; }).length + ' fails'; }catch(e){}
}

/* ==================== الإقلاع ==================== *//* ==================== الإقلاع ==================== */
window.ASCEND_RUNNER = {
  G:G, start:startGame, answer:answer, setLane:setLane, jump:jumpNow, slide:slideNow,
  shot:debugShot, test:autotest, store:ST
};

(function boot(){
  try{
    window.addEventListener('error', function(ev){
      var el = document.getElementById('testlog');
      if(el){ el.hidden = false; el.textContent = 'JSERROR · ' + (ev.message||'') + ' · ' + (ev.filename||'') + ':' + (ev.lineno||''); }
    });
    var q = (location.search || '').replace(/^\?/,'');
    var p = {};
    q.split('&').forEach(function(kv){
      var a = kv.split('='); if(a[0]) p[decodeURIComponent(a[0])] = decodeURIComponent(a[1]||'');
    });
    loadBank();
    if(p.shot) setTimeout(function(){ debugShot(p.shot); }, 900);
    if(p.autotest){ setTimeout(autotest, 80); }
  }catch(e){}
})();

})();
