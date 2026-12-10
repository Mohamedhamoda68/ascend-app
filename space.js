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
      '<div class="sp-scene">' +
        '<div class="sp-rays"></div>' +
        '<div class="sp-arch"><i class="sp-arch-in"></i><span class="sp-doorlight"></span></div>' +
        '<div class="sp-books b1"></div><div class="sp-books b2"></div>' +
        '<div class="sp-parts"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="sp-fig">' +
          '<svg viewBox="0 0 120 200" aria-hidden="true">' +
            '<path d="M60 6c11 0 19 9 19 20s-8 20-19 20-19-9-19-20S49 6 60 6z"/>' +
            '<path d="M42 50h36c9 0 16 7 16 16v46c0 5-4 9-9 9h-4v40c0 6-5 11-11 11H50c-6 0-11-5-11-11v-40h-4c-5 0-9-4-9-9V66c0-9 7-16 16-16z"/>' +
            '<rect x="46" y="44" width="34" height="46" rx="10" opacity=".92"/>' +
            '<path d="M30 74c-6 3-9 9-9 16v30c0 5 4 9 9 9s9-4 9-9V92" opacity=".85"/>' +
            '<path d="M90 74c6 3 9 9 9 16v30c0 5-4 9-9 9s-9-4-9-9V92" opacity=".85"/>' +
            '<rect x="45" y="150" width="13" height="44" rx="6"/><rect x="62" y="150" width="13" height="44" rx="6"/>' +
          '</svg>' +
        '</div>' +
        '<div class="sp-floor"></div>' +
      '</div>' +
      '<div class="sp-brandwrap">' +
        '<div class="sp-mark">A</div>' +
        '<div><div class="sp-brand">ASCEND</div><div class="sp-tag">Learn · Practice · Excel</div></div>' +
      '</div>' +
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
