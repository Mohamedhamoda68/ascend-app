/* ASCEND · مشهد الافتتاح — Canvas خالص، بدون أي ملف فيديو.
   ١٠ ثواني، حركة مستمرة من أول فريم لآخره:
   باب قديم ونور ← دخول الكاميرا ← أوراق وكتب بتلف ← دوامة وتجمّع ← لوجو ASCEND.
   أي دوسة/لمسة/سكرول تعدّيه. الجهاز البطيء بيتخطاه لوحده. لا يعطّل تحميل التطبيق. */
(function () {
  'use strict';
  if (window.__ASCEND_INTRO) return;
  window.__ASCEND_INTRO = 1;

  var DUR = 10000;
  var reduce = false;
  try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) {}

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
    var small = Math.min(window.innerWidth, window.innerHeight);

    /* ---------- عناصر ---------- */
    var items = [];
    var N = window.innerWidth < 420 ? 30 : 44;
    for (var i = 0; i < N; i++) {
      items.push({
        a: Math.random() * Math.PI * 2,
        r: 0.34 + Math.random() * 0.62,
        sp: (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.9),
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 2.4,
        w: 18 + Math.random() * 30,
        h: 24 + Math.random() * 34,
        kind: Math.random() < 0.4 ? 'book' : (Math.random() < 0.5 ? 'exam' : 'sheet'),
        d: 0.5 + Math.random() * 1.1,
        in: 2200 + Math.random() * 2200        // وقت الدخول
      });
    }
    var dust = [];
    for (var j = 0; j < 46; j++) {
      dust.push({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.8, v: 0.1 + Math.random() * 0.5, ph: Math.random() * 6.28 });
    }

    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x }
    function ease(x) { x = clamp01(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2 }
    function lerp(a, b, t) { return a + (b - a) * t }

    function bg(t, glow) {
      var g = ctx.createRadialGradient(W * 0.5, H * 0.52, 0, W * 0.5, H * 0.52, Math.max(W, H) * 0.8);
      g.addColorStop(0, 'rgba(' + (22 + 60 * glow) + ',' + (38 + 40 * glow) + ',' + (68 + 10 * glow) + ',1)');
      g.addColorStop(0.6, 'rgba(10,18,34,1)');
      g.addColorStop(1, 'rgba(3,6,12,1)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // نجوم
      for (var k = 0; k < 30; k++) {
        var x = (k * 137.5 % W), y = (k * 89.3 % H);
        var tw = 0.3 + 0.7 * Math.abs(Math.sin(t / 900 + k));
        ctx.fillStyle = 'rgba(232,206,150,' + (0.16 * tw) + ')';
        ctx.fillRect(x, y, 1.8, 1.8);
      }
    }

    function dustLayer(t, alpha) {
      if (alpha <= 0) return;
      ctx.save();
      for (var i = 0; i < dust.length; i++) {
        var d = dust[i];
        var y = ((d.y + t * 0.00003 * d.v) % 1);
        var x = (d.x + Math.sin(t / 1400 + d.ph) * 0.012 + 1) % 1;
        ctx.globalAlpha = alpha * (0.25 + 0.35 * Math.abs(Math.sin(t / 700 + d.ph)));
        ctx.fillStyle = '#f0d79a';
        ctx.beginPath(); ctx.arc(x * W, y * H, d.s, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }

    /* ---------- الباب ---------- */
    function door(t, p, zoom) {
      var open = ease(clamp01(p));
      ctx.save();
      ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
      var cx = W / 2, cy = H / 2;
      var dw = Math.min(W * 0.5, 340), dh = Math.min(H * 0.66, 500);
      var gap = dw * 0.05 + dw * 0.62 * open;
      // نور الباب
      var lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(dw, dh) * (0.6 + open * 1.1));
      lg.addColorStop(0, 'rgba(255,240,200,' + (0.95 * open) + ')');
      lg.addColorStop(0.3, 'rgba(255,214,130,' + (0.55 * open) + ')');
      lg.addColorStop(1, 'rgba(255,200,110,0)');
      ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
      // فتحة النور نفسها
      ctx.save();
      ctx.beginPath(); ctx.rect(cx - gap / 2, cy - dh / 2, gap, dh); ctx.clip();
      var ig = ctx.createLinearGradient(cx - gap / 2, 0, cx + gap / 2, 0);
      ig.addColorStop(0, 'rgba(255,224,160,' + open + ')');
      ig.addColorStop(0.5, 'rgba(255,252,240,' + open + ')');
      ig.addColorStop(1, 'rgba(255,224,160,' + open + ')');
      ctx.fillStyle = ig; ctx.fillRect(cx - gap / 2, cy - dh / 2, gap, dh);
      ctx.restore();
      // الدفتان
      var lw = (dw / 2) - gap / 2;
      [0, 1].forEach(function (side) {
        var x = side ? cx + gap / 2 : cx - gap / 2 - lw;
        var gg = ctx.createLinearGradient(x, 0, x + lw, 0);
        gg.addColorStop(0, side ? '#182234' : '#22304a');
        gg.addColorStop(1, side ? '#0b1220' : '#141e30');
        ctx.fillStyle = gg; ctx.fillRect(x, cy - dh / 2, lw, dh);
        ctx.strokeStyle = 'rgba(232,206,150,' + (0.35 + 0.55 * open) + ')';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x + 1.5, cy - dh / 2 + 1.5, lw - 3, dh - 3);
        ctx.beginPath();
        ctx.arc(side ? x + 11 : x + lw - 11, cy, 3.4, 0, 6.283);
        ctx.fillStyle = 'rgba(255,226,160,' + (0.6 + 0.4 * open) + ')'; ctx.fill();
      });
      // ضوء على الأرضية
      var fg = ctx.createLinearGradient(0, cy + dh / 2, 0, H);
      fg.addColorStop(0, 'rgba(255,214,130,' + (0.3 * open) + ')');
      fg.addColorStop(1, 'rgba(255,214,130,0)');
      ctx.fillStyle = fg; ctx.fillRect(cx - dw, cy + dh / 2, dw * 2, H - (cy + dh / 2));
      ctx.restore();
    }

    /* ---------- الأوراق ---------- */
    function paper(it, x, y, rot, sc, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
      var w = it.w, h = it.h;
      if (it.kind === 'book') {
        ctx.fillStyle = 'rgba(232,206,150,.30)'; ctx.strokeStyle = 'rgba(246,220,160,.95)';
      } else if (it.kind === 'exam') {
        ctx.fillStyle = 'rgba(226,238,255,.26)'; ctx.strokeStyle = 'rgba(214,232,255,.9)';
      } else {
        ctx.fillStyle = 'rgba(130,186,255,.22)'; ctx.strokeStyle = 'rgba(166,208,255,.85)';
      }
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, 3); else ctx.rect(-w / 2, -h / 2, w, h);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(236,244,255,.5)';
      var lines = it.kind === 'book' ? 0 : 3;
      for (var k = 0; k < lines; k++) {
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 3.5, -h / 2 + 6 + k * (h / 4.4));
        ctx.lineTo(w / 2 - 3.5, -h / 2 + 6 + k * (h / 4.4));
        ctx.stroke();
      }
      if (it.kind === 'book') {
        ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(0, h / 2);
        ctx.strokeStyle = 'rgba(246,220,160,.6)'; ctx.stroke();
      }
      ctx.restore();
    }

    /* ---------- اللوجو ---------- */
    function logo(t, p) {
      var a = ease(p);
      if (a <= 0) return;
      var cx = W / 2, cy = H / 2;
      var pulse = 0.85 + 0.15 * Math.sin(t / 320);
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, small * 0.52);
      g.addColorStop(0, 'rgba(255,226,160,' + (0.42 * a * pulse) + ')');
      g.addColorStop(0.45, 'rgba(232,206,150,' + (0.14 * a) + ')');
      g.addColorStop(1, 'rgba(232,206,150,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // حلقة سداسية بتلف ببطء
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2 + t / 5200);
      ctx.beginPath();
      var R = small * (0.19 + 0.012 * pulse);
      for (var i = 0; i < 6; i++) {
        var ang = i * Math.PI / 3;
        var x = Math.cos(ang) * R, y = Math.sin(ang) * R;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(246,220,160,' + (0.75 * a) + ')';
      ctx.lineWidth = 2.4; ctx.stroke();
      ctx.restore();
      // النص
      var size = Math.min(W * 0.145, 56);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '800 ' + size + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      var grad = ctx.createLinearGradient(cx - size * 2, cy, cx + size * 2, cy);
      grad.addColorStop(0, '#f7e3b0'); grad.addColorStop(0.5, '#ffffff'); grad.addColorStop(1, '#e8c987');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(246,220,160,.85)'; ctx.shadowBlur = 26 * pulse;
      var sc = 0.9 + 0.1 * a;
      ctx.translate(cx, cy); ctx.scale(sc, sc);
      ctx.fillText('ASCEND', 0, 0);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = a * 0.85;
      ctx.textAlign = 'center';
      ctx.font = '400 ' + Math.max(12, size * 0.29) + 'px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
      ctx.fillStyle = '#d6e6ff';
      ctx.fillText('رحلتك تبدأ من هنا', cx, cy + size * 0.95);
      ctx.restore();
    }

    function frame(now) {
      if (done) return;
      var t = now - t0;

      // جهاز بطيء: متوسط الفريم أكبر من 55ms خلال أول ثانية ونص → تخطي
      frames++;
      if (last) acc += (now - last);
      last = now;
      if (t > 1500 && t < 1700 && frames > 8 && (acc / frames) > 55) { finish(); return }

      // مراحل متداخلة، كلها متحركة
      var phDoor = clamp01(t / 1600);
      var phIn = clamp01((t - 1400) / 2000);
      var phPapers = clamp01((t - 2400) / 2000);
      var phVortex = clamp01((t - 5200) / 2200);
      var phLogo = clamp01((t - 7200) / 1400);

      var glow = Math.max(phDoor * 0.8, phVortex * 0.9, phLogo * 0.7);
      bg(t, glow);
      dustLayer(t, 0.5 + 0.5 * phIn);

      // الباب مع زووم مستمر
      if (phDoor > 0 && phIn < 1) {
        var zoom = 1 + ease(phIn) * 1.6 + t * 0.00002;
        ctx.save();
        ctx.globalAlpha = 1 - ease(clamp01((phIn - 0.35) / 0.65));
        door(t, phDoor, zoom);
        ctx.restore();
      }

      // الأوراق: دوران مستمر ثم دوامة للتجميع
      if (phPapers > 0) {
        var alphaIn = ease(phPapers);
        var v = ease(phVortex);
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          if (t < it.in) continue;
          var ang = it.a + t * 0.00028 * it.sp * (1 + v * 2.6);
          var rad = it.r * small * 0.62 * (1 - v * 0.94);
          var x = W / 2 + Math.cos(ang) * rad;
          var y = H * 0.5 + Math.sin(ang) * rad * 0.74 - v * v * 26;
          var sc = (0.7 + it.d * 0.6) * (1 - v * 0.85);
          var al = alphaIn * (1 - v * 0.45);
          if (al <= 0.02) continue;
          paper(it, x, y, it.rot + t * 0.0006 * it.vr, sc, al);
        }
        // وميض التجميع
        if (phVortex > 0.6) {
          var fl = Math.sin(clamp01((phVortex - 0.6) / 0.4) * Math.PI);
          var g2 = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, small * 0.42);
          g2.addColorStop(0, 'rgba(255,250,232,' + (0.75 * fl) + ')');
          g2.addColorStop(1, 'rgba(255,214,130,0)');
          ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
        }
      }

      logo(t, phLogo);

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

    raf = requestAnimationFrame(frame);
    setTimeout(finish, DUR + 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 20) });
  } else {
    setTimeout(start, 20);
  }
})();
