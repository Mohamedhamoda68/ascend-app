/* ASCEND · مشهد الافتتاح — Canvas خالص على ٤ خامات مصوّرة (parallax + ضوء + جزيئات).
   ١٠ ثواني: الزقاق ← الباب ← الدوامة ← لوجو ASCEND.
   استبدال أي خامة = حطّ الملف بنفس الاسم في intro/ (نفس المقاس مش شرط).
   أي دوسة/لمسة/سكرول تعدّيه. الجهاز البطيء بيتخطاه لوحده. لا يعطّل تحميل التطبيق. */
(function () {
  'use strict';
  if (window.__ASCEND_INTRO) return;
  window.__ASCEND_INTRO = 1;

  var DUR = 10000;
  var XFADE = 520;          // مدة التلاشي بين مشهدين
  /* ٦ مشاهد — كل مشهد صورة واحدة. تبديل أي مشهد = استبدال الملف بنفس الاسم.
     لو صورة مش موجودة، المشهد بيتشال من التتابع من غير أي خطأ. */
  var SRC = [
    { src: 'intro/scene1_anxiety.jpg', label: 'قلق' },
    { src: 'intro/scene2_door.jpg', label: 'الباب' },
    { src: 'intro/scene3_vortex.jpg', label: 'الدوامة' },
    { src: 'intro/scene4_app.jpg', label: 'شاشة التطبيق' },
    { src: 'intro/scene5_desk.jpg', label: 'المكتب' },
    { src: 'intro/scene6_logo.jpg', label: 'اللوجو' }
  ];

  var reduce = false;
  try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) {}

  function loadOne(o) {
    return new Promise(function (res) {
      var im = new Image();
      im.onload = function () { res({ im: im, label: o.label }) };
      im.onerror = function () { res(null) };
      im.decoding = 'async';
      im.src = o.src;
    });
  }

  function start() {
    if (reduce) { window.__INTRO_DONE = 1; return }
    var cv;
    try {
      cv = document.createElement('canvas');
      cv.id = 'ascIntro';
      cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;background:#05080f;' +
        'display:block;touch-action:none;transition:opacity .4s ease';
      document.body.appendChild(cv);
    } catch (e) { return }
    var ctx = cv.getContext('2d');
    if (!ctx) { try { cv.remove() } catch (e) {} return }

    var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = cv.clientWidth || window.innerWidth;
      H = cv.clientHeight || window.innerHeight;
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    size();
    window.addEventListener('resize', size);

    var t0 = performance.now(), raf = 0, done = false, frames = 0, acc = 0, last = 0;
    var small = Math.min(W, H);
    var shots = [], ready = false;

    // جزيئات غبار/ضوء
    var parts = [];
    for (var i = 0; i < 44; i++) {
      parts.push({ x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 2.2, v: 0.06 + Math.random() * 0.5, ph: Math.random() * 6.28 });
    }

    Promise.all(SRC.map(loadOne)).then(function (res) {
      shots = res.filter(Boolean);
      ready = true;
      if (!shots.length) { finish(); return }
      if (!raf) raf = requestAnimationFrame(frame);
    });

    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x }
    function ease(x) { x = clamp01(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2 }
    function easeOut(x) { return 1 - Math.pow(1 - clamp01(x), 2) }

    // رسم صورة بتغطية كاملة مع زووم وتحريك (parallax)
    function drawShot(shot, k, alpha, dir) {
      var im = shot.im;
      var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
      var zoom = 1.06 + 0.20 * ease(k);                 // تقريب مستمر
      var panX = (0.5 - 0.5 * easeOut(k)) * dir * 0.10; // انزلاق أفقي بسيط
      var panY = -0.02 - 0.05 * ease(k);                // لفوق شوية
      var scale = Math.max(W / iw, H / ih) * zoom;
      var dw = iw * scale, dh = ih * scale;
      var x = (W - dw) / 2 + panX * dw;
      var y = (H - dh) / 2 + panY * dh;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(im, x, y, dw, dh);
      ctx.restore();
      return { x: x, y: y, dw: dw, dh: dh };
    }

    function lightLayer(t, k, alpha, warm) {
      // ضوء متحرك + هالة مركزية بتكبر مع الوقت
      var cx = W * 0.5 + Math.sin(t / 1800) * W * 0.03;
      var cy = H * 0.5 + Math.cos(t / 2100) * H * 0.02;
      var R = small * (0.45 + 0.5 * ease(k));
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      var a = (0.18 + 0.30 * k) * alpha;
      g.addColorStop(0, warm ? 'rgba(255,232,180,' + a + ')' : 'rgba(190,220,255,' + (a * 0.8) + ')');
      g.addColorStop(0.45, warm ? 'rgba(255,208,130,' + (a * 0.45) + ')' : 'rgba(140,190,255,' + (a * 0.35) + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    function particles(t, alpha) {
      if (alpha <= 0.02) return;
      ctx.save();
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var y = ((p.y - t * 0.00004 * p.v) % 1 + 1) % 1;
        var x = (p.x + Math.sin(t / 1600 + p.ph) * 0.015 + 1) % 1;
        ctx.globalAlpha = alpha * (0.18 + 0.5 * Math.abs(Math.sin(t / 800 + p.ph)));
        ctx.fillStyle = i % 3 ? 'rgba(255,232,180,.9)' : 'rgba(190,220,255,.9)';
        ctx.beginPath(); ctx.arc(x * W, y * H, p.r, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }

    function vignette(strength) {
      var g = ctx.createRadialGradient(W / 2, H / 2, small * 0.25, W / 2, H / 2, Math.max(W, H) * 0.78);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,' + strength + ')');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    function grain(n) {
      ctx.save();
      ctx.globalAlpha = 0.05;
      ctx.fillStyle = '#ffffff';
      for (var i = 0; i < n; i++) {
        ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
      }
      ctx.restore();
    }

    function logoPop(p) {
      var a = ease(p);
      if (a <= 0) return;
      var cx = W / 2, cy = H * 0.5;
      var pulse = 0.85 + 0.15 * Math.sin(performance.now() / 300);
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, small * 0.6);
      g.addColorStop(0, 'rgba(255,236,190,' + (0.30 * a * pulse) + ')');
      g.addColorStop(1, 'rgba(255,220,150,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var size = Math.min(W * 0.14, 54);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 ' + size + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      var grad = ctx.createLinearGradient(cx - size * 2, cy, cx + size * 2, cy);
      grad.addColorStop(0, '#f8e6b8'); grad.addColorStop(0.5, '#ffffff'); grad.addColorStop(1, '#eccb8b');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(255,228,160,.9)'; ctx.shadowBlur = 24 * pulse;
      ctx.translate(cx, cy); ctx.scale(0.92 + 0.08 * a, 0.92 + 0.08 * a);
      ctx.fillText('ASCEND', 0, 0);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = a * 0.9;
      ctx.textAlign = 'center';
      ctx.font = '400 ' + Math.max(12, size * 0.28) + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      ctx.fillStyle = '#dbe9ff';
      ctx.fillText('رحلتك تبدأ من هنا', cx, cy + size * 0.95);
      ctx.restore();
    }

    function frame(now) {
      if (done) return;
      var t = now - t0;

      frames++;
      if (last) acc += (now - last);
      last = now;
      if (t > 1600 && t < 1800 && frames > 8 && (acc / frames) > 60) { finish(); return }

      if (!ready) { ctx.fillStyle = '#05080f'; ctx.fillRect(0, 0, W, H); raf = requestAnimationFrame(frame); return }

      var n = shots.length;
      var span = DUR / n;
      var idx = Math.min(n - 1, Math.floor(t / span));
      var local = t - idx * span;

      ctx.fillStyle = '#05080f'; ctx.fillRect(0, 0, W, H);

      // المشهد الحالي
      var cur = shots[idx];
      var k = clamp01(local / span);
      var warm = idx >= Math.max(1, n - 2);
      drawShot(cur, k, 1, idx % 2 ? -1 : 1);
      lightLayer(t, k, 1, warm);
      particles(t, 0.75);
      vignette(0.55);
      grain(60);

      // المشهد اللي بعده بيدخل بتلاشي قبل نهاية الحالي
      if (idx < n - 1 && local > span - XFADE) {
        var f = ease((local - (span - XFADE)) / XFADE);
        ctx.save();
        ctx.globalAlpha = 1;
        drawShot(shots[idx + 1], 0.04 * f, f, (idx + 1) % 2 ? -1 : 1);
        ctx.restore();
        lightLayer(t, 1, f * 0.9, true);
        particles(t, 0.9 * f);
        vignette(0.55 * (1 - f * 0.3));
      }

      // وميض انفجار الضوء عند الانتقال للّوجو
      if (idx === n - 1 && local < 700) {
        var fl = Math.sin(clamp01(local / 700) * Math.PI);
        var g2 = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, small * 0.7);
        g2.addColorStop(0, 'rgba(255,248,225,' + (0.75 * fl) + ')');
        g2.addColorStop(1, 'rgba(255,220,150,0)');
        ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      }

      // اللوجو بيظهر فوق آخر مشهد
      if (idx === n - 1) logoPop(clamp01((local - 500) / 1400));

      // تلاشي الخروج في آخر ٤٠٠ مللي
      if (t > DUR - 400) {
        ctx.fillStyle = 'rgba(5,8,15,' + (0.85 * clamp01((t - (DUR - 400)) / 400)) + ')';
        ctx.fillRect(0, 0, W, H);
      }

      if (t >= DUR) { finish(); return }
      raf = requestAnimationFrame(frame);
    }

    function finish() {
      if (done) return;
      done = true;
      try { cancelAnimationFrame(raf) } catch (e) {}
      try {
        cv.style.opacity = '0';
        setTimeout(function () { try { cv.remove() } catch (e) {} }, 420);
      } catch (e) { try { cv.remove() } catch (e2) {} }
      window.__INTRO_DONE = 1;
      window.removeEventListener('resize', size);
      ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
        window.removeEventListener(ev, onTap, true);
      });
    }

    function onTap(e) {
      try { e.preventDefault(); e.stopPropagation() } catch (err) {}
      finish();
    }

    ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
      window.addEventListener(ev, onTap, { capture: true, passive: false });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && (performance.now() - t0) > 2500) finish();
    });
    setTimeout(finish, DUR + 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 20) });
  } else {
    setTimeout(start, 20);
  }
})();
