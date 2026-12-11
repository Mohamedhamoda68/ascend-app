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
          '<img class="sp-figimg" src="splash-figure.svg?v=4d541816" alt="" width="165" height="500" decoding="async">' +
          '<span class="sp-rim"></span>' +
        '</div>' +
        '<div class="sp-floor"></div>' +
      '</div>' +
      '<div class="sp-brandwrap">' +
        '<div><img class="sp-logo" src="assets/logo.svg" alt="" width="64" height="64"><div class="sp-brand">ASCEND</div><div class="sp-tag">Learn · Practice · Excel</div></div>' +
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

/* رقم النسخة في شاشة الإعدادات (من بصمة ascend-boot.js) */
(function(){
  function tag(){
    var m=document.getElementById('main'); var S=(typeof st!=='undefined')?st:(window.st||null); if(!m||!S||S.tool!=='settings')return;
    if(document.getElementById('spBuild'))return;
    var s=document.querySelector('script[src*="ascend-boot.js"]'); var v=s&&(s.src.match(/v=(\w+)/)||[])[1]||'?';
    var d=document.createElement('div'); d.id='spBuild'; d.style.cssText='margin:14px 4px;font-size:12px;opacity:.65;text-align:center';
    d.textContent='رقم النسخة: '+v; m.appendChild(d);
  }
  setInterval(tag,1200);
})();
