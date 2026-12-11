/* ASCEND · غلاف الافتتاح — يشغّل الفيديو النهائي من assets/intro.mp4 (اسم ثابت).
   - البوستر (assets/intro_poster.jpg) بيظهر فورًا أول ما التطبيق يفتح، من غير شاشة سودة.
   - الفيديو fullscreen muted playsinline autoplay، ويغطي البوستر بسلاسة لما يبدأ.
   - بيتخطى بأي دوسة أو لمسة أو سكرول أو كيبورد في أي لحظة.
   - لو الفيديو اتأخر أو فشل أو المتصفح رفض autoplay: البوستر يفضل ظاهر وعليه زر «ابدأ»،
     والتطبيق بيفتح لوحده بعد ٥ ثواني لو محدش داس.
   - أوفلاين: الفيديو محلي في الريبو والـservice worker بيكاشه مرة واحدة (sw.js).
   - مبيوقفش تحميل التطبيق: السكربت defer، والتطبيق بيجهّز في الخلفية.
   - بعد الفيديو أو التخطي: تلاشي قصير على الرئيسية، من غير وميض. */
(function () {
  'use strict';
  if (window.__ASCEND_INTRO) return;
  window.__ASCEND_INTRO = 1;

  var SRC = 'assets/intro2.mp4';           // الفيديو النهائي (1080×1920، ١٠ ثواني، بدون صوت)
  var POSTER = 'assets/intro2_poster.jpg'; // صورة الباب — تظهر فورًا قبل الفيديو
  var FADE = 320;                         // تلاشي الخروج
  var START_TIMEOUT = 3500;               // لو الفيديو مابدأش خلال ده، نعرض زر «ابدأ»
  var READY_AUTO = 5000;                  // وبعدها نعدّي لوحدنا لو محدش داس
  var MAX_WAIT = 15000;                   // سقف أمان لأي حالة

  function css() {
    return '' +
      '#ascSplash{position:fixed;inset:0;z-index:2147483000;background:#05080f;overflow:hidden;' +
      'transition:opacity ' + FADE + 'ms ease;opacity:1;touch-action:none;}' +
      '#ascSplash.asc-hide{opacity:0;pointer-events:none;}' +
      '#ascSplash .asc-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}' +
      '#ascSplash video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#05080f;' +
      'opacity:0;transition:opacity 280ms ease;}' +
      '#ascSplash.asc-playing video{opacity:1;}' +
      '#ascSplash .asc-go{position:absolute;left:50%;bottom:72px;transform:translateX(-50%);display:none;' +
      'align-items:center;justify-content:center;padding:14px 36px;border-radius:999px;' +
      'border:1px solid rgba(255,228,160,.55);background:linear-gradient(180deg,rgba(24,32,52,.82),rgba(12,18,32,.92));' +
      'color:#ffe9bd;font:700 16px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.02em;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.45);}' +
      '#ascSplash.asc-ready .asc-go{display:flex;animation:ascIn .35s ease both;}' +
      '@keyframes ascIn{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%)}}'+
      '#ascSplash .asc-lbl{position:absolute;top:9%;max-width:38%;padding:6px 12px;border-radius:999px;'+
      'background:rgba(6,10,18,.62);border:1px solid rgba(244,215,155,.45);color:#f7e3b5;'+
      'font:700 14px "Cairo","Tajawal",system-ui,-apple-system,sans-serif;direction:rtl;text-align:center;'+
      'opacity:0;transition:opacity 250ms ease;pointer-events:none;backdrop-filter:blur(4px);'+
      'text-shadow:0 1px 6px rgba(0,0,0,.75);white-space:nowrap;}'+
      '#ascSplash .asc-lbl.r{right:12%;}'+
      '#ascSplash .asc-lbl.l{left:12%;}'+
      '#ascSplash.asc-lbls .asc-lbl{opacity:1;}';
  }

  function start() {
    if (!document.body) return;
    var st = document.createElement('style');
    st.textContent = css();
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.id = 'ascSplash';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML =
      '<img class="asc-poster" src="' + POSTER + '" alt="">' +
      '<video playsinline muted autoplay preload="auto" disablepictureinpicture poster="' + POSTER + '" src="' + SRC + '"></video>' +
      '<div class="asc-lbl r">لم المتراكم</div>' +
      '<div class="asc-lbl l">متراكم</div>' +
      '<button class="asc-go" type="button">ابدأ</button>';
    document.body.appendChild(box);

    var video = box.querySelector('video');
    var finished = false, started = false;

    function hide() {
      if (finished) return;
      finished = true;
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      try { video.pause() } catch (e) {}
      box.classList.add('asc-hide');
      setTimeout(function () {
        try { video.removeAttribute('src'); video.load() } catch (e) {}
        try { box.remove() } catch (e) {}
      }, FADE + 60);
      window.__INTRO_DONE = 1;
      unbind();
    }

    function ready() {
      if (finished || started) return;
      box.classList.add('asc-ready');
      t3 = setTimeout(hide, READY_AUTO);
    }

    function onTap(e) {
      try { e.preventDefault(); e.stopPropagation() } catch (err) {}
      hide();
    }

    var evs = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
    function bind() { evs.forEach(function (ev) { window.addEventListener(ev, onTap, { capture: true, passive: false }) }) }
    function unbind() { evs.forEach(function (ev) { window.removeEventListener(ev, onTap, true) }) }
    bind();

    // تسمية البابين: تظهر ٤.١ ث وتختفي ٥.٧ ث (overlay على الفيديو، مش جزء منه)
    function syncLabels() {
      var t = video.currentTime;
      if (t >= 4.1 && t <= 5.45) box.classList.add('asc-lbls');
      else box.classList.remove('asc-lbls');
    }
    var rafId = null;
    function tick() { syncLabels(); rafId = requestAnimationFrame(tick) }
    video.addEventListener('playing', function () { if (rafId === null) tick() });
    video.addEventListener('pause', function () { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null } });
    video.addEventListener('ended', function () { if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null } });
    video.addEventListener('seeked', syncLabels);

    video.addEventListener('playing', function () {
      started = true;
      box.classList.remove('asc-ready');
      box.classList.add('asc-playing');
      clearTimeout(t1); clearTimeout(t3);
    });
    video.addEventListener('ended', hide);
    video.addEventListener('error', ready);
    video.addEventListener('stalled', function () { if (!started) ready() });

    var t1 = setTimeout(ready, START_TIMEOUT);
    var t2 = setTimeout(hide, MAX_WAIT);
    var t3;

    var p = video.play();
    if (p && p.catch) p.catch(function () { ready() });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 10) });
  } else {
    setTimeout(start, 10);
  }
})();
