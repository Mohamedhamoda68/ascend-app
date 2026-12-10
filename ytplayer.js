/* ASCEND · مشغل يوتيوب جوه التطبيق
   الفيديوهات اللي في صفحة الدرس كانت بتفتح يوتيوب بره التطبيق.
   الملف ده بيفتحها في مشغل كامل الشاشة جوه التطبيق نفسه.
   الاستخدام: أي عنصر فيه data-yt="VIDEO_ID" بيتفتح في المشغل تلقائيًا. */
(function () {
  'use strict';
  var ov = null, frame = null, ttl = null, sub = null, lastFocus = null;

  function css() {
    if (document.getElementById('bytCss')) return;
    var st = document.createElement('style');
    st.id = 'bytCss';
    st.textContent = [
      '#bytOv{position:fixed;inset:0;z-index:10050;background:#05070D;display:none;flex-direction:column;direction:rtl}',
      '#bytOv.on{display:flex}',
      '#bytTop{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;color:#fff;flex:none}',
      '#bytX{width:40px;height:40px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.12);color:#fff;font-size:17px;line-height:1;cursor:pointer;flex:none}',
      '#bytMeta{flex:1;min-width:0}',
      '#bytTtl{font-size:13.5px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '#bytSub{font-size:11.5px;color:#9fb0cc;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '#bytBody{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#000}',
      '#bytWrap{position:relative;width:100%;max-width:960px;aspect-ratio:16/9;background:#000}',
      '#bytFrame{position:absolute;inset:0;width:100%;height:100%;border:0}',
      '#bytFoot{flex:none;padding:10px 16px calc(14px + env(safe-area-inset-bottom));color:#9fb0cc;font-size:11.5px;text-align:center}',
      'button.v2vb{width:100%;border:0;font:inherit;cursor:pointer;text-align:start}',
      '#main .v2vin{display:inline-block;font-size:10.5px;font-weight:800;color:#0E7C66;background:#E6F7F1;border-radius:8px;padding:2px 7px;margin-top:5px}',
      '@media (orientation:portrait){#bytWrap{max-width:none}}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }

  function build() {
    if (ov) return;
    css();
    ov = document.createElement('div');
    ov.id = 'bytOv';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'مشغل الفيديو');
    ov.innerHTML =
      '<div id="bytTop"><button id="bytX" type="button" aria-label="إغلاق">✕</button>' +
      '<div id="bytMeta"><div id="bytTtl"></div><div id="bytSub"></div></div></div>' +
      '<div id="bytBody"><div id="bytWrap">' +
      '<iframe id="bytFrame" title="فيديو الدرس" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
      '</div></div>' +
      '<div id="bytFoot">المقطع شغال جوه التطبيق — اقفل بالضغط على ✕ وترجع للدرس</div>';
    document.body.appendChild(ov);
    frame = ov.querySelector('#bytFrame');
    ttl = ov.querySelector('#bytTtl');
    sub = ov.querySelector('#bytSub');
    ov.querySelector('#bytX').addEventListener('click', function () { NBYTPLAY.close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ov && ov.classList.contains('on')) NBYTPLAY.close();
    });
  }

  window.NBYTPLAY = {
    open: function (id, title, teacher) {
      if (!/^[A-Za-z0-9_-]{11}$/.test(String(id || ''))) return false;
      build();
      lastFocus = document.activeElement;
      ttl.textContent = title || 'فيديو الدرس';
      sub.textContent = teacher || 'يشتغل جوه التطبيق';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id +
        '?rel=0&playsinline=1&modestbranding=1&autoplay=1&color=white';
      ov.classList.add('on');
      document.documentElement.style.overflow = 'hidden';
      return true;
    },
    close: function () {
      if (!ov) return;
      try { frame.src = 'about:blank'; } catch (e) {}
      ov.classList.remove('on');
      document.documentElement.style.overflow = '';
      try { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  };

  /* أي عنصر عليه data-yt بيتفتح في المشغل — من غير ما نلمس باقي الكود */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-yt]') : null;
    if (!t) return;
    var id = t.getAttribute('data-yt');
    if (!id) return;
    e.preventDefault();
    var ok = window.NBYTPLAY.open(id, t.getAttribute('data-tt') || '', t.getAttribute('data-tc') || '');
    if (!ok) return;
  });
})();
