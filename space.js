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



})();
