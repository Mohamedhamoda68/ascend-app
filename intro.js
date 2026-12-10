/* ASCEND · غلاف الافتتاح — يشغّل فيديو من assets/intro.mp4 (اسم ثابت).
   - fullscreen، بيتخطى بأي دوسة أو لمسة أو سكرول.
   - لو الملف مش موجود أو فشل: بديل بسيط (لوجو + تحميل) بدل شاشة سودة.
   - أوفلاين: الفيديو محلي في الريبو، والمتصفح بيكاشه (preload="auto"، نفس الرابط كل مرة).
   - مبيوقفش تحميل التطبيق: السكربت defer، والتطبيق بيجهّز في الخلفية.
   - بعد الفيديو أو التخطي: تلاشي قصير على الرئيسية، من غير وميض. */
(function () {
  'use strict';
  if (window.__ASCEND_INTRO) return;
  window.__ASCEND_INTRO = 1;

  var SRC = 'assets/intro.mp4';          // ← الفيديو النهائي (720×1280، ١٠ ثواني، بدون صوت)
  var POSTER = 'assets/intro_poster.jpg'; // أول إطار — يظهر فورًا قبل ما الفيديو يبدأ
  var FADE = 320;                 // تلاشي الخروج
  var START_TIMEOUT = 3500;       // لو الفيديو مابدأش خلال ده، نعرض البديل
  var MAX_WAIT = 15000;           // سقف أمان لأي حالة

  function css() {
    return '' +
      '#ascSplash{position:fixed;inset:0;z-index:2147483000;background:#05080f;display:flex;align-items:center;justify-content:center;' +
      'transition:opacity ' + FADE + 'ms ease;opacity:1;touch-action:none;}' +
      '#ascSplash.asc-hide{opacity:0;pointer-events:none;}' +
      '#ascSplash video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#05080f;}' +
      '#ascSplash .asc-fb{position:relative;display:none;flex-direction:column;align-items:center;gap:14px;text-align:center;}' +
      '#ascSplash.asc-fallback video{display:none;}' +
      '#ascSplash.asc-fallback .asc-fb{display:flex;}' +
      '#ascSplash .asc-fb .lg{font:800 40px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.02em;' +
      'background:linear-gradient(90deg,#f8e6b8,#ffffff,#eccb8b);-webkit-background-clip:text;background-clip:text;color:transparent;' +
      'filter:drop-shadow(0 0 18px rgba(255,228,160,.55));}' +
      '#ascSplash .asc-fb .sub{font:400 13px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#cfe0ff;opacity:.85;}' +
      '#ascSplash .asc-fb .ring{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,228,160,.25);' +
      'border-top-color:#f4d79b;animation:ascSpin .9s linear infinite;}' +
      '@keyframes ascSpin{to{transform:rotate(360deg)}}';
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
      '<video playsinline muted autoplay preload="auto" disablepictureinpicture poster="' + POSTER + '" src="' + SRC + '"></video>' +
      '<div class="asc-fb"><div class="lg">ASCEND</div><div class="ring"></div><div class="sub">بنجهّز رحلتك…</div></div>';
    document.body.appendChild(box);

    var video = box.querySelector('video');
    var finished = false, started = false;

    function hide() {
      if (finished) return;
      finished = true;
      clearTimeout(t1); clearTimeout(t2);
      try { video.pause() } catch (e) {}
      box.classList.add('asc-hide');
      setTimeout(function () {
        try { video.removeAttribute('src'); video.load() } catch (e) {}
        try { box.remove() } catch (e) {}
      }, FADE + 60);
      window.__INTRO_DONE = 1;
      unbind();
    }

    function fallback() {
      if (finished || started) return;
      box.classList.add('asc-fallback');
      // البديل يفضل ظاهر لحد ما التطبيق يبقى جاهز (أو سقف ٣ ثواني)
      setTimeout(hide, 2200);
    }

    function onTap(e) {
      try { e.preventDefault(); e.stopPropagation() } catch (err) {}
      hide();
    }

    var evs = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
    function bind() { evs.forEach(function (ev) { window.addEventListener(ev, onTap, { capture: true, passive: false }) }) }
    function unbind() { evs.forEach(function (ev) { window.removeEventListener(ev, onTap, true) }) }
    bind();

    video.addEventListener('playing', function () { started = true; box.classList.remove('asc-fallback'); clearTimeout(t1) });
    video.addEventListener('ended', hide);
    video.addEventListener('error', fallback);
    video.addEventListener('stalled', function () { if (!started) fallback() });

    var t1 = setTimeout(fallback, START_TIMEOUT);
    var t2 = setTimeout(hide, MAX_WAIT);

    var p = video.play();
    if (p && p.catch) p.catch(function () { fallback() });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 10) });
  } else {
    setTimeout(start, 10);
  }
})();
