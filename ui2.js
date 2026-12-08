// ASCEND UI v2: subject page with chapter cards, chapter page with lesson rows + chapter question bank.
// Loaded after the inline app so these definitions replace subj()/lrow().
(function(){
const Q = window;
const esc = t => String(t == null ? '' : t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

const CSS = `
<style id="ui2css">
.ch2{background:#fff;border:1px solid var(--line,#e7eaf0);border-radius:18px;padding:13px;margin:0 0 11px;position:relative;overflow:hidden;box-shadow:0 1px 2px rgba(16,24,40,.05);width:100%;text-align:right;font-family:inherit;cursor:pointer}
.ch2 .cn{position:absolute;inset-inline-start:0;top:0;bottom:0;width:54px;display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:800;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--c,#22d3ee) 14%,#fff);color:color-mix(in srgb,var(--c,#22d3ee) 78%,#000)}
.ch2 .cb{margin-inline-start:60px}
.ch2 .ct{font-size:15px;font-weight:800;line-height:1.35}
.ch2 .cm{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}
.ch2 .cm span{border:1px solid var(--line,#e7eaf0);border-radius:8px;padding:2px 7px;font-size:11px;color:#475467;background:#fbfcfe}
.ch2 .br{display:flex;align-items:center;gap:8px;margin-top:9px}
.ch2 .bl{font-size:11px;color:#475467;width:34px;flex:none}
.ch2 .bt{flex:1;height:7px;border-radius:99px;background:#eef1f6;overflow:hidden}
.ch2 .bf{height:100%;border-radius:99px;background:var(--c,#22d3ee)}
.ch2 .bf.q{opacity:.45}
.ch2 .bp{font-size:10.5px;color:#475467;width:32px;flex:none;text-align:left;font-variant-numeric:tabular-nums}
.ch2 .cp{display:flex;justify-content:space-between;font-size:11px;color:#475467;margin-top:7px}
.hd2{display:flex;align-items:center;justify-content:space-between;margin:6px 2px 10px}
.hd2 h3{margin:0;font-size:15px}
.hd2 span{font-size:12px;color:#475467}
.lr2{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line,#e7eaf0);border-radius:14px;padding:11px 12px;margin-bottom:9px;width:100%;text-align:right;font-family:inherit;cursor:pointer}
.lr2 .ln{width:38px;height:30px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11.5px;flex:none;background:color-mix(in srgb,var(--c,#22d3ee) 14%,#fff);color:color-mix(in srgb,var(--c,#22d3ee) 78%,#000)}
.lr2 .lm{flex:1;min-width:0}
.lr2 .lt{font-size:13px;font-weight:700;line-height:1.35}
.lr2 .lk{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}
.tg{font-size:10px;padding:2px 6px;border-radius:7px;background:color-mix(in srgb,var(--c,#22d3ee) 14%,#fff);color:color-mix(in srgb,var(--c,#22d3ee) 70%,#000);border:1px solid transparent}
.tg.miss{background:#fee4e2;color:#b42318;border-color:#f9c9c4;text-decoration:line-through}
.lr2 .lv{color:#98a2b3;font-size:15px;flex:none}
.bnk{display:flex;gap:11px;align-items:center;border:1.5px dashed var(--c,#22d3ee);border-radius:16px;padding:12px;margin:4px 0 11px;background:#fff;width:100%;text-align:right;font-family:inherit;cursor:pointer}
.bnk .bi{width:38px;height:38px;border-radius:12px;flex:none;display:flex;align-items:center;justify-content:center;font-size:17px;background:color-mix(in srgb,var(--c,#22d3ee) 14%,#fff);color:color-mix(in srgb,var(--c,#22d3ee) 78%,#000)}
.bnk b{font-size:13px}
.bnk .bm{font-size:11px;color:#475467;margin-top:3px}
.dv2{display:flex;align-items:center;gap:8px;margin:14px 2px 10px;font-size:11.5px;color:#475467}
.dv2:before,.dv2:after{content:"";height:1px;background:var(--line,#e7eaf0);flex:1}
</style>`;

const KINDS = ['شرح','ملخص','مراجعة','أسئلة','إجابات'];
const isBank = t => /بنك أسئلة/.test(t || '');
const isFull = t => /الباب كاملًا|الفصل كاملًا|كاملًا/.test(t || '');

function fileKinds(u, j){ return ((u.lessons[j].pdfs) || []).map(p => p.k); }
function has(u, j, ks){ const have = fileKinds(u, j); return ks.some(k => have.indexOf(k) >= 0); }
function pct(part, all){ return all ? Math.round(part * 100 / all) : 0; }
/* فيه بنك أسئلة داخلي للدرس؟ (نفس ترتيب qset في v2.js: q ثم qb ثم V2BANK) */
function bankCount(s, i, j, L){
  try{
    if (L && L.q && L.q.length) return L.q.length;
    if (L && L.qb && L.qb.length) return L.qb.length;
    const B = window.V2BANK || {};
    const k = ((s && s.id) || '') + '|' + i + '|' + j;
    return (B[k] && B[k].length) || 0;
  }catch(e){ return 0; }
}

function chapterStats(u, s){
  const L = u.lessons || [];
  const real = L.filter(l => !isBank(l.t));
  let files = 0, sh = 0, qa = 0;
  real.forEach(l => {
    const ks = (l.pdfs || []).map(p => p.k);
    files += ks.length;
    if (ks.indexOf('شرح') >= 0) sh++;
    const j = L.indexOf(l);
    if (ks.indexOf('أسئلة') >= 0 || ks.indexOf('إجابات') >= 0 || bankCount(s, (s && s.units) ? s.units.indexOf(u) : 0, j, l) > 0) qa++;
  });
  return { lessons: real.length, files, sh: pct(sh, real.length), qa: pct(qa, real.length), all: real.length };
}

function chapterCard(s, u, i, c){
  const st2 = chapterStats(u, s);
  const done = Math.round((st2.sh + st2.qa) / 2);
  const num = String(i + 1).padStart(2, '0');
  return '<button class="ch2" style="--c:' + c + '" onclick="st.u=' + i + ';st.sec=null;st.i=0;st.l=0;R()">'
    + '<div class="cn">' + num + '</div><div class="cb">'
    + '<div class="ct">' + esc(u.t) + '</div>'
    + '<div class="cm"><span>' + st2.lessons + ' دروس</span><span>' + st2.files + ' ملف</span></div>'
    + '<div class="br"><span class="bl">شرح</span><span class="bt"><span class="bf" style="width:' + st2.sh + '%;display:block"></span></span><span class="bp">' + st2.sh + '%</span></div>'
    + '<div class="br"><span class="bl">أسئلة</span><span class="bt"><span class="bf q" style="width:' + st2.qa + '%;display:block"></span></span><span class="bp">' + st2.qa + '%</span></div>'
    + '<div class="cp"><span>اكتمال الباب</span><span>' + done + '%</span></div>'
    + '</div></button>';
}

function lessonRow(s, u, i, j, c, idx){
  const L = u.lessons[j], have = (L.pdfs || []).map(p => p.k);
  if (bankCount(s, i, j, L) > 0 && have.indexOf('أسئلة') < 0) have.push('أسئلة');
  const tags = KINDS.map(k => have.indexOf(k) >= 0
      ? '<span class="tg">' + k + '</span>'
      : '<span class="tg miss">' + k + ' ناقص</span>').join('');
  return '<button class="lr2" style="--c:' + c + '" onclick="st.sec=\'u\';st.i=' + i + ';st.l=' + j + ';R()">'
    + '<div class="ln">' + (idx || (j + 1)) + '</div><div class="lm">'
    + '<div class="lt">' + esc(L.t) + '</div><div class="lk">' + tags + '</div></div>'
    + '<span class="lv">‹</span></button>';
}

function subjectPage(s){
  const c = (window.SC && SC[s.id]) || '#22d3ee';
  const us = (s.units || []).map((u, i) => [u, i]).filter(x => x[0] && x[0].lessons);
  const totFiles = us.reduce((a, x) => a + chapterStats(x[0], s).files, 0);
  const totLessons = us.reduce((a, x) => a + chapterStats(x[0], s).lessons, 0);
  const done = us.length ? Math.round(us.reduce((a, x) => { const k = chapterStats(x[0], s); return a + (k.sh + k.qa) / 2; }, 0) / us.length) : 0;
  let h = '<div class="card" style="--c:' + c + '">'
    + '<div class="row" style="flex-wrap:nowrap;gap:14px"><div class="sic" style="margin:0">' + ic(SUBIC[s.id] || 'book') + '</div>'
    + '<div style="flex:1"><h2 style="margin:0;font-size:22px">' + esc(s.name) + '</h2>'
    + '<div class="mut">' + us.length + ' ' + esc(s.unitWord || 'وحدة') + ' · ' + totLessons + ' درسًا · ' + totFiles + ' ملف · ' + done + '% مكتمل</div></div></div>'
    + sbar(done) + '</div>'
    + '<div class="hd2"><h3>' + (s.unitWord === 'فصل' ? 'الفصول' : 'الأبواب') + '</h3><span>' + us.length + '</span></div>';
  h += us.map(x => chapterCard(s, x[0], x[1], c)).join('');
  return h;
}

function chapterPage(s, i){
  const c = (window.SC && SC[s.id]) || '#22d3ee';
  const u = s.units[i], st2 = chapterStats(u, s);
  const bank = (u.lessons || []).map((l, j) => [l, j]).filter(x => isBank(x[0].t));
  const full = (u.lessons || []).map((l, j) => [l, j]).filter(x => isFull(x[0].t) && !isBank(x[0].t));
  const lessons = (u.lessons || []).map((l, j) => [l, j]).filter(x => !isBank(x[0].t) && !isFull(x[0].t));
  let h = '<div class="card" style="--c:' + c + '">'
    + '<button class="btn" style="margin-bottom:10px" onclick="st.u=null;st.sec=null;R()">‹ ' + esc(s.name) + '</button>'
    + '<div class="mut">الباب ' + String(i + 1).padStart(2, '0') + ' من ' + String((s.units || []).length).padStart(2, '0') + '</div>'
    + '<h2 style="margin:4px 0 0;font-size:22px">' + esc(u.t) + '</h2>'
    + '<div class="mut" style="margin-top:4px">' + st2.lessons + ' دروس · ' + st2.files + ' ملف' + (bank.length ? ' + بنك أسئلة الباب' : '') + '</div>'
    + '</div>';
  h += '<div class="hd2"><h3>دروس الباب</h3><span>شرح · ملخص · مراجعة</span></div>';
  h += lessons.map(x => lessonRow(s, u, i, x[1], c, String(i + 1) + '-' + (x[1] + 1))).join('');
  if (bank.length || full.length) {
    h += '<div class="dv2">على مستوى الباب</div>';
    h += bank.map(x => {
      const n = ((u.lessons[x[1]].pdfs) || []).length;
      return '<button class="bnk" style="--c:' + c + '" onclick="st.sec=\'u\';st.i=' + i + ';st.l=' + x[1] + ';R()">'
        + '<div class="bi">▦</div><div style="flex:1"><b>' + esc(u.lessons[x[1]].t) + '</b>'
        + '<div class="bm">' + n + ' ملف · أسئلة الباب وإجاباتها</div></div><span class="lv">‹</span></button>';
    }).join('');
    h += full.map(x => '<button class="lr2" style="--c:' + c + '" onclick="st.sec=\'u\';st.i=' + i + ';st.l=' + x[1] + ';R()">'
        + '<div class="ln">★</div><div class="lm"><div class="lt">' + esc(u.lessons[x[1]].t) + '</div>'
        + '<div class="lk"><span class="tg">' + (((u.lessons[x[1]].pdfs) || []).length) + ' ملف</span></div></div>'
        + '<span class="lv">‹</span></button>').join('');
  }
  return h;
}

window.lrow = function(s, sec, i, j, t){ /* legacy fallback */ 
  const ok = S.done[key(s.id, sec, i, j)];
  return '<a class="lrow ' + (ok ? 'ok' : '') + '" href="#" onclick="st.sec=\'' + sec + '\';st.i=' + i + ';st.l=' + j + ';R();return false"><div class="dot">' + (ok ? ic('check') : '') + '</div><span>' + esc(t) + '</span></a>';
};

window.subj = function(){
  const s = (window.ALL || []).find(x => x.id === st.s);
  if (!s) { st = { subjects: 1 }; return subjects(); }
  let h;
  if (st.u === undefined || st.u === null) h = subjectPage(s);
  else h = chapterPage(s, st.u);
  if (!document.getElementById('ui2css')) {
    const d = document.createElement('div');
    d.innerHTML = CSS;
    document.head.appendChild(d.firstChild);
  }
  document.getElementById('main').innerHTML = h;
};
})();
