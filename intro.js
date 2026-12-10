/* ASCEND · مشهد الافتتاح — Canvas خالص، بدون أي ملف فيديو.
   ~٧ ثواني: الباب والنور ← الدخول والكاميرا ← الأوراق بتلف ← التجمع ← لوجو ASCEND.
   أي دوسة أو لمسة تعدّيه. لو الجهاز بطيء بيتخطى لوحده. لا يعطّل تحميل التطبيق. */
(function () {
  'use strict';
  if (window.__ASCEND_INTRO) return;
  window.__ASCEND_INTRO = 1;

  var DUR = 7200;
  var reduce = false;
  try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) {}

  function makeCanvas() {
    var c = document.createElement('canvas');
    c.id = 'ascIntro';
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;background:#070d18;' +
      'display:block;touch-action:none;transition:opacity .35s ease';
    return c;
  }

  function start() {
    if (reduce) return;
    var cv;
    try { cv = makeCanvas(); document.body.appendChild(cv) } catch (e) { return }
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

    var t0 = performance.now(), raf = 0, done = false, slow = 0, frames = 0;
    var tapT = null;

    // عناصر متبعثرة: كتب، ورق امتحانات، شيتات
    var items = [];
    var N = window.innerWidth < 420 ? 26 : 38;
    for (var i = 0; i < N; i++) {
      items.push({
        a: Math.random() * Math.PI * 2,
        r: 0.28 + Math.random() * 0.62,
        sp: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.7),
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 1.6,
        w: 20 + Math.random() * 30,
        h: 26 + Math.random() * 32,
        kind: Math.random() < 0.45 ? 'book' : (Math.random() < 0.5 ? 'exam' : 'sheet'),
        d: 0.55 + Math.random() * 0.9,           // عمق: تأثير المنظور
        delay: Math.random() * 900
      });
    }

    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2) }
    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x }

    function bg(t) {
      var g = ctx.createRadialGradient(W * 0.5, H * 0.52, 0, W * 0.5, H * 0.52, Math.max(W, H) * 0.75);
      g.addColorStop(0, 'rgba(20,40,72,1)');
      g.addColorStop(0.55, 'rgba(11,22,40,1)');
      g.addColorStop(1, 'rgba(5,9,17,1)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // نجوم خفيفة
      ctx.globalAlpha = 0.5;
      for (var i = 0; i < 26; i++) {
        var x = (i * 137.5 % W), y = (i * 89.3 % H);
        var tw = 0.35 + 0.35 * Math.sin(t / 700 + i);
        ctx.fillStyle = 'rgba(226,193,120,' + (0.10 * tw) + ')';
        ctx.fillRect(x, y, 1.6, 1.6);
      }
      ctx.globalAlpha = 1;
    }

    // مرحلة ١: الباب والنور
    function door(p) {
      var cx = W / 2, cy = H / 2;
      var dw = Math.min(W * 0.46, 320), dh = Math.min(H * 0.62, 460);
      var open = ease(clamp01(p / 0.75));
      var gap = dw * 0.06 + dw * 0.5 * open;         // فتحة النور
      // هالة النور
      var lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(dw, dh) * (0.55 + open * 0.7));
      lg.addColorStop(0, 'rgba(255,236,186,' + (0.85 * open) + ')');
      lg.addColorStop(0.35, 'rgba(240,205,135,' + (0.42 * open) + ')');
      lg.addColorStop(1, 'rgba(226,193,120,0)');
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      // فتحة الباب
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - gap / 2, cy - dh / 2, gap, dh); ctx.clip();
      var ig = ctx.createLinearGradient(cx, cy - dh / 2, cx, cy + dh / 2);
      ig.addColorStop(0, 'rgba(255,252,238,' + (1 * open) + ')');
      ig.addColorStop(1, 'rgba(255,222,150,' + (0.9 * open) + ')');
      ctx.fillStyle = ig; ctx.fillRect(cx - gap / 2, cy - dh / 2, gap, dh);
      ctx.restore();
      // دفتا الباب
      var lw = (dw / 2) - gap / 2;
      [0, 1].forEach(function (side) {
        var x = side ? cx + gap / 2 : cx - gap / 2 - lw;
        var gg = ctx.createLinearGradient(x, 0, x + lw, 0);
        gg.addColorStop(0, side ? '#141d2e' : '#1b2740');
        gg.addColorStop(1, side ? '#0d1421' : '#101a2b');
        ctx.fillStyle = gg;
        ctx.fillRect(x, cy - dh / 2, lw, dh);
        // إطار ذهبي
        ctx.strokeStyle = 'rgba(226,193,120,' + (0.25 + 0.45 * open) + ')';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, cy - dh / 2 + 1, lw - 2, dh - 2);
        // مقبض
        ctx.beginPath();
        ctx.arc(side ? x + 10 : x + lw - 10, cy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(226,193,120,' + (0.5 + 0.4 * open) + ')'; ctx.fill();
      });
      // ضوء قادم من الفتحة على الأرض
      var fg = ctx.createLinearGradient(0, cy + dh / 2, 0, H);
      fg.addColorStop(0, 'rgba(255,214,130,' + (0.16 * open) + ')');
      fg.addColorStop(1, 'rgba(255,214,130,0)');
      ctx.fillStyle = fg; ctx.fillRect(cx - dw, cy + dh / 2, dw * 2, H - (cy + dh / 2));
    }

    function drawItem(it, alpha, scale, t) {
      var ang = it.a + t * 0.00018 * it.sp;
      var rad = it.r * Math.min(W, H) * 0.55;
      var x = W / 2 + Math.cos(ang) * rad;
      var y = H * 0.5 + Math.sin(ang) * rad * 0.72;
      var s = scale * (0.85 + it.d * 0.8);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(it.rot + t * 0.00035 * it.vr);
      ctx.scale(s, s);
      var w = it.w, h = it.h;
      if (it.kind === 'book') {
        ctx.fillStyle = 'rgba(226,193,120,.34)';
        ctx.strokeStyle = 'rgba(240,210,140,.85)';
      } else if (it.kind === 'exam') {
        ctx.fillStyle = 'rgba(226,236,255,.30)';
        ctx.strokeStyle = 'rgba(210,228,255,.80)';
      } else {
        ctx.fillStyle = 'rgba(130,185,255,.26)';
        ctx.strokeStyle = 'rgba(160,205,255,.75)';
      }
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 3); else ctx.rect(-w / 2, -h / 2, w, h);
      ctx.fill(); ctx.stroke();
      // سطور
      ctx.strokeStyle = 'rgba(235,244,255,.42)';
      var lines = it.kind === 'book' ? 0 : 3;
      for (var k = 0; k < lines; k++) {
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 3, -h / 2 + 5 + k * (h / 5));
        ctx.lineTo(w / 2 - 3, -h / 2 + 5 + k * (h / 5));
        ctx.stroke();
      }
      if (it.kind === 'book') {
        ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(0, h / 2);
        ctx.strokeStyle = 'rgba(226,193,120,.35)'; ctx.stroke();
      }
      ctx.restore();
    }

    function logo(p) {
      var a = ease(clamp01(p));
      if (a <= 0) return;
      var cx = W / 2, cy = H / 2;
      // هالة ذهبية
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.42);
      g.addColorStop(0, 'rgba(226,193,120,' + (0.30 * a) + ')');
      g.addColorStop(1, 'rgba(226,193,120,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // شكل سداسي خفيف ورا اللوجو
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2);
      ctx.beginPath();
      var R = Math.min(W, H) * (0.16 + 0.02 * a);
      for (var i = 0; i < 6; i++) {
        var ang = i * Math.PI / 3;
        var x = Math.cos(ang) * R, y = Math.sin(ang) * R;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(226,193,120,' + (0.55 * a) + ')';
      ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      // النص
      var size = Math.min(W * 0.135, 52);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '700 ' + size + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      var grad = ctx.createLinearGradient(cx - 90, cy, cx + 90, cy);
      grad.addColorStop(0, '#f3dca4'); grad.addColorStop(0.5, '#ffffff'); grad.addColorStop(1, '#e2c178');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(226,193,120,.55)'; ctx.shadowBlur = 22;
      var scale = 0.94 + 0.06 * a;
      ctx.translate(cx, cy); ctx.scale(scale, scale);
      ctx.fillText('ASCEND', 0, 0);
      ctx.restore();
      // سطر صغير
      ctx.save();
      ctx.globalAlpha = a * 0.75;
      ctx.textAlign = 'center';
      ctx.font = '400 ' + Math.max(11, size * 0.30) + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      ctx.fillStyle = '#cfe0ff';
      ctx.fillText('رحلتك تبدأ من هنا', cx, cy + size * 0.95);
      ctx.restore();
    }

    function frame(now) {
      if (done) return;
      var t = now - t0;
      if (tapT !== null) t = Math.max(t, DUR * 0.86);
      // كشف الأجهزة البطيئة: متوسط فريم أكبر من 40ms خلال أول ثانية → تخطي
      frames++;
      if (t < 1000) { slow += (now - (frame._last || now)); }
      frame._last = now;
      if (t > 1000 && t < 1100 && frames > 6 && (slow / frames) > 40) { finish(); return }

      bg(t);
      var ph1 = clamp01(t / 1200);            // 0-1.2s باب ونور
      var ph2 = clamp01((t - 1100) / 1500);   // 1.1-2.6s دخول الكاميرا
      var ph3 = clamp01((t - 2300) / 1500);   // 2.3-3.8s الأوراق بتلف
      var ph4 = clamp01((t - 4300) / 1400);   // 4.3-5.7s التجمع
      var ph5 = clamp01((t - 5300) / 1100);   // 5.3-6.4s اللوجو (وثبات لـ7.2)

      // الباب: يظهر ثم يزحف للخارج مع دخول الكاميرا
      if (ph1 > 0) {
        var doorAlpha = 1 - ease(ph2);
        ctx.save();
        ctx.globalAlpha = Math.max(0, doorAlpha);
        var zoom = 1 + ease(ph2) * 1.35;
        ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
        door(ph1);
        ctx.restore();
      }

      // الأوراق
      if (ph3 > 0) {
        var alphaIn = ease(ph3);
        var conv = ease(ph4);
        items.forEach(function (it) {
          if (t < 2300 + it.delay) return;
          var a = alphaIn;
          var sc = 1;
          if (conv > 0) {
            // تنجذب ناحية المركز وتصغر
            var k = conv;
            var ang = it.a + t * 0.00018 * it.sp;
            var rad = it.r * Math.min(W, H) * 0.55 * (1 - k);
            var x = W / 2 + Math.cos(ang) * rad;
            var y = H * 0.5 + Math.sin(ang) * rad * 0.72;
            var s = (1 - k * 0.92);
            ctx.save(); ctx.globalAlpha = a * (1 - k * 0.55);
            ctx.translate(x, y); ctx.rotate(it.rot + t * 0.00035 * it.vr); ctx.scale(s, s);
            var w = it.w, h = it.h;
            ctx.fillStyle = it.kind === 'book' ? 'rgba(226,193,120,.34)' : 'rgba(226,236,255,.30)';
            ctx.strokeStyle = it.kind === 'book' ? 'rgba(240,210,140,.85)' : 'rgba(210,228,255,.8)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 3); else ctx.rect(-w / 2, -h / 2, w, h);
            ctx.fill(); ctx.stroke();
            ctx.restore();
          } else {
            drawItem(it, a, sc, t);
          }
        });
        // وميض لحظة التجمع
        if (ph4 > 0.55 && ph5 < 0.4) {
          var fl = Math.sin(clamp01((ph4 - 0.55) / 0.45) * Math.PI);
          var g2 = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.min(W, H) * 0.3);
          g2.addColorStop(0, 'rgba(255,246,220,' + (0.55 * fl) + ')');
          g2.addColorStop(1, 'rgba(226,193,120,0)');
          ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
        }
      }

      if (ph5 > 0) logo(ph5);

      if (t >= DUR) { finish(); return }
      raf = requestAnimationFrame(frame);
    }

    function finish() {
      if (done) return;
      done = true;
      try { cancelAnimationFrame(raf) } catch (e) {}
      try {
        cv.style.opacity = '0';
        setTimeout(function () { try { cv.remove() } catch (e) {} }, 360);
      } catch (e) { try { cv.remove() } catch (e2) {} }
      window.__INTRO_DONE = 1;
      window.removeEventListener('resize', size);
      ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
        window.removeEventListener(ev, onTap, true);
      });
    }

    function onTap(e) {
      try { e.preventDefault(); e.stopPropagation() } catch (err) {}
      tapT = performance.now();
      finish();
    }

    ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) {
      window.addEventListener(ev, onTap, { capture: true, passive: false });
    });

    // لو الصفحة اتخفت (المستخدم راح لتطبيق تاني) نكمّل من غير انتظار
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && (performance.now() - t0) > 2500) finish();
    });

    raf = requestAnimationFrame(frame);
    // شبكة أمان: لو أي حاجة علّقت، النهاية مضمونة
    setTimeout(finish, DUR + 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 30) });
  } else {
    setTimeout(start, 30);
  }
})();
