/* ============================================================
   ASCEND boot layer
   - applies the saved look before anything else paints
   - real loading screen with byte progress while the app shell loads
   - name + phone sign-in (device only, no server, no codes)
   - colour / light / font settings before entering
   - cinematic door scene with a WebAudio sound design
   - then the app itself; heavy bundles load afterwards, on demand
   ============================================================ */
(function () {
  'use strict';
  var D = document.documentElement, BODY = document.body;
  var K_SET = 'nib_settings', K_PROF = 'asc_prof', K_SCENE = 'asc_scene';
  var ACCENTS = ['cyan', 'gold', 'violet', 'emerald'];
  var ACCENT_NAMES = { cyan: 'سماوي', gold: 'ذهبي', violet: 'بنفسجي', emerald: 'أخضر' };

  /* ---------- storage ---------- */
  function jget(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return (v && typeof v === 'object') ? v : d; }
    catch (e) { return d; }
  }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  function settings() {
    var s = jget(K_SET, {});
    s.fs = +s.fs || 100;
    s.theme = s.theme === 'light' ? 'light' : 'dark';
    s.accent = ACCENTS.indexOf(s.accent) >= 0 ? s.accent : 'cyan';
    s.light = s.light === 'white' ? 'white' : 'warm';
    return s;
  }
  function saveSettings(s) { jset(K_SET, s); apply(s); }
  var ACCENT_VARS = {
    cyan: ['#22d3ee', '#38bdf8', '34,211,238'],
    gold: ['#fbbf24', '#f59e0b', '251,191,36'],
    violet: ['#a78bfa', '#818cf8', '167,139,250'],
    emerald: ['#34d399', '#10b981', '52,211,153']
  };
  function apply(s) {
    var av = ACCENT_VARS[s.accent] || ACCENT_VARS.cyan;
    D.style.setProperty('--cy', av[0]);
    D.style.setProperty('--cy2', av[1]);
    D.style.setProperty('--cyrgb', av[2]);
    D.setAttribute('data-accent', s.accent);
    D.setAttribute('data-light', s.light);
    D.setAttribute('data-theme', s.theme);
    D.style.setProperty('--fs', (s.fs || 100) / 100);
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', s.theme === 'light' ? '#F4F7FB' : (s.light === 'warm' ? '#0a0704' : '#040914'));
    if (window.NB && window.NB.applySettings) { try { window.NB.applySettings(); } catch (e) {} }
  }
  function profile() {
    var p = jget(K_PROF, null);
    return (p && p.name && p.phone) ? p : null;
  }
  function saveProfile(p) {
    jset(K_PROF, p);
    var s = settings(); s.name = p.name; jset(K_SET, s);
  }

  /* ---------- egyptian mobile number ---------- */
  function normPhone(v) {
    var t = String(v || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
      .replace(/[\s\-()]/g, '');
    if (/^\+?20(1[0125]\d{8})$/.test(t)) return '0' + t.replace(/^\+?20/, '');
    if (/^0020(1[0125]\d{8})$/.test(t)) return '0' + t.replace(/^0020/, '');
    if (/^01[0125]\d{8}$/.test(t)) return t;
    if (/^1[0125]\d{8}$/.test(t)) return '0' + t;
    return null;
  }
  function fmtPhone(p) { return p ? p.replace(/^(01\d)(\d{3})(\d{4})$/, '$1 $2 $3') : ''; }

  /* ---------- script loading ---------- */
  var SIZES = {
    'b_core.js?v=6115579e': 14, 'b_skel.js?v=3698be0f': 368, 'b_app.js?v=8b5de2b6': 278, 'b_geo.js?v=937fe8c6': 86, 'app-main.js?v=42e216cf': 210
  };
  var PHASE_A = ['b_core.js?v=6115579e', 'b_skel.js?v=3698be0f', 'b_app.js?v=8b5de2b6', 'b_geo.js?v=937fe8c6', 'app-main.js?v=42e216cf', 'v2_math.js?v=334900de', 'v2.js?v=a6398935'];
  var PHASE_B = ['exam/vendor/katex/katex.min.js', 'exam/vendor/katex/mhchem.min.js', 'media.js?v=f6c5af90', 'player.js?v=d2b2940e', 'youtube.js?v=c540c3ee', 'ytplayer.js?v=db8b13e6', 'yt_lesson_en.js?v=cf985376', 'yt_lesson_ar.js?v=2b689312', 'yt_fill.js?v=e804733f',
    'plan.js', 'shuffle_opts.js', 'exam_inapp.js?v=cd72f20a', 'v2_bank.js?v=5c35616a', 'b_geo.js?v=937fe8c6',
    'bank/physics_ch1.js?v=5a19658f', 'bank/physics_ch2.js?v=8569a6c1', 'bank/physics_ch3.js?v=ccf6d101', 'bank/physics_ch4.js?v=d3caf491',
    'bank/physics_ch5.js?v=e89a1eb5', 'bank/physics_ch6.js?v=b35b259d', 'bank/physics_ch7.js?v=25c01a42', 'bank/physics_ch8.js?v=9752cbb5',
    'game.js?v=dadc8d55'];
  var loaded = {}, inflight = {}, phaseBDone = false, idleQueue = [];

  function loadScript(url) {
    if (loaded[url]) return Promise.resolve();
    if (inflight[url]) return inflight[url];
    inflight[url] = new Promise(function (res, rej) {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.onprogress = function (e) { if (e.lengthComputable) bytes(url, e.loaded, e.total); };
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            var s = document.createElement('script');
            s.textContent = xhr.responseText + '\n//# sourceURL=' + url;
            document.head.appendChild(s);
            loaded[url] = 1; bytes(url, 1, 1);
            res();
          } catch (err) { rej(err); }
        } else { rej(new Error(url + ' → ' + xhr.status)); }
      };
      xhr.onerror = function () { rej(new Error(url)); };
      xhr.send();
    });
    return inflight[url];
  }

  /* ---------- loader ui ---------- */
  var bootEl = document.getElementById('boot');
  var barEl = document.getElementById('blBar');
  var statEl = document.getElementById('blStat');
  var totalKB = 0, doneKB = 0;
  PHASE_A.forEach(function (f) { totalKB += SIZES[f] || 60; });
  function bytes(url, got, of) {
    var w = SIZES[url] || 60;
    var share = Math.min(1, got / (of || w * 1024));
    var target = 0;
    for (var i = 0; i < PHASE_A.length; i++) {
      if (PHASE_A[i] === url) { target = (doneKB + w * share) / totalKB; break; }
    }
    if (target) paint(target);
  }
  function paint(p) {
    if (barEl) barEl.style.width = Math.max(4, Math.min(100, Math.round(p * 100))) + '%';
  }
  function stat(html) { if (statEl) statEl.innerHTML = html; }
  var STEP_TEXT = {
    'b_core.js?v=6115579e': 'بنجهّز الإعدادات والملف الشخصي',
    'b_skel.js?v=3698be0f': 'بنرتّب المواد والأبواب',
    'b_app.js?v=8b5de2b6': 'بنحمّل أدوات المذاكرة',
    'b_geo.js?v=937fe8c6': 'بنضيف الجيولوجيا',
    'app-main.js?v=42e216cf': 'بنجهّز الشاشة الرئيسية'
  };

  function loadPhaseA() {
    var i = 0;
    return new Promise(function (res, rej) {
      (function next() {
        if (i >= PHASE_A.length) return res();
        var f = PHASE_A[i++];
        stat(STEP_TEXT[f] || 'بنحمّل…');
        loadScript(f).then(function () { doneKB += SIZES[f] || 60; next(); })
          .catch(function (e) { rej(e); });
      })();
    });
  }

  /* ---------- theme card (shared) ---------- */
  function themeCardHTML(idp) {
    var s = settings();
    return '' +
      '<div class="setsec">' +
      '<div class="setrow"><span>الألوان</span><div class="swatches" data-role="acc">' +
      ACCENTS.map(function (a) {
        return '<button class="sw" data-a="' + a + '" aria-label="' + ACCENT_NAMES[a] + '" aria-pressed="' + (s.accent === a) + '"></button>';
      }).join('') + '</div></div>' +
      '<div class="setrow"><span>الإضاءة</span><div class="seg" data-role="light">' +
      '<button data-v="warm" aria-pressed="' + (s.light === 'warm') + '">دافئة</button>' +
      '<button data-v="white" aria-pressed="' + (s.light === 'white') + '">بيضاء</button></div></div>' +
      '<div class="setrow"><span>حجم الخط</span><div class="fstep">' +
      '<button data-role="fsm" aria-label="تصغير الخط">A−</button><b data-role="fsv">' + s.fs + '%</b>' +
      '<button data-role="fsp" aria-label="تكبير الخط">A+</button></div></div>' +
      '<div class="preview" data-role="prev">عالم المذاكرة الحقيقية — اقرأ بالحجم اللي يريحك.</div>' +
      '</div>';
  }
  function bindThemeCard(root) {
    if (!root) return;
    root.querySelectorAll('.sw').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = settings(); s.accent = b.dataset.a; saveSettings(s);
        root.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    var lg = root.querySelector('[data-role="light"]');
    if (lg) lg.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = settings(); s.light = b.dataset.v; saveSettings(s);
        lg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    function step(d) {
      var s = settings();
      s.fs = Math.max(85, Math.min(140, (s.fs || 100) + d));
      saveSettings(s);
      root.querySelectorAll('[data-role="fsv"]').forEach(function (e) { e.textContent = s.fs + '%'; });
    }
    var m = root.querySelector('[data-role="fsm"]'), p = root.querySelector('[data-role="fsp"]');
    if (m) m.addEventListener('click', function () { step(-5); });
    if (p) p.addEventListener('click', function () { step(5); });
  }

  /* ---------- audio (generated, no files) ---------- */
  var actx = null;
  function ensureCtx() {
    if (actx) { if (actx.state === 'suspended') actx.resume(); return actx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC(); } catch (e) { actx = null; }
    return actx;
  }
  function noiseBuffer(ctx, secs) {
    var n = Math.floor(ctx.sampleRate * secs), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function doorSound() {
    var ctx = ensureCtx(); if (!ctx) return;
    var t0 = ctx.currentTime + 0.02;

    // 1. latch click
    var cl = ctx.createOscillator(), cg = ctx.createGain();
    cl.type = 'square'; cl.frequency.setValueAtTime(880, t0);
    cl.frequency.exponentialRampToValueAtTime(180, t0 + 0.05);
    cg.gain.setValueAtTime(0.0001, t0);
    cg.gain.exponentialRampToValueAtTime(0.22, t0 + 0.008);
    cg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);
    cl.connect(cg).connect(ctx.destination); cl.start(t0); cl.stop(t0 + 0.09);

    // 2. creak: wobbling saw + band-passed noise
    var dur = 1.75, cr = ctx.createOscillator(), cf = ctx.createBiquadFilter(), cgn = ctx.createGain();
    cr.type = 'sawtooth';
    cr.frequency.setValueAtTime(58, t0 + 0.08);
    cr.frequency.linearRampToValueAtTime(96, t0 + dur * 0.6);
    cr.frequency.linearRampToValueAtTime(72, t0 + dur);
    var lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.type = 'sine'; lfo.frequency.setValueAtTime(7.5, t0); lg.gain.setValueAtTime(11, t0);
    lfo.connect(lg).connect(cr.frequency);
    cf.type = 'bandpass'; cf.frequency.setValueAtTime(760, t0); cf.Q.setValueAtTime(7, t0);
    cgn.gain.setValueAtTime(0.0001, t0 + 0.08);
    cgn.gain.exponentialRampToValueAtTime(0.14, t0 + 0.25);
    cgn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.1);
    cr.connect(cf).connect(cgn).connect(ctx.destination);
    cr.start(t0 + 0.08); cr.stop(t0 + dur + 0.12);
    lfo.start(t0); lfo.stop(t0 + dur + 0.12);

    var nz = ctx.createBufferSource(); nz.buffer = noiseBuffer(ctx, 2.2);
    var nf = ctx.createBiquadFilter(), ng = ctx.createGain();
    nf.type = 'bandpass'; nf.frequency.setValueAtTime(1400, t0); nf.Q.setValueAtTime(1.4, t0);
    ng.gain.setValueAtTime(0.0001, t0 + 0.1);
    ng.gain.linearRampToValueAtTime(0.05, t0 + 0.5);
    ng.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    nz.connect(nf).connect(ng).connect(ctx.destination);
    nz.start(t0 + 0.1); nz.stop(t0 + dur);

    // 3. whoosh of light through the gap
    var w = ctx.createBufferSource(); w.buffer = noiseBuffer(ctx, 1.6);
    var wf = ctx.createBiquadFilter(), wg = ctx.createGain();
    wf.type = 'lowpass';
    wf.frequency.setValueAtTime(320, t0 + 1.1);
    wf.frequency.exponentialRampToValueAtTime(4200, t0 + 2.1);
    wg.gain.setValueAtTime(0.0001, t0 + 1.1);
    wg.gain.linearRampToValueAtTime(0.13, t0 + 1.9);
    wg.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
    w.connect(wf).connect(wg).connect(ctx.destination);
    w.start(t0 + 1.1); w.stop(t0 + 2.6);

    // 4. warm chime under the welcome line
    [523.25, 783.99, 1046.5].forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f, t0 + 2.2 + i * 0.06);
      g.gain.setValueAtTime(0.0001, t0 + 2.2 + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.09 - i * 0.02, t0 + 2.3 + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.9);
      o.connect(g).connect(ctx.destination);
      o.start(t0 + 2.2 + i * 0.06); o.stop(t0 + 3.95);
    });
  }

  /* ---------- screens ---------- */
  function pane(name) { bootEl.setAttribute('data-pane', name); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function showAuth() {
    var s = settings();
    var auth = bootEl.querySelector('.pane-auth');
    auth.innerHTML =
      '<div class="bcard">' +
      '<h1 class="btitle">أهلاً بيك في <span style="color:var(--cy)">ASCEND</span></h1>' +
      '<p class="bsub">اكتب اسمك ورقم تليفونك، وهندخل مع بعض عالم المذاكرة الحقيقية.</p>' +
      '<form id="authForm" novalidate>' +
      '<label class="field"><span>الاسم</span><input id="auName" type="text" autocomplete="name" maxlength="30" placeholder="مثلاً: محمد" value="' + esc(s.name || '') + '"></label>' +
      '<label class="field"><span>رقم التليفون</span><input id="auPhone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="20" placeholder="01xxxxxxxxx" dir="ltr" style="text-align:left"></label>' +
      '<p class="berr" id="auErr" role="alert"></p>' +
      '<button class="btn-go" type="submit">يلا نبدأ</button>' +
      '</form>' +
      '<p class="bnote">بياناتك بتتحفظ على جهازك بس. مفيش كود بيتبعت، ومفيش أي حاجة بتترفع لأي سيرفر.</p>' +
      themeCardHTML() +
      '</div>';
    bindThemeCard(auth);
    var form = auth.querySelector('#authForm');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (auth.querySelector('#auName').value || '').trim().replace(/\s+/g, ' ');
      var ph = normPhone(auth.querySelector('#auPhone').value);
      var err = auth.querySelector('#auErr');
      if (name.length < 2) { err.textContent = 'اكتب اسمك الأول (حرفين على الأقل).'; auth.querySelector('#auName').focus(); return; }
      if (!ph) { err.textContent = 'رقم التليفون مش مظبوط. اكتبه مصري زي 01012345678.'; auth.querySelector('#auPhone').setAttribute('aria-invalid', 'true'); auth.querySelector('#auPhone').focus(); return; }
      err.textContent = '';
      ensureCtx();
      saveProfile({ name: name, phone: ph, created: Date.now() });
      showWelcome(name, ph);
    });
    pane('auth');
    var n = auth.querySelector('#auName');
    if (!n.value) setTimeout(function () { try { n.focus({ preventScroll: true }); } catch (e) {} }, 220);
  }

  function showWelcome(name, phone) {
    var w = bootEl.querySelector('.pane-welcome');
    w.innerHTML =
      '<div class="bw-ava">' + esc(name.trim().charAt(0)) + '</div>' +
      '<h2 class="bw-hi">أهلاً بيك ' + esc(name) + '</h2>' +
      '<p class="bw-num" dir="ltr">' + esc(fmtPhone(phone)) + '</p>';
    pane('welcome');
    setTimeout(function () { showScene(true); }, 1500);
  }

  var sceneTimer = null, sceneOpen = false;
  function showScene(auto) {
    var sc = bootEl.querySelector('.pane-scene');
    var dust = '';
    for (var i = 0; i < 14; i++) {
      dust += '<i style="left:' + (6 + Math.random() * 88).toFixed(1) + '%;top:' + (30 + Math.random() * 60).toFixed(1) +
        '%;animation-duration:' + (2.6 + Math.random() * 2.6).toFixed(1) + 's;animation-delay:' + (Math.random() * 2).toFixed(1) + 's"></i>';
    }
    sc.innerHTML =
      '<div class="scene" id="scWrap">' +
      '<button class="sc-skip" id="scSkip" type="button">تخطي</button>' +
      '<div class="frame"><div class="glow"></div><div class="panel"><span class="knob"></span></div><div class="seam"></div>' +
      '<div class="dust">' + dust + '</div></div>' +
      '' +
      '<div class="sc-hint" id="scHint">المس الباب للدخول</div>' +
      '</div>';
    pane('scene');
    sceneOpen = false;
    var wrap = sc.querySelector('#scWrap');
    var done = false;
    function open() {
      if (done || sceneOpen) return;
      sceneOpen = true;
      ensureCtx(); doorSound();
      wrap.classList.add('open');
      try {
        var sl = document.createElement('div');
        sl.id = 'ascSceneLine';
        sl.innerHTML = '<h2>أهلاً بيك في <b>ASCEND</b></h2><p>عالم المذاكرة الحقيقية</p>';
        document.body.appendChild(sl);
      } catch (e) {}
      sceneTimer = setTimeout(finish, 4200);
    }
    function finish() {
      if (done) return;
      done = true;
      clearTimeout(sceneTimer);
      try { var sl = document.getElementById('ascSceneLine'); if (sl) sl.parentNode.removeChild(sl); } catch (e) {}
      try { sessionStorage.setItem(K_SCENE, '1'); } catch (e) {}
      reveal();
    }
    wrap.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'scSkip') { finish(); return; }
      open();
    });
    if (auto) { ensureCtx(); setTimeout(open, 320); }
    else { var h = sc.querySelector('#scHint'); if (h) h.textContent = 'المس الباب للدخول'; }
  }

  /* ---------- reveal + background work ---------- */
  function reveal() {
    BODY.classList.remove('boot-locked');
    if (bootEl) {
      bootEl.classList.add('off');
      setTimeout(function () { if (bootEl && bootEl.parentNode) bootEl.parentNode.removeChild(bootEl); }, 480);
    }
    if (window.ASCEND && ASCEND.__afterReveal) ASCEND.__afterReveal();
    setTimeout(function () { try { if (typeof window.R === 'function') window.R(false); } catch (e) {} }, 80);
    loadPhaseB();
  }

  var phaseBStarted = false;
  function loadPhaseB() {
    if (phaseBStarted) return;
    phaseBStarted = true;
    var i = 0;
    function next() {
      if (i >= PHASE_B.length) {
        phaseBDone = true;
        idleQueue.splice(0).forEach(function (fn) { try { fn(); } catch (e) {} });
        return;
      }
      var f = PHASE_B[i++];
      loadScript(f).catch(function () {}).then(function () {
        setTimeout(next, 60);
      });
    }
    // start once the browser is idle after the first real frame
    if ('requestIdleCallback' in window) requestIdleCallback(function () { next(); }, { timeout: 1500 });
    else setTimeout(next, 900);
  }

  /* phase B must not depend on the door scene having run */
  setTimeout(function () { try { loadPhaseB(); } catch (e) {} }, 2500);

  /* ---------- public api ---------- */
  var ASCEND = window.ASCEND = {
    settings: settings,
    saveSettings: saveSettings,
    apply: apply,
    profile: profile,
    normPhone: normPhone,
    fmtPhone: fmtPhone,
    ensure: function (list) { return Promise.all(list.map(loadScript)); },
    ready: function (fn) { if (phaseBDone) { try { fn(); } catch (e) {} } else idleQueue.push(fn); },
    isLoaded: function (f) { return !!loaded[f]; },
    signOut: function () {
      try { localStorage.removeItem(K_PROF); } catch (e) {}
      var s = settings(); delete s.name; jset(K_SET, s);
      location.reload();
    },
    goAuth: function () { showAuth(); }
  };

  /* ---------- boot ---------- */
  BODY.classList.add('boot-locked');
  apply(settings());
  paint(0.04);

  loadPhaseA().then(function () {
    paint(1);
    stat('جاهز ✦');
    // wait for the stylesheet before showing anything that depends on it
    var cssWait = new Promise(function (res) {
      if (window.__cssReady) return res();
      var l = document.querySelector('link[href^="app-core.css"]');
      if (!l) return res();
      l.addEventListener('load', res); l.addEventListener('error', res);
      setTimeout(res, 2500);
    });
    return cssWait;
  }).then(function () {
    var prof = profile();
    if (!prof) { showAuth(); return; }
    var seen = false;
    try { seen = sessionStorage.getItem(K_SCENE) === '1'; } catch (e) {}
    if (seen) { reveal(); } else { showScene(false); }
  }).catch(function (err) {
    stat('مش قادر أحمّل التطبيق.<br><b>' + esc(String(err.message || err)) + '</b>');
    var b = document.createElement('button');
    b.className = 'btn-go'; b.textContent = 'جرّب تاني'; b.style.marginTop = '18px';
    b.addEventListener('click', function () { location.reload(); });
    if (statEl && statEl.parentNode) statEl.parentNode.appendChild(b);
  });

  /* ---------- account sheet ---------- */
  function updateAvatar() {
    var top = document.getElementById('top');
    if (!top) return;
    var p = profile();
    var b = top.querySelector('.asc-av');
    if (!b) {
      b = document.createElement('button');
      b.className = 'ibtn asc-av'; b.type = 'button'; b.title = 'حسابي';
      b.setAttribute('aria-label', 'حسابي');
      b.style.cssText = 'width:44px;height:44px;border-radius:50%;font-weight:800;color:#04121f;background:linear-gradient(135deg,var(--cy),var(--cy2));border:0;flex:none';
      b.addEventListener('click', function () { ASCEND.account(); });
      top.appendChild(b);
    }
    b.textContent = p ? p.name.trim().charAt(0) : '؟';
  }

  function accountSheet() {
    var p = profile() || { name: '', phone: '' };
    var el = document.getElementById('ascAcct');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ascAcct';
      el.className = 'asc-sheet';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'حسابي');
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<div class="asc-sheet-top"><b>حسابي</b>' +
      '<button class="asc-x" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="asc-sheet-body">' +
      '<div class="card">' +
      '<div class="row" style="gap:14px;align-items:center">' +
      '<div class="bw-ava" style="width:60px;height:60px;font-size:23px;margin:0">' + esc((p.name || '?').charAt(0)) + '</div>' +
      '<div style="flex:1;min-width:0"><h3 style="margin:0">' + esc(p.name || '—') + '</h3>' +
      '<div class="mut" dir="ltr" style="text-align:start">' + esc(fmtPhone(p.phone)) + '</div></div>' +
      '</div>' +
      '<form id="accForm" style="margin-top:16px" novalidate>' +
      '<label class="field"><span>الاسم</span><input id="acName" type="text" maxlength="30" value="' + esc(p.name) + '"></label>' +
      '<label class="field"><span>رقم التليفون</span><input id="acPhone" type="tel" inputmode="numeric" dir="ltr" style="text-align:left" maxlength="20" value="' + esc(p.phone) + '"></label>' +
      '<p class="berr" id="acErr" role="alert"></p>' +
      '<div class="row"><button class="btn pri" type="submit">حفظ التعديل</button>' +
      '<button class="btn" type="button" id="acOut">خروج</button></div>' +
      '</form>' +
      '<p class="bnote" style="text-align:start">الاسم والرقم محفوظين على الجهاز بس. مفيش سيرفر ومفيش أي بيانات بتطلع من الموبايل.</p>' +
      '</div>' +
      '<div class="card"><h3 style="margin-top:0">المظهر</h3>' + themeCardHTML() + '</div>' +
      '</div>';
    bindThemeCard(el);
    el.querySelector('.asc-x').addEventListener('click', closeSheet);
    var form = el.querySelector('#accForm');
    form.addEventListener('submit', function (ev2) {
      ev2.preventDefault();
      var name = (el.querySelector('#acName').value || '').trim().replace(/\s+/g, ' ');
      var ph = normPhone(el.querySelector('#acPhone').value);
      var err = el.querySelector('#acErr');
      if (name.length < 2) { err.textContent = 'اكتب اسمك (حرفين على الأقل).'; return; }
      if (!ph) { err.textContent = 'رقم التليفون مش مظبوط. اكتبه مصري زي 01012345678.'; return; }
      saveProfile({ name: name, phone: ph, created: (profile() || {}).created || Date.now() });
      if (window.NB && NB.toast) NB.toast('تم حفظ بياناتك');
      updateAvatar();
      accountSheet();
    });
    el.querySelector('#acOut').addEventListener('click', function () {
      var go = function () { ASCEND.signOut(); };
      if (window.NB && NB.dialog) {
        NB.dialog({ title: 'خروج من الحساب؟', body: 'التقدم والدروس المحفوظة هتفضل على الجهاز. بس الاسم والرقم هيتشالوا.', okText: 'خروج', ok: go });
      } else if (confirm('خروج من الحساب؟')) { go(); }
    });
    el.classList.add('on');
    document.body.classList.add('asc-sheet-open');
  }
  function closeSheet() {
    var el = document.getElementById('ascAcct');
    if (el) el.classList.remove('on');
    document.body.classList.remove('asc-sheet-open');
  }
  ASCEND.account = function () { accountSheet(); };
  ASCEND.closeAccount = closeSheet;

  function regTool() {
    if (window.TOOLS && !TOOLS.account) TOOLS.account = function () { accountSheet(); };
    // the app's own settings screen also offers the new colours / light / font controls
    if (!window.__ascSetWrapped && typeof window.settings === 'function') {
      window.__ascSetWrapped = 1;
      var origSet = window.settings;
      window.settings = function () {
        var r = origSet.apply(this, arguments);
        try {
          var m = document.getElementById('main');
          if (m && !m.querySelector('.asc-theme-card')) {
            var c = document.createElement('div');
            c.className = 'card asc-theme-card';
            c.innerHTML = '<h3 style="margin-top:0">الألوان والإضاءة</h3>' + themeCardHTML();
            m.appendChild(c);
            bindThemeCard(c);
          }
        } catch (e) {}
        return r;
      };
    }
    updateAvatar();
    var drawer = document.getElementById('nbx-drawer');
    if (drawer && !drawer.querySelector('[data-nbx="account"]')) {
      var navs = drawer.querySelectorAll('.nbx-nav');
      var last = navs[navs.length - 1];
      if (last) {
        var btn = document.createElement('button');
        btn.setAttribute('data-nbx', 'account');
        btn.innerHTML = '<span class="nbx-nav-ico">◉</span>حسابي';
        btn.addEventListener('click', function () { if (window.nbxCloseMenu) nbxCloseMenu(); accountSheet(); });
        last.appendChild(btn);
      }
    }
  }

  function markZeroWeek() {
    try {
      var ws = document.querySelectorAll('#main .wbars');
      for (var i = 0; i < ws.length; i++) {
        var w = ws[i], bs = w.querySelectorAll('b'), zero = bs.length > 0;
        for (var j = 0; j < bs.length; j++) { var v = (bs[j].textContent || '').trim(); if (v !== '0' && v !== '') { zero = false; break; } }
        w.classList.toggle('asczero', zero);
        var card = w.parentNode, lbl = card && card.querySelector('.asczerolbl');
        if (zero) {
          if (!lbl && card) {
            lbl = document.createElement('div');
            lbl.className = 'asczerolbl';
            lbl.textContent = 'لسه مفيش نشاط مسجّل هذا الأسبوع';
            card.insertBefore(lbl, w);
          }
        } else if (lbl) { lbl.remove(); }
      }
    } catch (e) {}
  }
  ASCEND.__afterReveal = function () {
    regTool();
    markZeroWeek();
    // keep the header shortcut in sync after every render
    if (typeof window.R === 'function' && !window.__ascRwrapped) {
      window.__ascRwrapped = 1;
      var origR = window.R;
      window.R = function () { var out = origR.apply(this, arguments); try { regTool(); markZeroWeek(); } catch (e) {} return out; };
    }
  };
})();
