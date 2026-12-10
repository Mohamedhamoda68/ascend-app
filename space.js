/* ASCEND — سبلاش سينمائي (طبقة عرض فقط، مش بتلمس منطق التطبيق) */
(function () {
  var KEY = 'sp_splash_done';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function unlock() {
    try { var b = document.getElementById('boot'); if (b) b.remove(); } catch (e) {}
    document.body.classList.remove('boot-locked');
  }
  function build() {
    var el = document.createElement('div');
    el.id = 'spSplash';
    el.innerHTML =
      '<button type="button" class="sp-skip" id="spSkip">تخطي</button>' +
      '<div class="sp-mark">A</div>' +
      '<div><div class="sp-brand">ASCEND</div><div class="sp-tag">Learn · Practice · Excel</div></div>' +
      '<div class="sp-hi">أهلاً بيك في ASCEND</div>' +
      '<div class="sp-sub">عالم المعرفة بين يديك</div>' +
      '<button type="button" class="sp-cta" id="spGo">ابدأ الرحلة ›</button>' +
      '<div class="sp-bar"><i></i></div>' +
      '<div class="sp-loading">جارٍ التحميل…</div>';
    document.body.appendChild(el);
    return el;
  }
  function done(el) {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    if (el) { el.classList.add('sp-hide'); setTimeout(function () { try { el.remove(); } catch (e) {} }, 500); }
    unlock();
  }
  ready(function () {
    var seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    if (seen) { unlock(); return; }
    var el = build();
    unlock();
    var go = document.getElementById('spGo'), sk = document.getElementById('spSkip');
    if (go) go.addEventListener('click', function () { done(el); });
    if (sk) sk.addEventListener('click', function () { done(el); });
  });

  /* ---- تلوين قسري للثيم الغامق (الثيم الفاتح القديم بيحط !important على عناصر) ---- */
  var CREAM = ['rgb(250, 246, 236)', 'rgb(255, 255, 255)', 'rgb(253, 251, 246)', 'rgb(245, 240, 230)'];
  function paintDark() {
    var b = document.body;
    b.style.setProperty('background-color', '#0A0E27', 'important');
    b.style.setProperty('background-image',
      'radial-gradient(900px 520px at 85% -8%, rgba(124,58,237,.28), transparent 60%),' +
      'radial-gradient(800px 480px at 8% 4%, rgba(46,123,255,.26), transparent 62%),' +
      'radial-gradient(700px 500px at 50% 108%, rgba(56,189,248,.16), transparent 60%),' +
      'linear-gradient(180deg,#0A0E27 0%,#080B20 55%,#06091A 100%)', 'important');
    b.style.setProperty('color', '#ffffff', 'important');
    var scope = document.getElementById('main') || b;
    var els = scope.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.id === 'spSplash') continue;
      var cs = getComputedStyle(e);
      var bg = cs.backgroundColor;
      if (CREAM.indexOf(bg) >= 0) {
        e.style.setProperty('background-color', 'rgba(255,255,255,.05)', 'important');
        e.style.setProperty('border', '1px solid rgba(255,255,255,.11)', 'important');
        e.style.setProperty('border-radius', '18px', 'important');
        e.style.setProperty('box-shadow', '0 12px 34px rgba(0,0,0,.38)', 'important');
        e.style.setProperty('color', '#ffffff', 'important');
      } else if (bg === 'rgba(0, 0, 0, 0)' && cs.color === 'rgb(15, 23, 42)') {
        e.style.setProperty('color', '#DCE7FB', 'important');
      }
    }
  }
  window.spPaint = paintDark;
  function startPaint() {
    paintDark();
    setTimeout(paintDark, 600);
    setTimeout(paintDark, 1800);
    try {
      var main = document.getElementById('main');
      if (main && window.MutationObserver) {
        var t = null;
        new MutationObserver(function () { clearTimeout(t); t = setTimeout(paintDark, 60); })
          .observe(main, { childList: true, subtree: true });
      }
    } catch (e) {}
  }
  ready(function () { startPaint(); });

})();
