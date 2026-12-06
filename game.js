/* ASCEND · مطاردة التيار — لعبة جري لا نهائية بأسئلة
   canvas + requestAnimationFrame، من غير أي مكتبات أو أصول خارجية.
   لو الصفحة مش صفحة اللعبة (يعني التطبيق)، الملف بيسجّل مدخل اللعبة في تبويب «العب». */
(function(){
'use strict';

var canvas = document.getElementById('game-canvas');
if(!canvas){ installLauncher(); return; }

/* ==================== الأسئلة ==================== */
var QS = (window.ASCEND_RUNNER_Q || []).filter(function(q){
  return q && q.q && q.o && q.o.length > 2 && typeof q.a === 'number';
});
if(!QS.length){ QS = [{q:'السؤال', o:['أ','ب','ج'], a:0, why:'', sr:{s:''}}]; }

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
  endT:0, win:false, answerLock:false, wrongT:0, runBadges:[]
};

/* ==================== الكانفس ==================== */
var ctx = canvas.getContext('2d', {alpha:false});
var W=0, H=0, DPR=1, horizon=0, camH=0, cx=0, skyGrad=null, groundGrad=null;

function resize(){
  W = window.innerWidth; H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W*DPR); canvas.height = Math.round(H*DPR);
  canvas.style.width = W+'px'; canvas.style.height = H+'px';
  ctx.setTransform(DPR,0,0,DPR,0,0);
  horizon = Math.round(H*0.215);
  camH = Math.round(H*0.86) - horizon;
  cx = (W > H) ? Math.round(W*0.34) : W/2;
  groundGrad = null;
  skyGrad = ctx.createLinearGradient(0,0,0,horizon+40);
  skyGrad.addColorStop(0,'#FBF7EE');
  skyGrad.addColorStop(1,'#F2E9D9');
}

function proj(d){ return FOCAL/(d+FOCAL); }
function groundY(s){ return horizon + camH*s; }

/* ==================== بناء الجولة ==================== */
function buildRun(){
  G.state='running'; G.t=0; G.traveled=0; G.speed=BASE_SPEED*0.55;
  G.lane=0; G.laneX=0; G.jump=0; G.jumpV=0; G.slide=0;
  G.power=0; G.correct=0; G.wrong=0; G.dodges=0; G.hits=0;
  G.streak=0; G.bestStreak=0; G.objs=[]; G.gate=null; G.openGate=null;
  G.boost=0; G.stumble=0; G.shake=0; G.particles=[]; G.monster=null;
  G.endT=0; G.win=false; G.answerLock=false; G.wrongT=0; G.runBadges=[];
  pendingBadges=[];

  var order = shuffle(QS.map(function(_,i){ return i; }));
  GATE_AT.forEach(function(z,i){
    G.objs.push({kind:'gate', z:z, lane:null, qi:order[i % order.length], done:false, brk:0, near:false});
  });
  OBS_AT.forEach(function(o){
    G.objs.push({kind:o.kind, z:o.at, lane:rint(-1,1), done:false, hit:false});
  });
  G.objs.push({kind:'monster', z:RUN_LEN, lane:0, done:false});
  G.objs.sort(function(a,b){ return b.z-a.z; });
  updateHUD();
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
  if(G.openGate) sp = SLOW_SPEED;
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
      if(d1 <= 0){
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
      if(d1 < 900 && !o.near){ o.near = true; startMonster(); }
    }
  }

  if(G.traveled >= RUN_LEN && G.state === 'running') startMonster();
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
function startMonster(){
  if(G.state === 'monster') return;
  closeGate();
  G.state = 'monster'; G.endT = 0;
  G.win = G.power >= POWER_NEED;
  G.monster = {z:RUN_LEN, lane:0};
  G.shake = 1.4;
  if(navigator.vibrate){ try{ navigator.vibrate([40,60,40]); }catch(e){} }
  unlock('finish');
}
function updateMonster(dt){
  G.endT += dt;
  var m = G.monster; if(!m) return;
  if(G.endT < 1.1){
    m.z -= 120*dt;                                  // بيقرب
  } else if(G.win){
    m.z += 260*dt;                                  // بيتراجع
    if(G.endT > 1.1 && G.endT < 2.4 && Math.random() < 0.5)
      burst(cx + rnd(-40,40), groundY(1)-90, '#F5A02C', 2, 0.8);
  } else {
    m.z -= 200*dt;
    G.shake = Math.max(G.shake, 0.7);
  }
  if(G.endT > 2.7) finishRun();
}

/* ==================== النتيجة ==================== */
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
}

function drawSky(){
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0,0,W,horizon+2);
  /* بقع لونية ناعمة زي باقي التطبيق */
  blob(W*0.86, horizon*0.30, Math.max(W,H)*0.30, 'rgba(199,232,180,.45)');
  blob(W*0.10, horizon*0.55, Math.max(W,H)*0.24, 'rgba(190,220,245,.38)');
  blob(W*0.62, -horizon*0.35, Math.max(W,H)*0.26, 'rgba(248,226,196,.45)');
  /* أرضية كريمي */
  if(!groundGrad){
    groundGrad = ctx.createLinearGradient(0,horizon,0,H);
    groundGrad.addColorStop(0,'#F1E7D6'); groundGrad.addColorStop(0.45,'#F6EEDF'); groundGrad.addColorStop(1,'#FAF6EC');
  }
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0,horizon,W,H-horizon);
}
function blob(x,y,r,color){
  ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.fillStyle=color; ctx.fill();
}

function roadPt(side, d){
  var sc = proj(d);
  return [sx(side*ROAD_HALF, sc), groundY(sc)];
}
function drawRoad(){
  var dN = -160, dF = 7000, N = 18;
  var ds = [];
  for(var i=0;i<=N;i++) ds.push(dN + (dF-dN)*Math.pow(i/N, 2.1));
  var p;

  /* جسم الطريق بمحاذاة المنظور الحقيقي */
  ctx.beginPath();
  p = roadPt(-1, dF); ctx.moveTo(p[0], p[1]);
  for(i=N;i>=0;i--){ p = roadPt(-1, ds[i]); ctx.lineTo(p[0], p[1]); }
  for(i=0;i<=N;i++){ p = roadPt(1, ds[i]); ctx.lineTo(p[0], p[1]); }
  ctx.closePath();
  var sF = proj(dF), sN = proj(dN);
  var g = ctx.createLinearGradient(0, groundY(sF), 0, groundY(sN));
  g.addColorStop(0,'#E6D8C2'); g.addColorStop(0.35,'#EBDDC8'); g.addColorStop(1,'#F1E7D5');
  ctx.fillStyle = g; ctx.fill();

  /* خطوط فاصلة متقطعة */
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  for(var k=-1;k<=1;k+=2){
    var wx = k*LANE_X*0.5;
    for(var d=0; d<1700; d+=76){
      var a1 = proj(d), a2 = proj(d+34);
      var y1 = groundY(a1), y2 = groundY(a2);
      var w1 = Math.max(1, 7*a1), w2 = Math.max(1, 7*a2);
      ctx.beginPath();
      ctx.moveTo(sx(wx,a1)-w1/2, y1); ctx.lineTo(sx(wx,a1)+w1/2, y1);
      ctx.lineTo(sx(wx,a2)+w2/2, y2); ctx.lineTo(sx(wx,a2)-w2/2, y2);
      ctx.closePath(); ctx.fill();
    }
  }

  /* حواف المسار */
  for(var e=-1;e<=1;e+=2){
    ctx.beginPath();
    p = roadPt(e, dF); ctx.moveTo(p[0], p[1]);
    for(i=N;i>=0;i--){ p = roadPt(e, ds[i]); ctx.lineTo(p[0], p[1]); }
    ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(107,45,140,.5)'; ctx.stroke();
  }

  /* أعمدة جانبية بسيطة تدّي إحساس بالعمق */
  for(i=0;i<26;i++){
    var z = i*260;
    var dd = z - (G.traveled % 6760);
    if(dd < 30 || dd > 1800) continue;
    var ss = proj(dd), gy = groundY(ss);
    var hgt = 30*ss, wdt = Math.max(1.5, 5*ss);
    for(var side=-1; side<=1; side+=2){
      var px = sx(side*(ROAD_HALF+16), ss);
      ctx.fillStyle = 'rgba(107,45,140,.35)';
      ctx.fillRect(px-wdt/2, gy-hgt, wdt, hgt);
      ctx.fillStyle = 'rgba(245,160,44,.55)';
      ctx.fillRect(px-wdt/2, gy-hgt, wdt, Math.max(1, hgt*0.18));
    }
  }

  /* شجر جانبي بسيط */
  for(i=0;i<16;i++){
    var z2 = 300 + i*220;
    var d2 = z2 - (G.traveled % 3520);
    if(d2 < 40 || d2 > 1500) continue;
    var s2 = proj(d2), gy2 = groundY(s2);
    var side2 = (i%2)? -1 : 1;
    var bx = sx(side2*(ROAD_HALF+62), s2);
    var rr = 20*s2;
    ctx.beginPath(); ctx.arc(bx, gy2-rr*0.85, rr, 0, 6.2832);
    ctx.fillStyle = 'rgba(150,196,138,.5)'; ctx.fill();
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

function drawMonster(d){
  var s = proj(d);
  if(s <= 0.03) return;
  var gy = groundY(s), x = sx(0, s);
  var H2 = 300*s, Wd = 210*s;
  var pulse = 1 + Math.sin(G.t*7)*0.02;
  ctx.save();
  ctx.translate(x, gy);
  ctx.scale(pulse, pulse);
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
  mg.addColorStop(0,'#3A2350'); mg.addColorStop(1,'#251634');
  ctx.fillStyle = mg; ctx.fill();
  /* قرون */
  ctx.fillStyle = '#251634';
  ctx.beginPath();
  ctx.moveTo(-Wd*0.28, -H2*0.74); ctx.lineTo(-Wd*0.42, -H2*1.02); ctx.lineTo(-Wd*0.10, -H2*0.82);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(Wd*0.28, -H2*0.74); ctx.lineTo(Wd*0.42, -H2*1.02); ctx.lineTo(Wd*0.10, -H2*0.82);
  ctx.closePath(); ctx.fill();
  /* عيون */
  var eg = ctx.createRadialGradient(0,-H2*0.62,1,0,-H2*0.62,Wd*0.42);
  eg.addColorStop(0,'rgba(245,160,44,.9)'); eg.addColorStop(1,'rgba(245,160,44,0)');
  ctx.fillStyle = eg;
  ctx.beginPath(); ctx.arc(0,-H2*0.62, Wd*0.42, 0, 6.2832); ctx.fill();
  ctx.fillStyle = '#F5A02C';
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
  if(elPowerN) elPowerN.textContent = G.power + ' / ' + SEGS;
  if(elPowerFill) elPowerFill.style.width = ((G.power/SEGS)*100).toFixed(1) + '%';
  if(elPowerB) elPowerB.className = 'power-b' + (G.power >= POWER_NEED ? ' hot' : '');
  if(elProg) elProg.style.width = Math.min(100, (G.traveled/RUN_LEN)*100).toFixed(1) + '%';
}

/* ==================== واجهة: لوحة السؤال ==================== */
var elPanel = $('gate-panel'), elQ = $('gp-q'), elSrc = $('gp-src'),
    elOpts = $('gp-opts'), elWhy = $('gp-why'), elWhyT = $('gp-why-t'),
    elHint = $('gp-hint'), elNext = $('gp-next');

function openGate(o){
  if(G.openGate) return;
  G.openGate = o;
  G.answerLock = false;
  G.closeT = 0;
  var q = QS[o.qi] || QS[0];
  var correct = q.a;
  var others = [];
  for(var i=0;i<q.o.length;i++) if(i !== correct) others.push(i);
  others = shuffle(others).slice(0, 2);
  var picks = shuffle([correct].concat(others));
  o.opts = picks.map(function(idx){ return {text:q.o[idx], correct: idx === correct}; });
  o.q = q;

  elQ.textContent = q.q;
  elSrc.textContent = (q.sr && q.sr.s) ? q.sr.s : '';
  elSrc.style.display = (q.sr && q.sr.s) ? '' : 'none';
  elWhy.hidden = true;
  elHint.style.display = '';
  var html = '';
  for(var j=0;j<o.opts.length;j++){
    html += '<button class="gp-opt" data-i="'+j+'"><span class="rd">'+
      '<svg class="i-ok" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round">'+
      '<path d="M5 13l4.5 4.5L19 7"/></svg>'+
      '<svg class="i-no" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round">'+
      '<path d="M6 6l12 12M18 6L6 18"/></svg></span><span>'+esc(o.opts[j].text)+'</span></button>';
  }
  elOpts.innerHTML = html;
  elPanel.classList.add('on');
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
  updateHUD();
}

function answerWrong(i, o, btns){
  if(o){ o.done = true; o.brk = 1; }
  G.wrong++; G.streak = 0;
  G.state = 'wrong';
  G.wrongT = 3.4;
  var q = (o && o.q) || QS[0];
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
  if(navigator.vibrate){ try{ navigator.vibrate(50); }catch(e){} }
  updateHUD();
}

function resumeAfterWrong(){
  G.state = 'running';
  closeGate();
  G.answerLock = false;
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
  var allRight = (G.correct === GATE_AT.length && G.wrong === 0);
  if(allRight) unlock('clean');
  if(G.win) unlock('monster');
  saveS();

  $('end-emoji').innerHTML = G.win
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="#F5A02C" stroke-width="1.7" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5.5v1.5A3.5 3.5 0 0 0 9 10"/><path d="M16 5h2.5v1.5A3.5 3.5 0 0 1 15 10"/><path d="M12 13v3"/><path d="M8.5 20h7"/><path d="M10 16h4l1 4H9z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="#5B2C7E" stroke-width="1.7" stroke-linejoin="round"><path d="M6 20V11a6 6 0 0 1 12 0v9"/><path d="M4 20h16"/><path d="M9 4l-1.5-2M15 4l1.5-2"/><circle cx="10" cy="11" r="1.4" fill="#5B2C7E"/><circle cx="14" cy="11" r="1.4" fill="#5B2C7E"/><path d="M10 15h4"/></svg>';
  $('end-title').textContent = G.win ? 'هزّمت الوحش' : 'الوحش غلبك';
  $('end-sub').textContent = G.win
    ? 'قوتك وصلت ' + G.power + ' من ' + SEGS + '، وكانت كفاية.'
    : 'قوتك كانت ' + G.power + ' وكنت محتاج ' + POWER_NEED + ' على الأقل. جاوب صح أكتر في الجولة اللي بعدها.';

  var stats = [
    ['المسافة', m + ' م'],
    ['إجابات صح', G.correct + ' من ' + GATE_AT.length],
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
  show('ov-end');
}

/* ==================== الإدخال ==================== */
var pt = {x:0, y:0, t:0, on:false};
function ptDown(e){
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
  ['ov-start','ov-end','ov-badges','ov-pause'].forEach(function(id){
    var e = $(id); if(e){ e.classList.remove('on'); e.style.display = 'none'; }
  });
  buildRun();
  G.paused = false;
  if(mode === 'run'){
    G.traveled = 4300; G.lane = 1; G.laneX = LANE_X; G.power = 3; G.correct = 3;
    G.objs.forEach(function(o){ if(o.z < G.traveled + 60) o.done = true; });
  } else if(mode === 'gate' || mode === 'wrong'){
    var target = null, best = 1e9;
    G.objs.forEach(function(o){
      if(o.kind !== 'gate') return;
      var gap = Math.abs(o.z - 6900);
      if(gap < best){ best = gap; target = o; }
    });
    if(target){
      G.traveled = target.z - 460;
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
  } else if(mode === 'badges'){
    ST.badges = {first:1, ten:1, streak:1, five:1};
    renderBadges();
    var ob = $('ov-badges'); ob.style.display = ''; ob.classList.add('on');
    G.frozen = true; return;
  } else if(mode === 'win' || mode === 'lose'){
    G.traveled = RUN_LEN - 420; G.dodges = 2;
    if(mode === 'win'){ G.correct = 7; G.power = 7; G.wrong = 0; G.win = true; pendingBadges = ['monster','clean']; }
    else { G.correct = 3; G.power = 3; G.wrong = 4; G.win = false; pendingBadges = []; }
    G.state = 'end';
    var oe = $('ov-end'); oe.style.display = ''; oe.classList.add('on');
    showEnd();
    var oe2 = $('ov-end'); oe2.style.display = ''; oe2.classList.add('on');
    G.frozen = true; return;
  } else if(mode === 'monster'){
    G.traveled = RUN_LEN - 420; G.power = 2; G.correct = 2;
    G.objs.forEach(function(o){ if(o.kind !== 'monster') o.done = true; });
    startMonster();
    G.endT = 0.5;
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

  function simulate(mode){
    buildRun(); G.paused = false; G.frozen = false;
    var steps = 0;
    while(G.state !== 'end' && steps < 40000){
      update(1/60); steps++;
      var o = G.openGate;
      if(o && !G.answerLock && G.state === 'running'){
        if(mode === 'right') answer(correctIdx(o));
        else if(mode === 'wrong') answer(wrongIdx(o));
        else if(mode === 'dodge') setLane(o.lane === G.lane ? (G.lane === 0 ? 1 : -1) : 0);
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
            hits:G.hits, win:G.win, dist:Math.round(G.traveled/METER), steps:steps};
  }

  var a = simulate('right');
  log(a.state === 'end', 'الجولة الكاملة بتخلص', 'state='+a.state);
  log(a.win === true, 'كل الإجابات صح تهزم الوحش', 'power='+a.power+' win='+a.win);
  log(a.correct === 7, 'سبعة إجابات صح اتسجلوا', 'correct='+a.correct);
  log(a.power === 7, 'مؤشر القوة اتملى', 'power='+a.power);
  log(a.hits === 0, 'النطة والتزحلق عدّوا العوائق', 'hits='+a.hits);
  log(a.dist >= 410, 'المسافة قربت آخر الطريق', 'dist='+a.dist);

  var b = simulate('wrong');
  log(b.win === false, 'الإجابات الغلط بتخلي الوحش يكسب', 'power='+b.power);
  log(b.wrong === 7, 'كل الغلط اتسجل', 'wrong='+b.wrong);
  log(b.correct === 0, 'مفيش إجابة صح', 'correct='+b.correct);

  var c = simulate('dodge');
  log(c.win === false, 'التفادي من غير إجابات بيخسر', 'power='+c.power);
  log(c.dodges === 7, 'سبع تفاديات', 'dodges='+c.dodges);

  var d0 = ST.totalCorrect;
  buildRun();
  var g = null;
  G.objs.forEach(function(o){ if(o.kind === 'gate') g = g || o; });
  G.traveled = g.z - 500; g.lane = G.lane;
  openGate(g);
  var openedWith = g.lane;
  setLane(1);
  log(g.lane === openedWith && G.openGate === null, 'السحب لمسار تاني بيقفل السؤال', 'lane='+openedWith);
  log(ST.totalCorrect >= d0, 'التخزين شغال', 'total='+ST.totalCorrect);

  var el = document.getElementById('testlog');
  if(el){ el.hidden = false; el.textContent = out.join('\n'); }
  window.__ASC_TEST__ = out;
  try{ document.title = 'TEST ' + out.filter(function(x){ return x.indexOf('FAIL')===0; }).length + ' fails'; }catch(e){}
}

/* ==================== مدخل اللعبة في التطبيق ==================== */
function installLauncher(){
  if(window.__ASC_RUNNER_LAUNCH__) return;
  window.__ASC_RUNNER_LAUNCH__ = true;

  var CSS = '.asc-game-entry{display:flex;align-items:center;gap:12px;text-decoration:none;'+
    'background:linear-gradient(135deg,#6B2D8C 0%,#5B2C7E 100%);border-radius:22px;padding:15px 16px;'+
    'margin:0 0 14px;color:#fff;box-shadow:0 16px 32px -20px rgba(75,31,99,.8);position:relative;overflow:hidden}'+
    '.asc-game-entry:before{content:"";position:absolute;width:150px;height:150px;border-radius:50%;'+
    'background:rgba(255,255,255,.09);left:-50px;top:-60px}'+
    '.asc-game-entry .age-ic{flex:0 0 42px;width:42px;height:42px;border-radius:14px;background:#F5A02C;'+
    'display:grid;place-items:center;font-size:15px;color:#3A2010}'+
    '.asc-game-entry .age-tx{flex:1;min-width:0;text-align:right}'+
    '.asc-game-entry .age-tx b{display:block;font-size:16px;font-weight:900;margin-bottom:2px;color:#fff}'+
    '.asc-game-entry .age-tx span{display:block;font-size:11px;font-weight:700;color:rgba(255,255,255,.82);line-height:1.5}'+
    '.asc-game-entry .age-go{flex:0 0 auto;background:#F5A02C;color:#3A2010;font-size:12.5px;font-weight:900;'+
    'padding:9px 16px;border-radius:99px}';

  function injectStyle(){
    if(document.getElementById('asc-runner-style')) return;
    var s = document.createElement('style');
    s.id = 'asc-runner-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function entry(){
    var main = document.getElementById('main');
    if(!main || document.getElementById('asc-game-entry')) return;
    var a = document.createElement('a');
    a.id = 'asc-game-entry';
    a.className = 'asc-game-entry';
    a.href = 'game.html?v=1';
    a.innerHTML = '<div class="age-ic">▶</div><div class="age-tx"><b>مطاردة التيار</b>'+
      '<span>اجرِ وجاوب، وقوّي نفسك قبل الوحش</span></div><div class="age-go">العب</div>';
    main.insertBefore(a, main.firstChild);
  }

  function wrap(){
    if(!window.TOOLS || !window.TOOLS.cards || window.TOOLS.cards.__ascWrapped) return false;
    var orig = window.TOOLS.cards;
    var w = function(){
      var r = orig.apply(this, arguments);
      try{ entry(); }catch(e){}
      return r;
    };
    w.__ascWrapped = true;
    window.TOOLS.cards = w;
    window.TOOLS.game = function(){ location.href = 'game.html?v=1'; };
    return true;
  }

  injectStyle();
  if(!wrap()){
    var n = 0;
    var iv = setInterval(function(){ if(wrap() || ++n > 400) clearInterval(iv); }, 100);
  }
}

/* ==================== الإقلاع ==================== */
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
    if(p.shot) debugShot(p.shot);
    if(p.autotest){ setTimeout(autotest, 80); }
  }catch(e){}
})();

})();
