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
          '<svg viewBox="0 0 140 230" aria-hidden="true">' +
            '<defs><linearGradient id="spFigG" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0" stop-color="#060C22"/><stop offset="1" stop-color="#020616"/>' +
            '</linearGradient></defs>' +
            '<g fill="url(#spFigG)">' +
              /* رأس وشعر */
              '<path d="M70 10c9.4 0 16.5 7.4 16.5 17 0 4.6-1.6 8.6-4.2 11.6-2.4 2.8-6.9 4.4-12.3 4.4-5.5 0-10-1.7-12.4-4.5-2.5-3-4.1-6.9-4.1-11.5 0-9.6 7.1-17 16.5-17z"/>' +
              /* رقبة */
              '<path d="M63 40h14v10H63z"/>' +
              /* جسم + كتفين */
              '<path d="M70 47c9.6 0 17.4 4.4 20.8 12.1 1.8 4.1 3 9.4 3.6 15.4.5 5.4.6 11.4.6 17.6v20.4c0 3.6-2.6 6.4-6.2 6.4h-1.9v-34c0-1.6-1.3-2.9-2.9-2.9-1.6 0-2.9 1.3-2.9 2.9v34H59.9v-34c0-1.6-1.3-2.9-2.9-2.9-1.6 0-2.9 1.3-2.9 2.9v34h-1.9c-3.6 0-6.2-2.8-6.2-6.4v-20.4c0-6.2.1-12.2.6-17.6.6-6 1.8-11.3 3.6-15.4C52.6 51.4 60.4 47 70 47z"/>' +
              /* شنطة */
              '<path d="M52 66h36c3.3 0 6 2.7 6 6v30c0 3.3-2.7 6-6 6H52c-3.3 0-6-2.7-6-6V72c0-3.3 2.7-6 6-6z" opacity=".95"/>' +
              '<path d="M56 60c0-2.2 1.8-4 4-4h20c2.2 0 4 1.8 4 4v6H56z" opacity=".8"/>' +
              /* دراعات */
              '<path d="M44 74c-4.6 2.4-7.4 7.4-7.4 13.2v27.6c0 3.2 2.6 5.8 5.8 5.8s5.8-2.6 5.8-5.8V88.6c0-2.4.8-4.6 2.2-6.4z"/>' +
              '<path d="M96 74c4.6 2.4 7.4 7.4 7.4 13.2v27.6c0 3.2-2.6 5.8-5.8 5.8s-5.8-2.6-5.8-5.8V88.6c0-2.4-.8-4.6-2.2-6.4z"/>' +
              /* أرجل */
              '<path d="M61 136h9.4v58c0 3.6-2.1 6.4-4.7 6.4s-4.7-2.8-4.7-6.4z"/>' +
              '<path d="M69.6 136H79v58c0 3.6-2.1 6.4-4.7 6.4s-4.7-2.8-4.7-6.4z"/>' +
              '<path d="M57 194h15.6c2.4 0 4.4 2 4.4 4.4V206c0 2.2-1.8 4-4 4H57c-2.2 0-4-1.8-4-4v-7.6c0-2.4 2-4.4 4-4.4z"/>' +
              '<path d="M68.4 194H84c2 0 4 2 4 4.4v7.6c0 2.2-1.8 4-4 4H68.4c-2.2 0-4-1.8-4-4v-7.6c0-2.4 2-4.4 4-4.4z"/>' +
            '</g>' +
          '</svg>' +
          '<span class="sp-rim"></span>' +
        '</div>' +
        '<div class="sp-floor"></div>' +
      '</div>' +
      '<div class="sp-brandwrap">' +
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

/* رقم النسخة في شاشة الإعدادات (من بصمة ascend-boot.js) */
(function(){
  function tag(){
    var m=document.getElementById('main'); if(!m||!window.st||window.st.tool!=='settings')return;
    if(document.getElementById('spBuild'))return;
    var s=document.querySelector('script[src*="ascend-boot.js"]'); var v=s&&(s.src.match(/v=(\w+)/)||[])[1]||'?';
    var d=document.createElement('div'); d.id='spBuild'; d.style.cssText='margin:14px 4px;font-size:12px;opacity:.65;text-align:center';
    d.textContent='رقم النسخة: '+v; m.appendChild(d);
  }
  setInterval(tag,1200);
})();
