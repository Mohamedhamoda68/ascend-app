/* ASCEND · قسم الامتحانات جوه التطبيق — بنفس هوية التطبيق (v2)
   الشاشات: EXI.pick(مادة) · EXI.index(مادة) أبواب · EXI.chapter(مادة، باب) دروس · EXI.run(مادة، درس)
   البيانات: exam/bank/index.json + exam/lessons.json + exam/bank/ph-<درس>.json + exam/pdf/ph-<درس>.pdf
   قراءة فقط: مفيش أي تعديل على بيانات الامتحانات. */
(function () {
  var EXI = window.EXI = {};
  var ESC = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var MTH2 = function (t) { try { return window.MTH ? MTH(t) : ESC(t); } catch (e) { return ESC(t); } };
  var LET = { 'أ': 0, 'ب': 1, 'ج': 2, 'د': 3 };
  var ACC = '#6B2D8C';
  var SC = { ph: '#f59e0b', ch: '#35D69A', bi: '#81D99B', ar: '#A78BFA', en: '#27C8F0' };
  var IDX = null, MAP = null, CNT = null, OPT = null, BANK = {}, Q = [], qi = 0, ans = {}, lessonNow = '';
  var BV = '100';

  var LETSET = { 'أ': 1, 'ب': 1, 'ج': 1, 'د': 1 };
  function letterOnly(q) {
    var o = (q && q.options) || []; if (o.length !== 4) return false;
    return o.every(function (z) { var t = (z && z.t != null) ? String(z.t).trim() : ''; return LETSET[t] === 1; });
  }
  function subjColor(id) { return ACC; }
  function go(code) { try { st = code; R(); } catch (e) { } }
  function mainEl() { return document.getElementById('main'); }
  function headHTML(title, back) {
    return '<div class="v2head" id="v2head"><div class="v2hb"><button class="v2back" aria-label="رجوع" onclick="' + back + '">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>' +
      '<div class="v2h1">' + ESC(title) + '</div></div>' +
      '<button class="v2menu" aria-label="القائمة" onclick="nbxToggleMenu()"><svg width="16" height="16" viewBox="0 0 24 24" stroke="#5A5F70" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>';
  }
  function ready() { document.body.classList.add('v2chap'); document.body.classList.remove('v2les', 'v2q', 'v2unit'); }
  function unitsOf(id) { try { var A = (window.ALL_SUBJ ? ALL_SUBJ() : (window.ALL || [])) || []; var s = A.filter(function (x) { return x.id === id; })[0]; return (s && s.units) || []; } catch (e) { return []; } }
  function num(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  var PL = {
    ch: { zero: 'مفيش أبواب', one: 'باب واحد', two: 'بابين', few: 'أبواب', many: 'باب' },
    ex: { zero: 'مفيش امتحانات', one: 'امتحان واحد', two: 'امتحانين', few: 'امتحانات', many: 'امتحان' },
    ls: { zero: 'مفيش دروس', one: 'درس واحد', two: 'درسين', few: 'دروس', many: 'درس' }
  };
  function arN(n, f) { n = +n || 0; if (n === 0) return f.zero; if (n === 1) return f.one; if (n === 2) return f.two; if (n <= 10) return num(n) + ' ' + f.few; return num(n) + ' ' + f.many; }
  var DIFF = [['easy', 'سهل'], ['medium', 'متوسط'], ['hard', 'صعب']];
  var MAXQ = 60;
  function diffOf(q) { var d = String((q && q.diff) || '').toLowerCase(); return (d === 'easy' || d === 'medium' || d === 'hard') ? d : 'other'; }
  function mkSets(qs) {
    var ess = (qs || []).filter(function (q) { return q && q.type === 'essay'; });
    qs = (qs || []).filter(function (q) { return !(q && q.type === 'essay'); });
    var by = {}; (qs || []).forEach(function (q) { var d = diffOf(q); (by[d] = by[d] || []).push(q); });
    var out = [];
    function chunk(arr) {
      var n = arr.length; if (!n) return [];
      var parts = Math.ceil(n / MAXQ) || 1;
      var base = Math.floor(n / parts), rem = n % parts, i = 0, out2 = [];
      for (var k = 0; k < parts; k++) { var sz = base + (k < rem ? 1 : 0); out2.push(arr.slice(i, i + sz)); i += sz; }
      return out2;
    }
    function push(d, label, arr) {
      var ch = chunk(arr), parts = ch.length;
      ch.forEach(function (g, i) {
        out.push({ k: d + ':' + (i + 1), d: d, label: label, part: i + 1, parts: parts, n: g.length, qs: g });
      });
    }
    var big = [], sm = [];
    DIFF.forEach(function (p) { var a = by[p[0]] || []; if (a.length >= 20) big.push([p[0], p[1], a]); else if (a.length) sm = sm.concat(a); });
    var oth = by.other || [];
    if (oth.length >= 20) big.push(['other', 'غير مصنف', oth]); else sm = sm.concat(oth);
    var total = (qs || []).length + ess.length;
    if (total < 20) { push('all', 'امتحان الدرس', (qs || []).concat(ess)); return out; }
    if (sm.length >= 20) big.push(['mixed', 'متنوع', sm]);
    else if (sm.length && big.length) { big.sort(function (a, b) { return b[2].length - a[2].length; }); big[0][2] = big[0][2].concat(sm); }
    else if (sm.length) big.push(['mixed', 'متنوع', sm]);
    big.forEach(function (g) { push(g[0], g[1], g[2]); });
    if (ess.length) {
      if (!out.length) { push('all', 'امتحان الدرس', ess); }
      else ess.forEach(function (q) { var t = out[0]; out.forEach(function (s) { if (s.qs.length < t.qs.length) t = s; }); t.qs.push(q); t.n = t.qs.length; });
    }
    if (out.length === 1 && out[0].label === 'متنوع') out[0].label = 'امتحان الدرس';
    if (out.length === 1 && out[0].label === 'غير مصنف') out[0].label = 'امتحان الورقة';
    return out;
  }
  function banksFor(sid, target, sec, ch) {
    sec = sec || 'past';
    function collect(bs) {
      var out = [], psg = {};
      bs.forEach(function (b) {
        if (!b) return;
        (b.passages || []).forEach(function (x) { if (x && x.id) psg[x.id] = x.text || ''; });
        (b.questions || []).forEach(function (q) { if (q && !q.text_unverified) out.push(q); });
      });
      out.forEach(function (q) { if (q.passage_id && psg[q.passage_id]) q._psg = psg[q.passage_id]; });
      return out;
    }
    var rows;
    if (String(target).indexOf('ch') === 0) {
      var ch = String(target).slice(2);
      rows = (IDX || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-') === 0 && String(x.chapter) === String(ch) && (x.section || 'past') === sec; });
    } else {
      rows = (IDX || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-') === 0 && String(x.lesson) === String(target) && (x.section || 'past') === sec; });
    }
    if (!rows.length) return Promise.resolve([]);
    if (!rows.length && ch) rows = (IDX || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-') === 0 && String(x.chapter) === String(ch) && (x.section || 'past') === sec; });
    return Promise.all(rows.map(function (x) {
      return fetch('exam/bank/' + x.file + '?v=' + BV, { cache: 'force-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    })).then(collect);
  }

  /* ============ 1) اختيارين على صفحة المادة ============ */
  EXI.pick = function (s) {
    var c = subjColor(s.id), m = mainEl(); if (!m) return; ready();
    var nL = 0; try { nL = (s.units || []).reduce(function (a, u) { return a + ((u.lessons || []).length); }, 0); } catch (e) { }
    m.innerHTML = headHTML(s.name, "st={};R()") +
      '<div class="expick" style="--c:' + c + '">' +
      '<button class="excard exprimary" onclick="st={s:\'' + s.id + '\',pane:\'study\'};R()">' +
      '<span class="exhead"><span class="exic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z"/><path d="M8 7h7M8 11h7"/></svg></span>' +
      '<b>الشرح والملخص</b></span><span class="exsub">فيديو · شرح · ملخص · مراجعة · أسئلة · إجابات</span>' +
      '<span class="exgo">' + num(nL) + ' درس</span></button>' +
      '<div class="expicklab">الامتحانات</div><div class="expair">' +
      '<button class="excard" onclick="st={s:\'' + s.id + '\',pane:\'exam\',sect:\'past\'};R()">' +
      '<span class="exhead"><span class="exic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M9 3h6a2 2 0 0 1 2 2h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1a2 2 0 0 1 2-2z"/><path d="M8.5 13l2 2 4-4.5"/></svg></span>' +
      '<b>السنوات الماضية والاسترشادي</b></span><span class="exsub">دور أول · دور ثاني · تجريبي · استرشادي · امتحان إلكتروني وملف PDF لكل درس · الصعوبة تقديرية من مراجعة أفكار الدروس</span>' +
      '<span class="exgo" id="exgoP">ادخل</span></button>' +
      '<button class="excard" onclick="st={s:\'' + s.id + '\',pane:\'exam\',sect:\'ext\'};R()">' +
      '<span class="exhead"><span class="exic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18.5" cy="18" r="2.5"/></svg></span>' +
      '<b>أسئلة وأفكار خارجية</b></span><span class="exsub">بنك الدرس وأسئلة من برّه الامتحانات · امتحان إلكتروني وملف PDF لكل درس</span>' +
      '<span class="exgo" id="exgoE">ادخل</span></button></div>' +
      '<button class="excard" onclick="st={s:\'' + s.id + '\',pane:\'ideas\',ch:1};R()">' +
      '<span class="exhead"><span class="exic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8 1 .8 1.6V17h5.4v-1.5c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3z"/></svg></span>' +
      '<b>الأفكار</b></span><span class="exsub">كل فكرة في الدرس وتحتها أسئلتها · من بنك الثانوية العامة</span>' +
      '<span class="exgo" id="exgoI">ادخل</span></button></div>';
    loadIndex().then(function (d) {
      function setN(id, sec) {
        var e = document.getElementById(id); if (!e) return;
        var rows = (d.idx || []).filter(function (x) { return String(x.file || '').indexOf(s.id + '-') === 0 && x.section === sec; });
        var n = 0; rows.forEach(function (x) { n += countOf(d, x); });
        if (rows.length) e.textContent = num(n) + ' سؤال';
      }
      setN('exgoP', 'past'); setN('exgoE', 'ext');
    });
    window.scrollTo(0, 0);
  };

  /* ============ 2) فهرس الأبواب ============ */
  function loadIndex() {
    if (IDX && MAP) return Promise.resolve({ idx: IDX, map: MAP });
    return Promise.all([
      fetch('exam/bank/index.json?v=' + BV, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch('exam/lessons.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
      fetch('exam/bank/counts.json?v=' + BV, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }),
      fetch('exam/figs/ph/opt/index.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    ]).then(function (a) { IDX = a[0] || []; MAP = a[1] || {}; CNT = a[2] || {}; OPT = a[3] || {}; return { idx: IDX, map: MAP, cnt: CNT, opt: OPT }; });
  }
  function curSec() { try { return (typeof st !== 'undefined' && st && st.sect) || 'past'; } catch (e) { return 'past'; } }
  /* مبدّل الواجهتين: المختار يبان فورًا بدل ما ترجع لصفحة المادة */
  function segHTML(sid, ch, sec) {
    var base = "st={s:'" + sid + "',pane:'exam'" + (ch ? ',ch:' + ch : '') + ",sect:'";
    return '<div class="exseg" style="--c:' + secColor(sec) + '">' +
      '<button data-sec="past" class="' + (sec === 'past' ? 'on' : '') + '" onclick="' + base + 'past' + "};R()\">السنوات الماضية والاسترشادي</button>" +
      '<button data-sec="ext" class="' + (sec === 'ext' ? 'on' : '') + '" onclick="' + base + 'ext' + "};R()\">أسئلة وأفكار خارجية</button></div>";
  }
  function secColor(sec) { return ACC; }
  function countOf(d, x) {
    var k = String(x.file || '').replace(/\.json$/, '');
    var c0 = (d && d.cnt && d.cnt[k]); if (typeof c0 === 'number') return c0; var c = (d && d.cnt && d.cnt[x.lesson]); if (typeof c === 'number') return c; return (x.count || 0); }

  EXI.index = function (s) {
    var c = subjColor(s.id), m = mainEl(); if (!m) return; ready();
    c = secColor(curSec());
    m.innerHTML = headHTML('امتحانات ' + s.name, "st={s:'" + s.id + "'};R()") + segHTML(s.id, null, curSec()) + '<div id="exbody"><div class="mut" style="padding:18px 4px">جارٍ التحميل…</div></div>';
    loadIndex().then(function (d) {
      var body = document.getElementById('exbody'); if (!body) return;
      var sec = curSec();
      var mine = (d.idx || []).filter(function (x) { return String(x.file || '').indexOf(s.id + '-') === 0 && (x.section || 'past') === sec; });
      if (!mine.length) {
        body.innerHTML = '<div class="exempty" style="--c:' + c + '"><div class="exeic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 3h6a2 2 0 0 1 2 2h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1a2 2 0 0 1 2-2z"/><path d="M8.5 13l2 2 4-4.5"/></svg></div>' +
          '<b>الامتحانات لسه بتتبني</b><p class="mut">بنك أسئلة ' + ESC(s.name) + ' مش جاهز لسه. الشرح والملخص كامل ومتاح من دلوقتي.</p>' +
          '<button class="exbtn" onclick="st={s:\'' + s.id + '\',pane:\'study\'};R()">افتح الشرح والملخص</button></div>';
        return;
      }
      var rows = mine.slice().sort(function (a, b) { return String(b.lesson || b.file || '').localeCompare(String(a.lesson || a.file || '')); });
      var tot = 0; rows.forEach(function (x) { tot += countOf(d, x); });
      var html = '<div class="exsum" style="--c:' + c + '"><b>' + arN(rows.length, PL.ex) + '</b><span>' + num(tot) + ' سؤال</span></div>' +
        (sec === 'past' ? '<div class="exrow exrowch" style="--c:' + c + '"><div class="exrb"><b>امتحان شامل</b>' +
        '<span class="mut">٣٠ سؤال من كل الأبواب بنسبة أسئلة كل باب · مؤقت وتصحيح فوري</span></div>' +
        '<div class="exacts"><button class="exbtn" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:1,exl:\'@@ALL\'};R()">ابدأ</button></div></div>' : '') ;
      var isLessonTree = rows.every(function (x) { return /^[a-z]+-\d+-\d+(-(past|ext))?$/.test(String(x.file || '').replace(/\.json$/, '')); });
      if (isLessonTree) {
        var byCh = {}, order = [];
        rows.forEach(function (x) { var k = String(x.chapter || '1'); if (!byCh[k]) { byCh[k] = []; order.push(k); } byCh[k].push(x); });
        order.sort(function (p1, p2) { return (+p1) - (+p2); });
        html = '<div class="exsum" style="--c:' + c + '"><b>' + arN(order.length, PL.ch) + '</b><span>' + num(tot) + ' سؤال</span></div>' +
          (sec === 'past' ? '<div class="exrow exrowch" style="--c:' + c + '"><div class="exrb"><b>امتحان شامل</b>' +
          '<span class="mut">٣٠ سؤال من كل الأبواب بنسبة أسئلة كل باب · مؤقت وتصحيح فوري</span></div>' +
          '<div class="exacts"><button class="exbtn" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:1,exl:\'@@ALL\'};R()">ابدأ</button></div></div>' : '');
        var UN = unitsOf(s.id);
        order.forEach(function (k) {
          var g = byCh[k], qn = 0; g.forEach(function (x) { qn += countOf(d, x); });
          var uu = UN[(+k) - 1], t = (uu && uu.t) || ('الباب ' + k);
          t = String(t).replace(/^الباب\s+\S+:\s*/, '');
          html += '<button class="exch" style="--c:' + c + '" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:' + k + ',sect:\'' + sec + '\'};R()">' +
            '<span class="exchn">' + num(k) + '</span>' +
            '<span class="exchb"><b>' + ESC(t) + '</b>' +
            '<span class="mut">' + arN(g.length, PL.ls) + ' · ' + num(qn) + ' سؤال</span></span>' +
            '<span class="exchev"><svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></span></button>';
        });
      } else {
      rows.forEach(function (x, i) {
        var n = countOf(d, x);
        var t = String(x.title || x.lesson || '').replace(/\s*\((أحياء|جيولوجيا|علمى|علمي|أدبى|أدبي)\)\s*/g, ' ').trim();
        html += '<button class="exch" style="--c:' + c + '" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:' + (x.chapter != null ? x.chapter : (i + 1)) + ',sect:\'' + sec + '\',exl:\'' + ESC(x.lesson) + '\'};R()">' +
          '<span class="exchn">' + num(i + 1) + '</span>' +
          '<span class="exchb"><b>' + ESC(t) + '</b>' +
          '<span class="mut">' + num(n) + ' سؤال</span></span>' +
          '<span class="exchev"><svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></span></button>';
      });
      }
      body.innerHTML = html;
      var has = { past: false, ext: false };
      (d.idx || []).forEach(function (x) { if (String(x.file || '').indexOf(s.id + '-') === 0) has[x.section || 'past'] = true; });
      var sg = document.querySelector('.exseg');
      if (sg) { ['past', 'ext'].forEach(function (k) { var b = sg.querySelector('[data-sec="' + k + '"]'); if (b && !has[k]) b.style.display = 'none'; }); }
      hideMissingPdf();
    });
  };

  /* ============ 3) دروس الباب: امتحان إلكتروني + PDF ============ */
  EXI.chapter = function (s, ch) {
    var c = subjColor(s.id), m = mainEl(); if (!m) return; ready();
    m.innerHTML = headHTML('الباب ' + num(ch), "st={s:'" + s.id + "',pane:'exam',sect:'" + curSec() + "'};R()") + segHTML(s.id, ch, curSec()) + '<div id="exbody"><div class="mut" style="padding:18px 4px">جارٍ التحميل…</div></div>';
    loadIndex().then(function (d) {
      var body = document.getElementById('exbody'); if (!body) return;
      var sec = curSec(), cc = secColor(sec);
      var arr = (d.idx || []).filter(function (x) { return String(x.file || '').indexOf(s.id + '-') === 0 && String(x.chapter) === String(ch) && (x.section || 'past') === sec; });
      var units = unitsOf(s.id), t = (arr.length === 1 && arr[0].title && String(arr[0].lesson || '').indexOf(s.id + '-') === 0) ? arr[0].title : ((units[ch - 1] && units[ch - 1].t) || ('الباب ' + ch));
      if (!arr.length) { body.innerHTML = '<div class="exempty" style="--c:' + c + '"><b>مفيش امتحانات في الباب ده لسه</b><p class="mut">هيتضاف قريب.</p></div>'; return; }
      var chN = 0; arr.forEach(function (x) { chN += countOf(d, x); });
      c = cc;
      var html = '<div class="exsum" style="--c:' + c + '"><b>' + ESC(t.replace(/^الباب\s+\S+:\s*/, '')) + '</b><span>' + arN(arr.length, PL.ls) + '</span><span>' + num(chN) + ' سؤال</span></div>' +
        '<div class="exrow exrowch" style="--c:' + c + '"><div class="exrb"><b>الباب كامل</b>' +
        '<span class="mut">امتحان شامل على كل دروس الباب · ' + num(chN) + ' سؤال</span></div>' +
        '<div class="exacts"><button class="exbtn" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:' + ch + ',sect:\'' + sec + '\',exl:\'ch' + ch + '\'};R()">امتحان الباب</button></div></div>';
      html += arr.map(function (x) {
        var n = countOf(d, x);
        if (!n) {
          return '<div class="exrow exrowzero" style="--c:' + c + '"><div class="exrb"><b>' + ESC(x.title || x.lesson) + '</b>' +
            '<span class="mut">' + (sec === 'ext' ? 'مفيش أسئلة خارجية للدرس ده' : 'مفيش أسئلة سنوات سابقة للدرس ده') +
            ' · الدرس <span dir="ltr" style="display:inline-block">' + ESC(x.lesson) + '</span></span></div>' +
            '<div class="exacts"><span class="exghost exdis">مفيش أسئلة</span></div></div>';
        }
        return '<div class="exrow" style="--c:' + c + '"><div class="exrb"><b>' + ESC(x.title || x.lesson) + '</b>' +
          '<span class="mut">' + num(n) + ' سؤال · الدرس <span dir="ltr" style="display:inline-block">' + ESC(x.lesson) + '</span></span></div>' +
          '<div class="exacts">' +
          '<button class="exbtn" onclick="st={s:\'' + s.id + '\',pane:\'exam\',ch:' + ch + ',sect:\'' + sec + '\',exl:\'' + ESC(x.lesson) + '\'};R()">امتحان إلكتروني</button>' +
          '<a class="exghost expdf" href="exam/pdf/' + ESC(s.id) + '-' + ESC(x.lesson) + '-' + ESC(sec) + '.pdf" target="_blank" rel="noopener">ملف الامتحان PDF</a>' +
          '</div></div>';
      }).join('');
      body.innerHTML = html;
      var has = { past: false, ext: false };
      (d.idx || []).forEach(function (x) { if (String(x.file || '').indexOf(s.id + '-') === 0) has[x.section || 'past'] = true; });
      var sg = document.querySelector('.exseg');
      if (sg) { ['past', 'ext'].forEach(function (k) { var b = sg.querySelector('[data-sec="' + k + '"]'); if (b && !has[k]) b.style.display = 'none'; }); }
      hideMissingPdf();
    });
  };

  /* ============ 4) اختيار الامتحان (بالصعوبة) ثم تشغيله ============ */
  function srclab(q) {
    try { var p = ((q.source || {}).parts || [])[0] || {}; return num(p.label || ''); } catch (e) { return ''; }
  }
  function mapQ(q) {
    if (q && q.type === 'essay') return { id: q.id, idea: q.idea_id || '', q: q.question || '', o: [], a: -1, why: q.answer_model || q.explanation || '', fig: q.figure || '', diff: q.diff || '', lo: false, src: srclab(q), essay: true, psg: q._psg || '' };
    var img = (OPT && OPT[q.id]) || null;
    var opts = (q.options || []).map(function (o) { return (o && (o.t != null ? o.t : o)) || ''; });
    var a = (typeof q.answer === 'string' && LET[q.answer] != null) ? LET[q.answer] : (typeof q.answer === 'number' ? q.answer : -1);
    if (img && img.o && img.o.length === 4) {
      opts = img.o.map(function (p) { return '@@' + p; });
      if (typeof img.a === 'number' && img.a >= 0) a = img.a;
      return { id: q.id, idea: q.idea_id || '', q: q.question || '', o: opts, a: a, why: q.explanation || '', fig: q.figure || '', diff: q.diff || '', lo: false, src: srclab(q), tr: q.type === 'translation', dir: q.direction || '' };
    }
    return { id: q.id, idea: q.idea_id || '', q: q.question || '', o: opts, a: a, why: q.explanation || '', fig: q.figure || '', diff: q.diff || '', lo: letterOnly(q), src: srclab(q), psg: q._psg || '', tr: q.type === 'translation', dir: q.direction || '', noKey: (q.answer == null || q.answer === '') };
  }
  function optHTML(txt) {
    if (String(txt).indexOf('@@') === 0) return '<img class="exoimg" src="exam/' + ESC(String(txt).slice(2)) + '" alt="لوحة" loading="lazy">';
    return MTH2(txt);
  }
  var SETS = {};
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sampleChapter(pool, want) {
    var by = { easy: [], medium: [], hard: [], other: [] };
    pool.forEach(function (q) { by[diffOf(q)].push(q); });
    ['easy', 'medium', 'hard', 'other'].forEach(function (k) { by[k] = shuffle(by[k]); });
    var n = pool.length, picked = [];
    ['easy', 'medium', 'hard', 'other'].forEach(function (k) {
      var q = Math.round(want * by[k].length / n);
      while (q-- > 0 && by[k].length) picked.push(by[k].shift());
    });
    while (picked.length < want) {
      var k = ['easy', 'medium', 'hard', 'other'].filter(function (x) { return by[x].length; })
        .sort(function (a, b) { return by[b].length - by[a].length; })[0];
      if (!k) break;
      picked.push(by[k].shift());
    }
    return picked.slice(0, want);
  }
  function allBanks(sid) {
    var rows = (IDX || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-') === 0; });
    return Promise.all(rows.map(function (x) {
      return fetch('exam/bank/' + x.file + '?v=' + BV, { cache: 'force-cache' })
        .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (b) { return b ? { ch: String(x.chapter || '1'), qs: (b.questions || []) } : null; });
    }));
  }
  function pickAll(banks, N) {
    var perCh = {};
    banks.forEach(function (b) {
      if (!b) return;
      var good = (b.qs || []).filter(function (q) { return q && q.type !== 'essay' && !q.off_syllabus && !q.text_unverified; });
      if (good.length) perCh[b.ch] = (perCh[b.ch] || []).concat(good);
    });
    var chs = Object.keys(perCh), tot = 0;
    chs.forEach(function (k) { tot += perCh[k].length; });
    if (!tot) return [];
    var quotas = chs.map(function (k) { return N * perCh[k].length / tot; });
    var base = quotas.map(Math.floor), sum = base.reduce(function (a, b) { return a + b; }, 0);
    var ord = quotas.map(function (q, i) { return { i: i, r: q - Math.floor(q) }; }).sort(function (a, b) { return b.r - a.r; });
    for (var z = 0; sum < N && ord.length; z++, sum++) base[ord[z % ord.length].i]++;
    var out = [], seen = {};
    chs.forEach(function (k, i) {
      sampleChapter(perCh[k], base[i]).forEach(function (q) { if (!seen[q.id]) { seen[q.id] = 1; out.push(q); } });
    });
    if (out.length < N) {
      var rest = [];
      chs.forEach(function (k) { perCh[k].forEach(function (q) { if (!seen[q.id]) rest.push(q); }); });
      shuffle(rest).forEach(function (q) { if (out.length < N && !seen[q.id]) { seen[q.id] = 1; out.push(q); } });
    }
    return shuffle(out).slice(0, N);
  }
  var shT0 = 0, shTimer = 0;
  EXI.open = function (sid, target, ch, key) {
    var m = mainEl(); if (!m) return;
    if (!key) m.innerHTML = headHTML('اختر الامتحان', "st={s:'" + sid + "',pane:'exam',ch:" + (ch || 1) + "};R()") + '<div id="exbody"><div class="mut" style="padding:18px 4px">جارٍ التحميل…</div></div>';
    if (String(target) === '@@ALL') {
      if (!key) m.innerHTML = headHTML('امتحان شامل', "st={s:'" + sid + "',pane:'exam'};R()") + '<div id="exbody"><div class="mut" style="padding:18px 4px">بنجهز الامتحان…</div></div>';
      loadIndex().then(function () {
        return allBanks(sid).then(function (banks) {
          var qs = pickAll(banks, 30);
          if (!qs.length) { var b = document.getElementById('exbody'); if (b) b.innerHTML = '<div class="warn">مفيش أسئلة كفاية للامتحان الشامل.</div>'; return; }
          EXI.start(sid, '@@ALL', { k: 'all', d: 'all', label: 'امتحان شامل', part: 1, parts: 1, n: qs.length, qs: qs }, 1);
        });
      });
      return;
    }
    loadIndex().then(function () {
      return banksFor(sid, target, curSec(), ch).then(function (qs) {
        var vis = qs.filter(function (q) { return !q.off_syllabus; });
        var sets = mkSets(vis);
        SETS[target] = sets;
        if (key) {
          var one = sets.filter(function (x) { return x.k === key; })[0];
          if (!one) { var b = document.getElementById('exbody'); if (b) b.innerHTML = '<div class="warn">الامتحان ده مش موجود.</div>'; return; }
          return EXI.start(sid, target, one, ch);
        }
        EXI.sets(sid, target, ch, sets, vis.length);
      });
    });
  };
  EXI.sets = function (sid, target, ch, sets, total) {
    var c = subjColor(sid), body = document.getElementById('exbody'); if (!body) return;
    var isCh = String(target).indexOf('ch') === 0;
    var _ptt = paperTitleOf(target, sid);
    var head = '<div class="exsum" style="--c:' + c + '"><b>' + (isCh ? ('الباب كامل · الباب ' + num(String(target).slice(2))) : (_ptt ? ESC(_ptt) : ('الدرس ' + ESC(target)))) + '</b>' +
      '<span>' + num(total) + ' سؤال</span><span>' + arN(sets.length, PL.ex) + '</span></div>';
    var rows = sets.map(function (st) {
      var lab = (((st.label === 'غير مصنف' || !st.label) && _ptt) ? _ptt : st.label) + (st.parts > 1 ? (' · الجزء ' + num(st.part)) : '');
      var chip = '<span class="exd ' + ({ easy: 'e', medium: 'm', hard: 'h' }[st.d] || 'o') + '">' + ESC(lab) + '</span>';
      return '<div class="exrow exrowset" style="--c:' + c + '"><div class="exrb">' + chip +
        '<span class="mut">' + num(st.n) + ' سؤال</span></div>' +
        '<div class="exacts"><button class="exbtn" onclick="st={s:\'' + sid + '\',pane:\'exam\',sect:\'' + curSec() + '\',ch:' + (ch || 1) + ',exl:\'' + ESC(target) + '\',exk:\'' + st.k + '\'};R()">ابدأ</button></div></div>';
    }).join('');
    var pdf = (!isCh) ? '<div class="exrow exrowset" style="--c:' + c + '"><div class="exrb"><b>ملف الامتحان PDF</b><span class="mut">' + ((sid === 'ar' || sid === 'en') ? 'كل أسئلة الورقة زي ما هي في المصدر' : 'كل أسئلة الدرس + مفتاح الإجابة') + '</span></div>' +
      '<div class="exacts"><a class="exghost expdf" href="exam/pdf/' + ESC(sid) + '-' + ESC(target) + '-' + ESC(curSec()) + '.pdf" target="_blank" rel="noopener">افتح الـPDF</a></div></div>' : '';
    body.innerHTML = head + rows + pdf;
    hideMissingPdf();
    window.scrollTo(0, 0);
  };
  /* ===== خانة الأفكار: كل فكرة وتحتها أسئلتها ===== */
  EXI.ideas = function (s, ch) {
    var m = mainEl(); if (!m) return; ready();
    var sid = s.id;
    m.innerHTML = headHTML('الأفكار', "st={s:'" + sid + "',pane:'exam',ch:" + (ch || 1) + ",sect:'past'};R()") +
      '<div id="exbody"><div class="mut" style="padding:18px 4px">جارٍ التحميل…</div></div>';
    loadIndex().then(function (d) {
      var rows = (d.idx || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-') === 0; });
      var byLes = {}, order = [];
      rows.forEach(function (x) {
        var l = x.lesson; if (l == null) return;
        if (ch && String(x.chapter) !== String(ch)) return;
        if (!byLes[l]) { byLes[l] = { title: x.title || '', rows: [] }; order.push(l); }
        byLes[l].rows.push(x);
      });
      var jobs = order.map(function (l) {
        return Promise.all([
          fetch('exam/ideas/' + sid + '-' + l + '.json?v=' + BV, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
          Promise.all(byLes[l].rows.map(function (x) {
            return fetch('exam/bank/' + x.file + '?v=' + BV, { cache: 'force-cache' })
              .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
          }))
        ]).then(function (a) {
          var ideas = a[0] || [], banks = a[1] || [], cnt = {}, qsBy = {};
          banks.forEach(function (b) {
            ((b && b.questions) || []).forEach(function (q) {
              var i = q.idea_id; if (!i) return;
              cnt[i] = (cnt[i] || 0) + 1; (qsBy[i] = qsBy[i] || []).push(q);
            });
          });
          return { lesson: l, title: byLes[l].title, ideas: ideas, cnt: cnt, qsBy: qsBy };
        });
      });
      return Promise.all(jobs).then(function (les) {
        var html = '', tot = 0, totIdeas = 0;
        les.forEach(function (L) {
          var shown = L.ideas.filter(function (x) { return L.cnt[x.idea_id]; });
          var qn = 0; Object.keys(L.cnt).forEach(function (k) { qn += L.cnt[k]; });
          if (!shown.length) return;
          tot += qn; totIdeas += shown.length;
          html += '<div class="exrow" style="--c:#6B2D8C"><div class="exrb"><b>' + ESC(L.title) + '</b>' +
            '<span class="mut">' + num(shown.length) + ' أفكار · ' + num(qn) + ' سؤال · الدرس ' + ESC(L.lesson) + '</span></div></div>';
          shown.forEach(function (x) {
            var n = L.cnt[x.idea_id] || 0;
            html += '<div class="exrow"><div class="exrb"><b>' + ESC(x.title || '') + '</b>' +
              '<span class="mut">' + num(n) + ' سؤال' + (x.page ? ' · الشرح صفحة ' + num(x.page) : '') + '</span></div>' +
              '<div class="exacts"><button class="exbtn" onclick="EXI.ideaRun(\'' + sid + '\',\'' + ESC(L.lesson) + '\',\'' + ESC(x.idea_id) + '\',\'' + ESC(String(x.title || '').replace(/'/g, ' ')) + '\')">افتح الأسئلة</button></div></div>';
          });
        });
        var body = document.getElementById('exbody');
        if (!body) return;
        body.innerHTML = html ? ('<div class="mut" style="padding:6px 4px 10px">' + num(totIdeas) + ' فكرة · ' + num(tot) + ' سؤال مربوطة بأفكارها</div>' + html)
          : '<div class="warn">مفيش أفكار مربوطة بأسئلة في الباب ده لسه.</div>';
      });
    });
  };
  EXI.ideaRun = function (sid, lesson, ideaId, title) {
    var ch = 1; try { ch = (typeof st !== 'undefined' && st && st.ch) || 1; } catch (e) { }
    loadIndex().then(function (d) {
      var rows = (d.idx || []).filter(function (x) { return String(x.file || '').indexOf(sid + '-' + lesson + '-') === 0; });
      return Promise.all(rows.map(function (x) {
        return fetch('exam/bank/' + x.file + '?v=' + BV, { cache: 'force-cache' })
          .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
      })).then(function (banks) {
        var qs = [];
        banks.forEach(function (b) { ((b && b.questions) || []).forEach(function (q) { if (q.idea_id === ideaId) qs.push(q); }); });
        var m2 = mainEl();
        if (!qs.length) { if (m2) m2.innerHTML = '<div class="warn">مفيش أسئلة على الفكرة دي.</div>'; return; }
        ensureIdeasInapp(qs.map(function (q) { return { idea: q.idea_id, lessonKey: lesson }; })).then(function () {
          EXI.start(sid, lesson, { k: 'idea', d: 'all', label: (title || ideaId), part: 1, parts: 1, n: qs.length, qs: qs }, ch);
        });
      });
    });
  };
  /* ===== أفكار الدرس: بلوك المفهوم تحت السؤال ===== */
  var IDF = {}, IDM = {};
  function ideaStemOf(ideaId, sid) {
    var p = String(ideaId || '').split('-');
    if (p.length < 2) return '';
    var lk = p.slice(0, -1).join('-');
    return lk.indexOf(sid + '-') === 0 ? lk : sid + '-' + lk;
  }
  function loadIdeaFile(stem) {
    if (!stem) return Promise.resolve(false);
    if (IDF[stem]) return IDF[stem];
    IDF[stem] = fetch('exam/ideas/' + stem + '.json?v=' + BV, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (a) { (a || []).forEach(function (x) { if (x && x.idea_id) IDM[x.idea_id] = x; }); return true; })
      .catch(function () { return false; });
    return IDF[stem];
  }
  function curSid() { try { return (typeof st !== 'undefined' && st && st.s) ? st.s : 'ph'; } catch (e) { return 'ph'; } }
  function ensureIdeasInapp(qs) {
    var sid = curSid(), stems = {};
    qs.forEach(function (x) {
      if (x.lessonKey) stems[(sid === 'ph' ? '' : sid + '-') + x.lessonKey] = 1;
      if (x.idea) { var s2 = ideaStemOf(x.idea, sid); if (s2) stems[s2] = 1; }
    });
    return Promise.all(Object.keys(stems).map(loadIdeaFile));
  }
  function ideaHTML(q) {
    var it = (q && q.idea) ? IDM[q.idea] : null;
    if (!it) return '';
    var sid = curSid(), lk = (sid === 'ph' ? q.lessonKey : sid + '-' + q.lessonKey);
    var lm = (MAP || {})[lk] || {};
    var pdf = it.pdf || lm.pdf || '', pg = +it.page || 0, link = '';
    if (pdf && pg) link = '<a class="ibl" href="' + ESC(pdf) + '#page=' + pg + '" target="_blank" rel="noopener">الشرح صفحة ' + pg + '</a>';
    else if (pdf) link = '<a class="ibl" href="' + ESC(pdf) + '" target="_blank" rel="noopener">الشرح</a>';
    return '<div class="ideablk"><div class="ibt">' + ESC(it.title || '') + '</div>' + link + '</div>';
  }
  EXI.start = function (sid, target, set, ch) {
    var m = mainEl(); if (!m) return;
    try { document.body.style.setProperty('--acc', ACC); } catch (e) { }
    lessonNow = target; var _pt = paperTitleOf(target, sid); paperTitle = _pt; var _lb = String(set.label || ''); lessonTag = (_lb === '' || _lb === 'غير مصنف')   ? (_pt || _lb)   : (_lb + (set.parts > 1 ? (' · ج' + set.part) : '')); qi = 0; ans = {};
    document.body.classList.add('v2q'); document.body.classList.remove('v2les', 'v2chap', 'v2unit');
    Q = (set.qs || []).map(mapQ);
    if (String(target) === '@@ALL') { shT0 = Date.now(); } else { shT0 = 0; }
    if (!Q.length) { m.innerHTML = '<div class="warn">الامتحان ده فاضي.</div>'; return; }
    Q.forEach(function (x) { x.lessonKey = target; });
    ensureIdeasInapp(Q).then(function () { EXI.quiz(); }, function () { EXI.quiz(); });
  };
  var lessonTag = '', paperTitle = '';
  function qtHTML(t) {
    t = String(t || '');
    var ltr = !/[\u0600-\u06FF]/.test(t);
    if (ltr) return '<div class="v2qt" dir="ltr" style="text-align:left;unicode-bidi:isolate">' + ESC(t) + '</div>';
    return '<div class="v2qt">' + fmtQ(t) + '</div>';
  }
  function hideMissingPdf() {
    [].slice.call(document.querySelectorAll('a.expdf')).forEach(function (a) {
      var u = a.getAttribute('href');
      fetch(u, { method: 'HEAD' }).then(function (r) {
        if (!r.ok) { var b = a.closest ? a.closest('.exrow') : null; if (b) b.style.display = 'none'; else a.style.display = 'none'; }
      }).catch(function () { });
    });
  }
  function paperTitleOf(target, sid) {
    var t = '';
    try {
      (IDX || []).forEach(function (r) {
        if (t) return;
        var key = String(r.file || '').replace(/\.json$/, '');
        var sub = !sid || String(r.subject || '') === String(sid) || String(r.file || '').indexOf(String(sid) + '-') === 0;
        if (!sub) return;
        if (key === String(target) || String(r.lesson) === String(target)) t = String(r.title || '');
      });
      if (!t) (IDX || []).forEach(function (r) {
        if (t) return;
        var sub = !sid || String(r.subject || '') === String(sid) || String(r.file || '').indexOf(String(sid) + '-') === 0;
        if (sub && String(target).indexOf(String(r.lesson || '@@')) >= 0) t = String(r.title || '');
      });
    } catch (e) { }
    return t;
  }
  function figV(p) { p = String(p || ''); return p.indexOf('?') < 0 ? p + '?v=' + BV : p; }
  function LB(x) { x = String(x || ''); return x.indexOf('امتحان') === 0 ? x : 'امتحان ' + x; }
  function nl2br(t) { return String(t || '').split('\n').map(function (x) { return MTH2(x); }).join('<br>'); }
  var QMARK = /^(ما|أي|أى|عند|ادرس|حدد|رتب|قارن|اذكر|علل|فسر|توقع|أثبت|ماذا|اختر|أكمل|اكتب|بم|كيف|لماذا|استنتج|أوجد|احسب|بين|وضح|صنف|سمِّ|سمى)\b/;
  function splitTail(txt) {
    var m = txt.match(/^([\s\S]*?[.؟])\s+([\s\S]+)$/);
    if (m && QMARK.test(m[2].trim()) && m[2].trim().length > 15) return [m[1].trim(), m[2].trim()];
    return [txt, ''];
  }
  function tabHTML(rows) {
    var h = '<table class="exqtab"><tbody>';
    rows.forEach(function (r) {
      if (r.length >= 2) h += '<tr><th>' + MTH2(r[0]) + '</th><td>' + MTH2(r[1]) + '</td></tr>';
      else h += '<tr><td colspan="2">' + MTH2(r[0] || '') + '</td></tr>';
    });
    return h + '</tbody></table>';
  }
  function fmtQ(t) {
    t = String(t || '');
    if ((t.match(/•/g) || []).length >= 2) {
      var parts = t.split(/\s*•\s*/), head = parts.shift();
      var segs = parts.filter(function (x) { return x.trim(); });
      if (segs.length >= 2) {
        var rows = [], tail = '';
        segs.forEach(function (r) { var i = r.indexOf(':'); rows.push(i > 0 ? [r.slice(0, i).trim(), r.slice(i + 1).trim()] : [r.trim()]); });
        var last = rows[rows.length - 1];
        if (last.length >= 2) { var sp = splitTail(last[1]); last[1] = sp[0]; tail = sp[1]; }
        else if (last.length === 1) { var sp2 = splitTail(last[0]); last[0] = sp2[0]; tail = sp2[1]; }
        return nl2br(head) + tabHTML(rows) + (tail ? '<div class="exqtail">' + MTH2(tail) + '</div>' : '');
      }
    }
    var re = /([^:،•\n]{2,70}?)\s*:\s*((?:[\d\u0660-\u0669][^،•:\n]*?)(?:\s*،\s*[\d\u0660-\u0669][^،•:\n]*?)+)/g, ms = [], m;
    while ((m = re.exec(t)) !== null) ms.push({ i: m.index, e: re.lastIndex, l: m[1].trim(), v: m[2].split(/\s*،\s*/).map(function (x) { return x.trim(); }) });
    if (ms.length >= 2) {
      var n = Math.min.apply(null, ms.map(function (x) { return x.v.length; }));
      if (n >= 3) {
        var rows2 = [ms.map(function (x) { return x.l; })];
        for (var j = 0; j < n; j++) rows2.push(ms.map(function (x) { return x.v[j]; }));
        var rest = t;
        for (var k = ms.length - 1; k >= 0; k--) rest = rest.slice(0, ms[k].i) + rest.slice(ms[k].e);
        rest = rest.replace(/\s{2,}/g, ' ').replace(/^[\s:،]+|[\s:،]+$/g, '');
        return nl2br(rest) + tabHTML(rows2);
      }
    }
    return nl2br(t);
  }

  EXI.quiz = function () {
    var m = mainEl(); if (!m) return;
    var q = Q[qi]; if (!q) return EXI.result();
    var answered = ans[qi];
    var pct = (100 * (qi + 1) / Q.length).toFixed(2);
    var tags = '<span class="v2tag" style="background:#F2F4F7;color:#475467">' + ESC(LB(lessonTag || lessonNow)) + '</span>';
    var _lab = String(lessonTag || lessonNow || '');
    if (_lab.indexOf('سهل') < 0 && _lab.indexOf('متوسط') < 0 && _lab.indexOf('صعب') < 0) {
      if (q.diff === 'easy') tags += '<span class="exd e">سهل</span>';
      else if (q.diff === 'medium') tags += '<span class="exd m">متوسط</span>';
      else if (q.diff === 'hard') tags += '<span class="exd h">صعب</span>';
    }
    if (q.tr) tags += '<span class="exd" style="background:#EEF2FF;color:#4338CA">' + (q.dir === 'ar-en' ? 'ترجمة: عربي \u2190 إنجليزي' : 'ترجمة: إنجليزي \u2190 عربي') + '</span>';
    var isEssay = !!q.essay;
    var psg = q.psg ? '<details class="expsg" open><summary>القطعة</summary><div class="expsgtx">' + nl2br(q.psg) + '</div></details>' : '';
    var opts = isEssay ? '<div class="exessay">سؤال مقالي: اكتب إجابتك هنا أو في ورقة خارجية. الإجابة النموذجية هتظهر في ورقة النتيجة تحت «أسئلة مقالية — راجعها بنفسك».</div><textarea class="exta" rows="7" placeholder="اكتب إجابتك..."></textarea>' : q.o.map(function (o, j) {
      var cls = 'v2opt', mark = '';
      if (answered != null) {
        if (q.noKey) { if (j === answered) cls += ' sel'; }
        else if (j === q.a) { cls += ' ok'; mark = '<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M5 13l4.5 4.5L19 7"/></svg>'; }
        else if (j === answered) { cls += ' no'; mark = '<svg width="12" height="12" viewBox="0 0 24 24" stroke="#fff" stroke-width="3.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg>'; }
      }
      var L = ['أ', 'ب', 'ج', 'د'][j] || '';
      return '<button class="' + cls + '" ' + (answered != null ? 'disabled' : '') + ' onclick="EXI.answer(' + j + ')"><span class="rd">' + mark + '</span><span class="exl">' + L + '</span><span class="ext">' + optHTML(o) + '</span></button>';
    }).join('');
    var why = '';
    if (answered != null && q.noKey) why = '<div class="exsaved">اتسجل جوابك. السؤال ده مالوش مفتاح إجابة، فمفيش تصحيح آلي.</div>';
    else if (answered != null && !isEssay) {
      var ok = answered === q.a, corr = q.a >= 0 ? ('الإجابة الصحيحة: ' + q.o[q.a]) : '';
      why = '<div class="v2why"><h3 class="' + (ok ? '' : 'bad') + '">' + (ok ? 'برافو عليك!' : 'مش المرة دي') + '</h3><p>' + MTH2(q.why || corr) + '</p></div>';
    }
    var wide = /^(bi|geo)-/.test(String(lessonNow || ''));
    var fig = q.fig ? '<img class="exfig' + (q.lo ? ' exfigfull' : '') + (wide ? ' exfigwide' : '') + '" onload="if(this.naturalWidth&&this.naturalWidth<200)this.classList.add(\'exfigsm\')" src="' + ESC(figV(q.fig.indexOf('exam/') === 0 ? q.fig : 'exam/' + q.fig)) + '" alt="شكل السؤال" loading="lazy">' : '';
    var hint = (q.lo && q.fig) ? '<div class="exhint">اختر اللوحة الصحيحة من الشكل</div>' : '';
    m.innerHTML = '<div class="v2qhead"><button class="v2qx" aria-label="إغلاق" onclick="EXI.close()"><svg width="14" height="14" viewBox="0 0 24 24" stroke="#6B6F80" stroke-width="2.4" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="v2qbar"><i style="width:' + pct + '%"></i></div>' + (shT0 ? '<div class="v2qcount" id="shtmr" style="margin-inline-end:10px;font-variant-numeric:tabular-nums">00:00</div>' : '') + '<div class="v2qcount">' + ESC((qi + 1) + ' / ' + Q.length) + '</div></div>' +
      '<div class="v2tags">' + tags + '</div>' +
      psg + qtHTML(q.q) + (q.src ? '<div class="exsrc">المصدر: ' + ESC(q.src) + '</div>' : '') + fig + opts + hint + why + ideaHTML(q) +
      '<button class="v2next" ' + ((answered == null && !isEssay) ? 'disabled' : '') + ' onclick="EXI.next()">' + (qi + 1 < Q.length ? 'السؤال اللي بعده' : 'شوف النتيجة') + '</button>';
    window.scrollTo(0, 0);
    if (shT0) {
      clearInterval(shTimer);
      shTimer = setInterval(function () {
        var el = document.getElementById('shtmr'); if (!el || !shT0) { clearInterval(shTimer); return; }
        var t = Math.floor((Date.now() - shT0) / 1000), mm = Math.floor(t / 60), ss = t % 60;
        el.textContent = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
      }, 1000);
    }
  };

  EXI.answer = function (j) {
    if (ans[qi] != null) return;
    ans[qi] = j;
    try {
      var T = NBx.tools() || {}; T.practice = T.practice || { seen: 0, correct: 0, wrong: 0 };
      T.practice.seen++; if (Q[qi].noKey) { } else if (j === Q[qi].a) T.practice.correct++; else T.practice.wrong++;
      NBx.saveTools(T);
    } catch (e) { }
    EXI.quiz();
  };
  EXI.next = function () { if (qi + 1 < Q.length) { qi++; EXI.quiz(); } else EXI.result(); };
  function exitExam(withSets) {
    document.body.classList.remove('v2q');
    if (shTimer) { clearInterval(shTimer); shTimer = 0; }
    shT0 = 0;
    var sid = (window.st && st.s) || 'ph';
    if (String(lessonNow) === '@@ALL') { go({ s: sid, pane: 'exam' }); return; }
    var dest = { s: sid, pane: 'exam', ch: (lessonNow || '1-1').split('-')[0] };
    if (withSets) dest.exl = lessonNow;
    go(dest);
  }
  EXI.close = function () { exitExam(false); };
  EXI.backSets = function () { exitExam(true); };

  EXI.result = function () {
    var m = mainEl(); if (!m) return;
    var right = 0, wrongList = [], rightList = [], essays = [], noKeyList = [], mcqN = 0;
    Q.forEach(function (q, i) {
      if (q.essay) { essays.push([i, q]); return; }
      if (q.noKey) { noKeyList.push([i, q]); return; }
      mcqN++; if (ans[i] === q.a) { right++; rightList.push([i, q]); } else wrongList.push([i, q]);
    });
    var pc = mcqN ? Math.round(100 * right / mcqN) : 0;
    var rate = pc >= 85 ? 'ممتاز' : pc >= 70 ? 'كويس' : pc >= 50 ? 'محتاج مراجعة' : 'ابدأ من الشرح';
    var answeredN = 0; Q.forEach(function (q, i) { if (ans[i] != null) answeredN++; });
    var card;
    if (!mcqN && noKeyList.length) {
      card = '<div class="v2rcard"><div class="v2rrate">' + num(answeredN) + ' / ' + num(Q.length) + '</div>' +
        '<div class="v2rsum">جاوبت ' + num(answeredN) + ' من ' + num(Q.length) + ' سؤال · البنك ده من غير مفتاح إجابة، فمفيش نسبة صح</div>' +
        '<div class="v2rtags"><span class="v2rtag">اتجاوب ' + num(answeredN) + '</span><span class="v2rtag">فاضي ' + num(Q.length - answeredN) + '</span>' + (essays.length ? '<span class="v2rtag">مقالي ' + num(essays.length) + '</span>' : '') + '</div></div>';
    } else {
      card = '<div class="v2rcard"><div class="v2rrate">' + num(pc) + '٪</div><div class="v2rsum">' + num(right) + ' صح من ' + num(mcqN) + ' · ' + ESC(rate) + '</div>' +
        '<div class="v2rtags"><span class="v2rtag">صح ' + num(right) + '</span><span class="v2rtag">غلط ' + num(mcqN - right) + '</span>' + (essays.length ? '<span class="v2rtag">مقالي ' + num(essays.length) + '</span>' : '') + (noKeyList.length ? '<span class="v2rtag">بدون مفتاح إجابة ' + num(noKeyList.length) + '</span>' : '') + '</div></div>';
    }
    var _sid0 = ''; try { _sid0 = (typeof st !== 'undefined' && st && st.s) || (window.st && window.st.s) || ''; } catch (e) { } var _NM = { ph: 'الفيزياء', ch: 'الكيمياء', bi: 'الأحياء', ar: 'اللغة العربية', en: 'اللغة الإنجليزية', geo: 'الجيولوجيا' }; var _nm = _NM[_sid0] || ''; try { ((window.ALL_SUBJ ? ALL_SUBJ() : []) || []).forEach(function (x) { if (x && x.id === _sid0 && x.name) _nm = String(x.name); }); } catch (e) { }
    var _ttl = (String(lessonNow) === '@@ALL') ? ('امتحان شامل' + (_nm ? (' · ' + _nm) : '')) : LB(paperTitle || lessonNow);
    var html = '<div class="v2rhead"><div class="v2rhi">نتيجة الامتحان</div><div class="v2rhs">' + ESC(_ttl) + ' · ' + num(Q.length) + ' سؤال</div></div>' + card;
    function block(list, title) {
      if (!list.length) return '';
      return '<div class="v2rhead" style="margin-top:16px"><div class="v2rhi">' + title + '</div></div>' + list.map(function (it) {
        var i = it[0], q = it[1];
        return '<div class="v2rbody"><div class="v2rtitle">' + MTH2(q.q) + '</div>' +
          '<div class="v2rans"><b>الصح: ' + optHTML(q.o[q.a] || '') + '</b>' + (ans[i] != null && ans[i] !== q.a ? ' · إجابتك: ' + optHTML(q.o[ans[i]] || '') : '') + '</div>' +
          (q.why ? '<div class="mut" style="margin-top:6px">' + MTH2(q.why) + '</div>' : '') + '</div>';
      }).join('');
    }
    if (noKeyList.length) {
      var nkBy = {}; noKeyList.forEach(function (it) { var s = it[1].src || 'بنك بدون مفتاح'; nkBy[s] = (nkBy[s] || 0) + 1; });
      var nkKeys = Object.keys(nkBy);
      var nkTxt = nkKeys.map(function (k) { return 'من ' + ESC(k) + (nkKeys.length > 1 ? ' (' + num(nkBy[k]) + ')' : ''); }).join(' · ');
      html += '<div class="v2rhead" style="margin-top:16px"><div class="v2rhi">' + num(noKeyList.length) + ' سؤال بدون مفتاح إجابة</div>' +
        '<div class="v2rhs">' + nkTxt + ' — مفيش صح أو غلط، والدرجة مش محسوبة عليهم، واختيارك محفوظ.</div></div>' + noKeyList.map(function (it) {
          var i = it[0], q = it[1];
          var ch = (ans[i] != null && q.o[ans[i]] != null) ? ('<b>' + ['أ', 'ب', 'ج', 'د'][ans[i]] + ') </b>' + optHTML(q.o[ans[i]])) : '<span class="mut">مفيش اختيار</span>';
          return '<div class="v2rbody"><div class="v2rtitle">' + fmtQ(q.q) + '</div><div class="v2rans">اختيارك: ' + ch + '</div></div>';
        }).join('');
    }
    html += block(wrongList, 'اللي غلط (' + num(wrongList.length) + ')');
    html += block(rightList.slice(0, 10), 'اللي صح (' + num(rightList.length) + ')' + (rightList.length > 10 ? ' · أول ١٠' : ''));
    if (essays.length) {
      html += '<div class="v2rhead" style="margin-top:16px"><div class="v2rhi">أسئلة مقالية — راجعها بنفسك</div></div>' + essays.map(function (it) {
        var q = it[1];
        var im = q.fig ? '<img class="exfig" onload="if(this.naturalWidth&&this.naturalWidth<200)this.classList.add(\'exfigsm\')" src="' + ESC(figV(q.fig.indexOf('exam/') === 0 ? q.fig : 'exam/' + q.fig)) + '" alt="شكل السؤال" loading="lazy">' : '';
        return '<div class="v2rbody"><div class="v2rtitle">' + fmtQ(q.q) + '</div>' + im +
          (q.why ? '<div class="mut" style="margin-top:6px"><b>الإجابة النموذجية: </b>' + MTH2(q.why) + '</div>' : '') + '</div>';
      }).join('');
    }
    var ch = (lessonNow || '1-1').split('-')[0];
    var sidNow = (window.st && st.s) || 'ph';
    if (String(lessonNow) === '@@ALL') {
      html += '<div class="row" style="gap:10px;margin:18px 0 8px;flex-wrap:wrap">' +
        '<button class="exbtn" onclick="st={s:\'' + sidNow + '\',pane:\'exam\'};R()">ارجع لامتحانات المادة</button></div>';
    } else {
      html += '<div class="row" style="gap:10px;margin:18px 0 8px;flex-wrap:wrap">' +
        '<button class="exbtn" onclick="st={s:\'' + sidNow + '\',pane:\'exam\',ch:' + ch + ',exl:\'' + ESC(lessonNow) + '\'};R()">كل امتحانات الدرس</button>' +
        '<button class="exghost" onclick="st={s:\'' + sidNow + '\',pane:\'exam\',ch:' + ch + '};R()">ارجع للدروس</button></div>';
    }
    m.innerHTML = html;
    try {
      var T = NBx.tools() || {}; T.results = T.results || []; T.results.push({ c: right, n: Q.length, t: Date.now(), l: lessonNow });
      if (T.results.length > 60) T.results = T.results.slice(-60);
      NBx.saveTools(T);
    } catch (e) { }
    window.scrollTo(0, 0);
  };
})();
