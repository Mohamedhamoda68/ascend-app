/* ASCEND · محرك امتحانات الفيزياء  (v1)
   ------------------------------------------------------------------
   البنك: exam/bank/index.json = [{"file":"ph-2-4.json","lesson":"2-4","title":"...","chapter":2,"count":15}]
   كل درس ملف لوحده ويُحمّل عند الطلب فقط.
   شكل السؤال المقبول (الاتنين مدعومين):
     { "question":"...", "options":[{"k":"أ","t":"..."}], "answer":"ب",
       "explanation":"...", "figure":"fig/ph/2-4/x.png",
       "source":{"category":"استرشادي","year":2025,"url":"..."},
       "archive_ref":"...", "archive_url":"...", "diff":"easy|medium|hard|null" }
     أو القديم: { "n":1,"text":"...","options":["..."],"answer":"أ","explain":"","img":"","src":"","diff":null }
   الرياضيات: LaTeX بين $...$ أو $$...$$ يُرندر بـKaTeX المحلي (vendor/katex).
------------------------------------------------------------------- */
(function () {
  'use strict';
  var LET = ['أ', 'ب', 'ج', 'د'];
  /* السؤال اللي مفتاحه فاضي (null/''/-1) مايتحسبش صح ولا غلط */
  function hasKey(q) { var a = q && q.answer; return a != null && a !== '' && a !== -1 && isFinite(Number(a)); }
  var LET_IX = { 'أ': 0, 'ا': 0, 'ب': 1, 'ج': 2, 'د': 3, 'جـ': 2, 'A': 0, 'B': 1, 'C': 2, 'D': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
  var DMIN = { easy: 1, medium: 1.5, hard: 2 };
  var DAR = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
  var app = document.getElementById('app');
  var printroot = document.getElementById('printroot');
  var S = { manifest: [], cache: {}, exam: null, i: 0, tick: null };
  var IDEAS = {}, IDEAS_BY_ID = {}, IDST = {}, LMAP = null;

  /* ---------- utils ---------- */
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function srcchip(q) {
    var d = q.diff ? DAR[q.diff] : '';
    return '<span class="srcchip' + (q.gen ? ' gen' : '') + '" dir="rtl"><span class="c1">ثانوية عامة</span>' +
      '<span class="c2">' + esc(q.short) + '</span>' +
      (d ? '<span class="c3">' + d + '</span>' : '') + '</span>';
  }
  /* نص مصادر الأسئلة اللي بدون مفتاح: «من الدور الأول ٢٠٢١» */
  function nokeySrcText(by) {
    var keys = Object.keys(by || {});
    if (!keys.length) return 'مش محسوبة في الدرجة';
    return keys.map(function (k) {
      return 'من ' + esc(k) + (keys.length > 1 ? ' (' + by[k] + ')' : '');
    }).join(' · ');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var ARCLS = /[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]/;
  function bdi(str) {
    var s = String(str == null ? '' : str);
    if (!ARCLS.test(s)) return '<bdi dir="ltr">' + s + '</bdi>';
    var out = '', buf = '', i, ch;
    for (i = 0; i < s.length; i++) {
      ch = s.charAt(i);
      if (ARCLS.test(ch)) { if (buf) { out += '<bdi dir="ltr">' + buf + '</bdi>'; buf = ''; } out += ch; }
      else buf += ch;
    }
    if (buf) out += '<bdi dir="ltr">' + buf + '</bdi>';
    return out;
  }
  function math(root) {
    if (!window.renderMathInElement || !root) return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false, errorColor: '#FF647C'
      });
    } catch (_) {}
  }
  function fmt(sec) { sec = Math.max(0, sec); var m = Math.floor(sec / 60), s = sec % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function today() { return new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }); }

  /* ---------- normalize both schemas ---------- */
  function normQ(q, ix) {
    var opts = (q.options || q.o || []).map(function (o) {
      return (o && typeof o === 'object') ? String(o.t == null ? o.text : o.t) : String(o);
    });
    var ans = q.answer != null ? q.answer : q.a;
    var ai;
    if (typeof ans === 'number') ai = ans;
    else {
      var a = String(ans == null ? '' : ans).trim();
      ai = LET_IX[a] != null ? LET_IX[a] : opts.indexOf(a);
    }
    var src = '', srcUrl = '', arc = '';
    if (q.source && typeof q.source === 'object') {
      var pt = (q.source.parts && q.source.parts[0]) || {};
      src = [q.source.category, q.source.group, pt.label, pt.year].filter(function (x) { return x != null && x !== ''; }).map(function (x) { return String(x).replace(/\s*\(مصدر غير مذكور\)/g, '').replace(/^بنك الدرس$/, 'بنك الأسئلة'); }).filter(function (x) { return x !== ''; }).join(' · ');
      srcUrl = pt.url || '';
    } else if (typeof q.source === 'string') src = q.source;
    if (!src && q.src) src = q.src;
    if (q.archive && typeof q.archive === 'object') arc = [q.archive.lesson, q.archive.group, q.archive.position].filter(Boolean).join(' · ');
    if (!srcUrl && q.archive && q.archive.lesson_url) srcUrl = q.archive.lesson_url;
    var gen = false;
    try {
      var gtxt = ((q.source && (q.source.category || '') + ' ' + (q.source.group || '')) || '') + ' ' +
        ((q.source && q.source.parts && q.source.parts[0] && (q.source.parts[0].category || '')) || '');
      gen = /مولّد|مولد/.test(gtxt);
    } catch (e) { gen = false; }
    if (gen) { srcUrl = ''; }
    var diff = (q.diff === 'easy' || q.diff === 'medium' || q.diff === 'hard') ? q.diff : null;
    return {
      n: q.n || ix + 1,
      text: String(q.question != null ? q.question : (q.text || '')),
      options: opts,
      answer: ai,
      explain: String(q.explanation != null ? q.explanation : (q.explain || '')),
      img: q.figure || q.img || null,
      id: q.id || '',
      src: src, srcUrl: srcUrl, arc: arc, gen: gen,
      ref: q.archive_ref || '',
      diff: diff,
      idea: (q.idea_id || null),
      off: !!q.off_syllabus,
      short: (function () {
        var p0 = (q.source && q.source.parts && q.source.parts[0]) || {};
        var lab = p0.label ? String(p0.label) : '';
        var yr = p0.year ? String(p0.year) : '';
        var yrAr = yr.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
        if (gen) return 'مولّد';
        if (!lab) return 'بنك الدرس';
        if (yr) {
          var y2 = yr.slice(-2), y2Ar = y2.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
          if (lab.indexOf(yr) >= 0 || lab.indexOf(yrAr) >= 0 ||
              (y2 && (new RegExp('(^|\\D)' + y2 + '(\\D|$)').test(lab)) || lab.indexOf(y2Ar) >= 0)) yr = '';
        }
        return [lab, yr].filter(function (z) { return z !== ''; }).join(' ');
      })()
    };
  }
  function qsOf(b) {
    return (b.questions || []).filter(function (q) { return !q.off; });
  }
  function normBank(raw) {
    var qs = (raw.questions || []).map(normQ);
    var ps = raw.passages || [];
    if (ps.length) {
      var byId = {};
      qs.forEach(function (q) { if (q.id) byId[q.id] = q; });
      ps.forEach(function (p) {
        (p.question_ids || []).forEach(function (qid) { if (byId[qid]) byId[qid].passage = p; });
      });
    }
    return {
      lesson: raw.lesson, title: raw.title || ('الدرس ' + raw.lesson), chapter: raw.chapter,
      questions: qs, passages: ps
    };
  }
  /* ---------- القطع (passages) ---------- */
  function paraList(t) {
    var lines = String(t == null ? '' : t).replace(/\r/g, '').split(/\n+/)
      .map(function (x) { return x.trim(); }).filter(function (x) { return x; });
    var out = [], cur = '';
    lines.forEach(function (ln) {
      if (/^\(\d+\)/.test(ln) && cur) { out.push(cur); cur = ln; }
      else cur = cur ? (cur + '\n' + ln) : ln;
    });
    if (cur) out.push(cur);
    if (!out.length) out.push(String(t == null ? '' : t));
    return out;
  }
  function passageHtml(p) {
    if (!p || !p.text) return '';
    var paras = paraList(p.text);
    return '<details class="pcard"><summary><b>القطعة</b><span class="pmeta"> · ' + paras.length + ' فقرة</span></summary>' +
      '<div class="ptext">' + paras.map(function (x) {
        return '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>';
      }).join('') + '</div></details>';
  }

  /* ---------- ideas (افكار الدرس) + خريطة ملفات الشرح ---------- */
  function pdfUrl(p) { return /^(https?:|\/|\.\.\/)/.test(p) ? p : '../' + p; }
  function getLessonMap() {
    if (LMAP) return Promise.resolve(LMAP);
    return fetch('lessons.json', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (m) { LMAP = m || {}; return LMAP; })
      .catch(function () { LMAP = {}; return LMAP; });
  }
  function getIdeas(lesson) {
    var sid = S.subject || 'ph', key = sid + '|' + lesson;
    if (IDEAS[key]) return Promise.resolve(IDEAS[key]);
    return fetch('ideas/' + sid + '-' + lesson + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (arr) {
        var m = {};
        (arr || []).forEach(function (x) { if (x && x.idea_id) { m[x.idea_id] = x; IDEAS_BY_ID[x.idea_id] = x; } });
        IDEAS[key] = m; return m;
      })
      .catch(function () { IDEAS[key] = {}; return {}; });
  }
  /* ملف أفكار أي مفهوم: من المعرّف نفسه (ch-1-1-m -> ch-1-1 / 1-1-m -> ph-1-1) */
  function ideaStem(ideaId) {
    var sid = S.subject || 'ph', p = String(ideaId || '').split('-');
    if (p.length < 2) return '';
    var lk = p.slice(0, -1).join('-');
    return lk.indexOf(sid + '-') === 0 ? lk : sid + '-' + lk;
  }
  function loadIdeaFile(stem) {
    if (!stem) return Promise.resolve(false);
    if (IDST[stem]) return IDST[stem];
    IDST[stem] = fetch('ideas/' + stem + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (arr) {
        (arr || []).forEach(function (x) { if (x && x.idea_id) IDEAS_BY_ID[x.idea_id] = x; });
        return true;
      })
      .catch(function () { return false; });
    return IDST[stem];
  }
  function ensureIdeas(qs) {
    var ls = {}, stems = {};
    qs.forEach(function (x) {
      if (x.lesson) { ls[x.lesson] = 1; stems[(S.subject || 'ph') + '-' + x.lesson] = 1; }
      if (x.idea) { var st = ideaStem(x.idea); if (st) stems[st] = 1; }
    });
    return Promise.all([
      Promise.all(Object.keys(ls).map(getIdeas)),
      Promise.all(Object.keys(stems).map(loadIdeaFile))
    ]).then(function () { return getLessonMap(); });
  }
  function ideaHtml(lesson, ideaId, cls) {
    var m = IDEAS[(S.subject || 'ph') + '|' + lesson] || {}, it = ideaId ? (IDEAS_BY_ID[ideaId] || m[ideaId]) : null;
    if (!it) {
      /* احتياطي: مفيش فكرة متطابقة → زرار يفتح بداية شرح الدرس */
      var lm0 = LMAP && LMAP[((S.subject && S.subject !== 'ph') ? S.subject + '-' + lesson : lesson)];
      if (!lm0 || !lm0.pdf) return '';
      return '<div class="ideablk ' + (cls || '') + '"><div class="ibt">الشرح</div>' +
        '<a class="ibl" href="' + esc(pdfUrl(lm0.pdf) + '#page=1') + '" target="_blank" rel="noopener">الشرح صفحة 1</a></div>';
    }
    var pg = +it.page || 0, lm = LMAP && LMAP[((S.subject && S.subject !== 'ph') ? S.subject + '-' + lesson : lesson)], link = '';
    var ipdf = it.pdf || (lm && lm.pdf);
    if (pg && ipdf) {
      link = '<a class="ibl" href="' + esc(pdfUrl(ipdf) + '#page=' + pg) +
        '" target="_blank" rel="noopener">الشرح صفحة ' + pg + '</a>';
    }
    return '<div class="ideablk ' + (cls || '') + '">' +
      '<div class="ibt">' + esc(it.title || '') + '</div>' +
      (it.formula ? '<div class="ibf">' + (String(it.formula).indexOf('$') >= 0 ? esc(it.formula) : '$$' + esc(it.formula) + '$$') + '</div>' : '') +
      link + '</div>';
  }

  /* ---------- data: manifest + lazy lesson load ---------- */
  function loadManifest() {
    return fetch('bank/index.json', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (man) {
        /* المادة: من data-subject في <html> أو ?subject= (الافتراضي ph). الصفوف تُفلتر على x.subject أو بادئة اسم الملف */
        var subj = (new URLSearchParams(location.search).get('subject')) || document.documentElement.getAttribute('data-subject') || 'ph';
        man = man.filter(function (x) { return (x.subject || String(x.file || '').split('-')[0]) === subj; });
        S.subject = subj;
        /* درس واحد ممكن يكون له أكتر من ملف (past + ext): ندمجهم في صف واحد عشان العدّاد والتحميل ما يتكررش */
        var byL = {}, merged = [];
        man.forEach(function (x) {
          var k = String(x.lesson);
          if (!byL[k]) { byL[k] = Object.assign({}, x, { files: [], count: 0 }); merged.push(byL[k]); }
          byL[k].files.push(x.file); byL[k].count += (x.count || 0);
        });
        man = merged;
        S.manifest = man.slice().sort(function (a, b) {
          return (a.chapter - b.chapter) || String(a.lesson).localeCompare(String(b.lesson), 'ar', { numeric: true });
        });
        return S.manifest;
      });
  }
  function getLesson(lesson) {
    if (S.cache[lesson]) return Promise.resolve(S.cache[lesson]);
    var it = S.manifest.filter(function (x) { return x.lesson === lesson; })[0];
    if (!it) return Promise.reject(new Error('الدرس غير موجود في الفهرس: ' + lesson));
    return Promise.all((it.files || [it.file]).map(function (f) {
      return fetch('bank/' + f, { cache: 'no-store' }).then(function (r) { return r.json(); });
    })).then(function (raws) {
      var b = Object.assign({}, raws[0], { questions: [], passages: [] });
      raws.forEach(function (r) { b.questions = b.questions.concat(r.questions || []); b.passages = b.passages.concat(r.passages || []); });
      S.cache[lesson] = normBank(b); return S.cache[lesson];
    });
  }
  function getChapter(ch) {
    var items = S.manifest.filter(function (x) { return String(x.chapter) === String(ch); });
    return Promise.all(items.map(function (x) { return getLesson(x.lesson); }))
      .then(function (banks) {
        var qs = [];
        banks.forEach(function (b) {
          qsOf(b).forEach(function (q) { qs.push({ q: q, lesson: b.lesson, title: b.title, chapter: b.chapter }); });
        });
        return qs;
      });
  }
  function getAll() {
    return Promise.all(S.manifest.map(function (x) { return getLesson(x.lesson); })).then(function (banks) {
      var qs = [];
      banks.forEach(function (b) {
        qsOf(b).forEach(function (q) { qs.push({ q: q, lesson: b.lesson, title: b.title, chapter: b.chapter }); });
      });
      return qs;
    });
  }
  function totalQ() { return S.manifest.reduce(function (s, x) { return s + (x.count || 0); }, 0); }
  function suggestMinutes(qs) {
    var m = 0;
    qs.forEach(function (x) { var d = x.q ? x.q.diff : x.diff; m += (DMIN[d] || 1.5); });
    return Math.max(5, Math.ceil(m));
  }

  /* ---------- exam splitting (max 60 per exam) ---------- */
  var MAXQ = 60;
  function splitSizes(n) {
    var k = Math.max(1, Math.ceil(n / MAXQ)), base = Math.floor(n / k), r = n % k, out = [];
    for (var i = 0; i < k; i++) out.push(base + (i < r ? 1 : 0));
    return out;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function isPast(x) { return !!(x.q && x.q.srcUrl); }
  function sampleBy(pool, n, prio) {
    var first = [], rest = [];
    pool.forEach(function (x, i) { x._ix = i; (prio && prio(x) ? first : rest).push(x); });
    var take = shuffle(first).concat(shuffle(rest)).slice(0, n);
    take.sort(function (a, b) { return a._ix - b._ix; });
    return take;
  }
  function graded(all) {
    var pools = { easy: [], medium: [], hard: [] };
    all.forEach(function (x) {
      var d = (x.q.diff === 'easy' || x.q.diff === 'hard') ? x.q.diff : 'medium';
      pools[d].push(x);
    });
    var order = ['easy', 'medium', 'hard'], take = {}, have = 0;
    order.forEach(function (l) { take[l] = pools[l].slice(0, 20); have += take[l].length; });
    for (var i = 0; i < 3 && have < MAXQ; i++) {
      var l = order[i], extra = Math.min(MAXQ - have, pools[l].length - take[l].length);
      if (extra > 0) { take[l] = pools[l].slice(0, take[l].length + extra); have += extra; }
    }
    return take.easy.concat(take.medium, take.hard);
  }
  var DIFFS = [['easy', 'سهل'], ['medium', 'متوسط'], ['hard', 'صعب'], ['graded', 'متدرّج']];
  /* اسم المادة في العنوان والتبويب: من subject الصفحة مش مثبت على الفيزياء */
  var SUBJ_AR = { ph: 'الفيزياء', chem: 'الكيمياء', ar: 'اللغة العربية', en: 'اللغة الإنجليزية', bi: 'الأحياء', geo: 'الجيولوجيا' };
  function subjName() { return SUBJ_AR[S.subject] || 'الفيزياء'; }
  function diffPool(all, d) { return d === 'graded' ? graded(all) : all.filter(function (x) { return x.q.diff === d; }); }

  function lessonExams(all, b) {
    var out = [], sizes = splitSizes(all.length), at = 0;
    sizes.forEach(function (sz, i) {
      out.push({ kind: 'part', name: 'امتحان ' + (i + 1), sub: sz + ' سؤال',
        qs: all.slice(at, at + sz), label: 'امتحان درس · ' + b.title + ' · امتحان ' + (i + 1) });
      at += sz;
    });
    DIFFS.forEach(function (d) {
      var f = diffPool(all, d[0]);
      if (!f.length) return;
      var take = d[0] === 'graded' ? f : f.slice(0, MAXQ);
      out.push({ kind: 'diff', name: d[1], sub: take.length + ' سؤال' + (f.length > MAXQ && d[0] !== 'graded' ? ' من ' + f.length : ''),
        qs: take, label: 'امتحان درس · ' + b.title + ' · ' + d[1] });
    });
    return out;
  }

  /* ---------- start ---------- */
  function screenStart(pre) {
    pre = pre || {};
    if (S.tick) { clearInterval(S.tick); S.tick = null; }
    var type = pre.type || 'lesson';
    document.title = 'ASCEND · امتحانات ' + subjName();
    app.innerHTML = '';
    app.appendChild(el('div', 'hd', '<div><h1>امتحانات ' + esc(subjName()) + '</h1>' +
      '<div class="sub">ASCEND · درس · باب · شامل بأربع صعوبات · تصحيح فوري · ورقة A4</div></div>'));

    var card = el('div', 'card');
    var tabs = el('div', 'tabs');
    [['lesson', 'امتحان درس'], ['chapter', 'امتحان باب'], ['full', 'شامل على ' + subjName()]].forEach(function (t) {
      var b = el('div', 'tab' + (type === t[0] ? ' on' : ''), t[1]);
      b.onclick = function () { pre.type = t[0]; screenStart(pre); };
      tabs.appendChild(b);
    });
    card.appendChild(tabs);
    var body = el('div');
    card.appendChild(body);

    var nw = el('label', 'f', '<span>اسم الطالب</span>');
    var nameInp = el('input');
    nameInp.type = 'text'; nameInp.placeholder = 'اكتب اسمك الأول';
    nameInp.value = pre.name || localStorage.getItem('ascend_exam_name') || '';
    nw.appendChild(nameInp); body.appendChild(nw);

    var info = el('div', 'mut'); info.style.margin = '6px 0 12px';
    var timeWrap = el('label', 'f', '<span>مدة الامتحان (دقيقة)</span>');
    var timeInp = el('input'); timeInp.type = 'number'; timeInp.min = 1; timeInp.max = 180;
    timeWrap.appendChild(timeInp);
    var timeHint = el('div', 'mut'); timeHint.style.marginBottom = '14px';
    var go = el('button', 'btn pri', 'ابدأ الامتحان');
    var label = '', loader = null;

    function setInfo(n, easy, med, hard) {
      info.innerHTML = '<span class="pill">أسئلة: <b>' + n + '</b></span>' +
        '<span class="pill">سهل: <b>' + easy + '</b></span>' +
        '<span class="pill">متوسط: <b>' + med + '</b></span>' +
        '<span class="pill">صعب: <b>' + hard + '</b></span>' +
        (easy + med + hard === 0 ? '<span class="pill">الصعوبة لسه مش مصنّفة</span>' : '');
    }
    function setPool(qs, lbl) {
      if (!qs.length) {
        info.innerHTML = '<span class="pill" style="color:var(--gold)">الدرس ده مفيهوش أسئلة في الأرشيف لسه</span>';
        timeHint.innerHTML = ''; timeInp.value = ''; loader = null; go.disabled = true;
        return;
      }
      go.disabled = false;
      var e = 0, m = 0, h = 0;
      qs.forEach(function (x) { var d = x.q.diff; if (d === 'easy') e++; else if (d === 'hard') h++; else if (d === 'medium') m++; });
      setInfo(qs.length, e, m, h);
      var sug = suggestMinutes(qs);
      timeInp.value = sug;
      timeHint.innerHTML = 'المقترح <b>' + sug + '</b> دقيقة (سهل ×١ · متوسط ×١.٥ · صعب ×٢) — تقدر تغيّره.';
      loader = function () { return Promise.resolve(qs); };
      label = lbl;
    }
    function busy(txt) { info.innerHTML = '<span class="pill">' + esc(txt) + '</span>'; timeInp.value = ''; }

    var choiceWrap = el('div', 'expick');
    var curItems = [], curBtns = [];

    function selectChoice(ix) {
      curBtns.forEach(function (b2, j) { b2.className = 'exbtn' + (j === ix ? ' on' : ''); });
      var it = curItems[ix];
      if (!it) return;
      setPool(it.qs, it.label);
      if (it.loader) loader = it.loader;
    }
    function renderChoices(items) {
      curItems = items; curBtns = []; choiceWrap.innerHTML = '';
      var rowEl = null, lastKind = null;
      items.forEach(function (it, ix) {
        var kind = it.kind || 'diff';
        if (kind !== lastKind) {
          choiceWrap.appendChild(el('div', 'exlab', kind === 'part' ? 'امتحانات الدرس' : (kind === 'chapter' ? 'امتحان الباب' : 'حسب الصعوبة')));
          rowEl = el('div', 'exrow'); choiceWrap.appendChild(rowEl);
          lastKind = kind;
        }
        var b2 = el('div', 'exbtn' + (ix === 0 ? ' on' : ''));
        b2.innerHTML = '<b>' + esc(it.name) + '</b><span>' + esc(it.sub) + '</span>';
        b2.onclick = function () { selectChoice(ix); };
        rowEl.appendChild(b2); curBtns.push(b2);
      });
      if (items.length) selectChoice(0);
    }

    if (type === 'lesson') {
      var row = el('div', 'row');
      var w = el('label', 'f', '<span>الدرس</span>');
      var sel = el('select');
      S.manifest.forEach(function (x) {
        var o = el('option', null, 'باب ' + x.chapter + ' · ' + x.lesson + ' · ' + esc(x.title) + ' (' + (x.count || '?') + ' سؤال)');
        o.value = x.lesson; sel.appendChild(o);
      });
      if (pre.lesson) sel.value = pre.lesson;
      w.appendChild(sel); row.appendChild(w); body.appendChild(row);
      body.appendChild(choiceWrap);
      var pick = function () {
        var id = sel.value;
        busy('بحمّل أسئلة الدرس…');
        getLesson(id).then(function (b) {
          var all = qsOf(b).map(function (q) { return { q: q, lesson: b.lesson, title: b.title, chapter: b.chapter }; });
          if (!all.length) { setPool([], ''); choiceWrap.innerHTML = ''; return; }
          renderChoices(lessonExams(all, b));
        }).catch(function (e) { info.innerHTML = '<span style="color:var(--bad)">' + esc(e.message) + '</span>'; });
      };
      sel.onchange = pick; pick();
    } else if (type === 'chapter') {
      var row2 = el('div', 'row');
      var w2 = el('label', 'f', '<span>الباب</span>');
      var cs = el('select');
      var chs = {};
      S.manifest.forEach(function (x) { chs[x.chapter] = (chs[x.chapter] || 0) + (x.count || 0); });
      Object.keys(chs).sort(function (a, b) { return a - b; }).forEach(function (c) {
        var o = el('option', null, 'الباب ' + c + ' (' + chs[c] + ' سؤال)'); o.value = c; cs.appendChild(o);
      });
      if (pre.chapter) cs.value = String(pre.chapter);
      w2.appendChild(cs); row2.appendChild(w2); body.appendChild(row2);
      body.appendChild(choiceWrap);
      var pick2 = function () {
        busy('بحمّل أسئلة الباب…');
        getChapter(cs.value).then(function (qs) {
          if (!qs.length) { setPool([], ''); choiceWrap.innerHTML = ''; return; }
          var items = [{ kind: 'chapter', name: 'امتحان الباب', sub: Math.min(MAXQ, qs.length) + ' من ' + qs.length,
            qs: sampleBy(qs, Math.min(MAXQ, qs.length), isPast),
            label: 'امتحان باب · الباب ' + cs.value + ' · ' + Math.min(MAXQ, qs.length) + ' سؤال من ' + qs.length,
            loader: (function (p2) { return function () { return Promise.resolve(sampleBy(p2, Math.min(MAXQ, p2.length), isPast)); }; })(qs) }];
          DIFFS.forEach(function (d) {
            var pool = diffPool(qs, d[0]);
            if (!pool.length) return;
            items.push({ name: d[1], sub: Math.min(MAXQ, pool.length) + ' من ' + pool.length,
              qs: d[0] === 'graded' ? pool : sampleBy(pool, Math.min(MAXQ, pool.length), isPast),
              label: 'امتحان باب · الباب ' + cs.value + ' · ' + d[1],
              loader: (function (d0, p2) { return function () {
                return Promise.resolve(d0 === 'graded' ? graded(p2) : sampleBy(p2, Math.min(MAXQ, p2.length), isPast)); }; })(d[0], pool) });
          });
          renderChoices(items);
          timeHint.innerHTML = 'المقترح <b>' + timeInp.value + '</b> دقيقة — <b>الأسئلة تتغير كل محاولة</b> (الاسترشادي له أولوية).';
        });
      };
      cs.onchange = pick2; pick2();
    } else {
      var row3 = el('div', 'row');
      var w3 = el('label', 'f', '<span>الصعوبة</span>');
      var note3 = el('div', 'mut', 'كل اختيار ٦٠ سؤال، والأسئلة تتغير كل محاولة.');
      row3.appendChild(w3); body.appendChild(row3); body.appendChild(note3);
      body.appendChild(choiceWrap);
      var pick3 = function () {
        busy('بحمّل بنك ' + subjName() + ' كله… (بيتخزن بعد أول مرة)');
        getAll().then(function (all) {
          var items = [];
          DIFFS.forEach(function (d) {
            var pool = diffPool(all, d[0]);
            if (!pool.length) return;
            var n = Math.min(MAXQ, pool.length);
            items.push({ name: d[1], sub: n + ' من ' + pool.length,
              qs: d[0] === 'graded' ? pool : sampleBy(pool, n, isPast),
              label: 'امتحان شامل · ' + d[1] + ' · ' + n + ' سؤال من ' + pool.length,
              loader: (function (d0, p2, nn) { return function () {
                return Promise.resolve(d0 === 'graded' ? graded(p2) : sampleBy(p2, nn, isPast)); }; })(d[0], pool, n) });
          });
          if (!items.length) { setPool([], ''); return; }
          renderChoices(items);
          timeHint.innerHTML = 'المقترح <b>' + timeInp.value + '</b> دقيقة — <b>الأسئلة تتغير كل محاولة</b>.';
        });
      };
      pick3();
    }

    body.appendChild(info); body.appendChild(timeWrap); body.appendChild(timeHint); body.appendChild(go);
    app.appendChild(card);

    go.onclick = function () {
      var nm = nameInp.value.trim();
      if (!nm) { nameInp.focus(); nameInp.style.outline = '2px solid var(--bad)'; return; }
      if (!loader) return;
      go.disabled = true; go.textContent = '...';
      loader().then(function (qs) {
        if (!qs.length) { go.disabled = false; go.textContent = 'ابدأ الامتحان'; return; }
        localStorage.setItem('ascend_exam_name', nm);
        startExam({ name: nm, label: label, questions: qs, minutes: Math.max(1, Math.min(180, parseInt(timeInp.value, 10) || suggestMinutes(qs))) });
      });
    };

    var note = el('div', 'mut');
    note.style.padding = '0 4px';
    note.innerHTML = 'البنك: <b>' + totalQ() + '</b> سؤال في <b>' + S.manifest.length + '</b> درس · ' +
      'كل درس ملف لوحده وبيتحمّل وقت اختياره بس.';
    app.appendChild(note);
    math(app);
  }

  /* ---------- exam ---------- */
  function startExam(cfg) {
    S.exam = { name: cfg.name, label: cfg.label, qs: cfg.questions, minutes: cfg.minutes,
      startedAt: Date.now(), endsAt: Date.now() + cfg.minutes * 60000, answers: {} };
    S.i = 0; screenExam(); startTimer();
  }
  function startTimer() {
    if (S.tick) clearInterval(S.tick);
    S.tick = setInterval(function () {
      var left = Math.round((S.exam.endsAt - Date.now()) / 1000);
      var t = document.getElementById('tmr');
      if (t) { t.textContent = fmt(left); t.className = 'timer' + (left <= 60 ? ' low' : ''); }
      if (left <= 0) { clearInterval(S.tick); S.tick = null; finish(true); }
    }, 500);
  }
  function screenExam() {
    var e = S.exam, x = e.qs[S.i], q = x.q, cur = e.answers[S.i];
    app.innerHTML = '';
    app.appendChild(el('div', 'bar',
      '<div><div class="mut">' + esc(e.name) + ' · ' + esc(e.label) + '</div>' +
      '<div class="mut" style="font-size:12px">سؤال ' + (S.i + 1) + ' من ' + e.qs.length + '</div></div>' +
      '<div style="text-align:left"><div id="tmr" class="timer">' + fmt(Math.round((e.endsAt - Date.now()) / 1000)) + '</div>' +
      '<div class="mut" style="font-size:11.5px">الوقت المتبقي</div></div>'));

    if (q.passage) app.insertAdjacentHTML('beforeend', passageHtml(q.passage));
    var card = el('div', 'card');
    card.appendChild(el('div', 'qhead', '<span>سؤال ' + q.n + '</span>' +
      srcchip(q)));
    card.appendChild(el('div', 'qtext', bdi(esc(q.text))));
    if (!hasKey(q)) card.appendChild(el('div', 'mut', '<b style="color:#C06B22">بدون مفتاح إجابة</b> — السؤال ده مش داخل في الدرجة، واختيارك بيتسجل للمراجعة بس.'));
    if (q.img) card.appendChild(figure(q.img, 'qimg'));
    var opts = el('div', 'opts');
    var answered = cur != null && hasKey(q);
    q.options.forEach(function (op, ix) {
      var cls = 'opt' + (cur === ix ? ' sel' : '');
      if (answered) { if (ix === q.answer) cls += ' right'; else if (cur === ix) cls += ' wrong'; }
      var d = el('div', cls,
        '<span class="k">' + LET[ix] + '</span><span>' + bdi(esc(op)) + '</span>');
      d.onclick = function () { e.answers[S.i] = ix; screenExam(); };
      opts.appendChild(d);
    });
    card.appendChild(opts);
    if (answered) {
      var okNow = cur === q.answer;
      card.appendChild(el('div', 'exp',
        '<b class="' + (okNow ? 'ok' : 'no') + '">' +
        (okNow ? 'إجابة صحيحة' : 'إجابة خاطئة — الصح ' + LET[q.answer]) + '</b>' +
        (q.explain ? '<br>' + esc(q.explain) : '')));
    }
    if (!e.qs.some(function (z) { return hasKey(z.q); })) {
      card.appendChild(el('div', 'mut', '<b style="color:#C06B22">الورقة دي بدون مفتاح إجابة</b> — للمراجعة بس، مفيش تصحيح ولا درجة.'));
    }
    app.appendChild(card);

    var nav = el('div', 'nav');
    var prev = el('button', 'btn ghost', 'السابق'); prev.disabled = S.i === 0;
    prev.onclick = function () { S.i--; screenExam(); };
    var keyed = e.qs.filter(function (z) { return hasKey(z.q); }).length;
    var next = el('button', 'btn pri', S.i === e.qs.length - 1 ? (keyed ? 'سلّم الامتحان' : 'مراجعة الورقة') : 'التالي');
    next.onclick = function () {
      if (S.i === e.qs.length - 1) {
        var left = e.qs.length - Object.keys(e.answers).length;
        if (keyed && left > 0 && !confirm('فاضل ' + left + ' سؤال من غير إجابة. تسلّم؟')) return;
        finish(false);
      } else { S.i++; screenExam(); }
    };
    nav.appendChild(prev); nav.appendChild(next);
    app.appendChild(nav);

    var dots = el('div', 'dots');
    e.qs.forEach(function (z, ix) {
      var d = el('div', 'dot' + (e.answers[ix] != null ? ' done' : '') + (ix === S.i ? ' cur' : ''), String(ix + 1));
      d.onclick = function () { S.i = ix; screenExam(); };
      dots.appendChild(d);
    });
    app.appendChild(dots);
    math(app);
  }
  function asset(path) {
    if (/^(https?:|\/|\.\.\/|figs\/)/.test(path)) return path;
    return '../' + path;
  }
  function figure(src, cls) {
    var wrap = el('div', 'figwrap');
    var im = el('img', cls || 'qimg');
    im.src = asset(src); im.alt = ''; im.loading = 'lazy';
    im.onerror = function () { wrap.innerHTML = '<div class="mut" style="font-size:12px">تعذّر تحميل الرسمة: ' + esc(src) + '</div>'; };
    wrap.appendChild(im);
    return wrap;
  }

  /* ---------- finish ---------- */
  function finish(auto) {
    ensureIdeas(S.exam.qs).then(function () { doFinish(auto); });
  }
  function doFinish(auto) {
    if (S.tick) { clearInterval(S.tick); S.tick = null; }
    var e = S.exam, elapsed = Math.round((Date.now() - e.startedAt) / 1000);
    var per = {}, right = 0, wrong = 0, blank = 0, noKey = 0, detail = [], noKeyBy = {};
    e.qs.forEach(function (x, ix) {
      var a = e.answers[ix], q = x.q;
      per[x.lesson] = per[x.lesson] || { title: x.title, c: 0, n: 0, ch: x.chapter };
      if (!hasKey(q)) {
        noKey++;
        var _sk = q.short || q.src || 'بنك بدون مفتاح';
        noKeyBy[_sk] = (noKeyBy[_sk] || 0) + 1;
        detail.push({ text: q.text, options: q.options, answer: null, chosen: (a == null ? null : a),
          explain: q.explain, img: q.img, src: q.src, srcUrl: q.srcUrl, title: x.title, ok: false, nokey: true,
          lesson: x.lesson, idea: q.idea, short: q.short, diff: q.diff, gen: q.gen, passage: q.passage || null });
        return;
      }
      per[x.lesson].n++;
      var ok = (a != null && Number(a) === Number(q.answer));
      if (a == null) blank++; else if (ok) { right++; per[x.lesson].c++; } else wrong++;
      detail.push({ text: q.text, options: q.options, answer: q.answer, chosen: (a == null ? null : a),
        explain: q.explain, img: q.img, src: q.src, srcUrl: q.srcUrl, title: x.title, ok: ok,
        lesson: x.lesson, idea: q.idea, short: q.short, diff: q.diff, gen: q.gen, passage: q.passage || null });
    });
    var scored = e.qs.length - noKey;
    var res = { name: e.name, label: e.label, at: Date.now(), elapsed: elapsed, minutes: e.minutes,
      total: e.qs.length, scored: scored, noKey: noKey, noKeyBy: noKeyBy, right: right, wrong: wrong, blank: blank,
      auto: !!auto, per: per, detail: detail };
    try {
      var all = JSON.parse(localStorage.getItem('ascend_exam_results') || '[]');
      all.push({ name: res.name, label: res.label, at: res.at, right: right, total: res.total });
      localStorage.setItem('ascend_exam_results', JSON.stringify(all.slice(-50)));
    } catch (_) {}
    screenResult(res);
  }

  function screenResult(res) {
    var pct = res.scored ? Math.round(100 * res.right / res.scored) : 0;
    app.innerHTML = '';
    app.appendChild(el('div', 'hd', '<div><h1>نتيجة الامتحان</h1><div class="sub">' +
      esc(res.name) + ' · ' + esc(res.label) + '</div></div>'));

    if (!res.scored) {
      app.appendChild(el('div', 'card', '<div style="font-size:15.5px"><b>الورقة دي بدون مفتاح إجابة</b>' +
        '<div class="mut" style="margin-top:6px">مفيش تصحيح ولا درجة. الورقة معروضة للمراجعة بس (' +
        res.total + ' سؤال).</div></div>'));
    } else app.appendChild(el('div', 'card', '<div class="score">' +
      '<div class="ring" style="--p:' + pct + '"><b>' + pct + '%</b></div>' +
      '<div><div class="big" dir="ltr" style="text-align:right">' + res.right + ' / ' + res.scored + '</div>' +
      '<div class="mut">صحيحة <span class="ok">' + res.right + '</span> · خطأ <span class="no">' + res.wrong +
      '</span> · بدون إجابة <span class="gold">' + res.blank + '</span></div>' +
      '<div class="mut" style="margin-top:6px">الزمن: ' + Math.floor(res.elapsed / 60) + ' د ' + (res.elapsed % 60) +
      ' ث من أصل ' + res.minutes + ' د' + (res.auto ? ' · تسليم تلقائي' : '') + '</div>' +
      (res.noKey ? '<div class="mut" style="margin-top:6px;color:#C06B22">' + res.noKey +
        ' سؤال بدون مفتاح إجابة (' + nokeySrcText(res.noKeyBy) + ') — الدرجة محسوبة على ' + res.scored +
        ' سؤال بس</div>' : '') + '</div></div>'));

    var tb = el('div', 'card');
    var html = '<h3 style="margin-top:0">التفصيل حسب الدرس</h3><table class="t">' +
      '<tr><th>الباب</th><th>الدرس</th><th>صحيح</th><th>الكل</th><th>النسبة</th></tr>';
    var weak = [];
    Object.keys(res.per).forEach(function (k) {
      var v = res.per[k], p = Math.round(100 * v.c / v.n);
      if (p < 60) weak.push({ t: v.title, c: v.c, n: v.n, p: p });
      html += '<tr><td>' + v.ch + '</td><td>' + esc(v.title) + '</td><td>' + v.c + '</td><td>' + v.n +
        '</td><td class="' + (p >= 60 ? 'ok' : 'no') + '">' + p + '%</td></tr>';
    });
    tb.innerHTML = html + '</table>';
    tb.appendChild(el('div', 'mut', weak.length
      ? '<b style="color:var(--bad)">دروس تحتاج مراجعة:</b> ' + weak.map(function (w) { return esc(w.t) + ' (' + w.c + '/' + w.n + ')'; }).join(' · ')
      : '<span class="ok">مفيش درس تحت ٦٠٪ في الامتحان ده.</span>'));
    app.appendChild(tb);

    var rev = el('div', 'card');
    rev.appendChild(el('h3', null, 'المراجعة'));
    var shownOk = 0;
    res.detail.forEach(function (q, ix) {
      if (q.ok && shownOk >= 10) return;
      if (q.ok) shownOk++;
      var box = el('div'); box.style.cssText = 'border-top:1px solid var(--line);padding-top:12px;margin-top:12px';
      box.appendChild(el('div', 'qchip', srcchip(q)));
      if (q.passage) box.insertAdjacentHTML('beforeend', passageHtml(q.passage));
      box.appendChild(el('div', 'qtext', '<span style="font-size:15.5px">' + (ix + 1) + '. ' + esc(q.text) + '</span>'));
      if (q.nokey) box.appendChild(el('div', 'mut', '<b style="color:#C06B22">بدون مفتاح إجابة</b>'));
      if (q.img) box.appendChild(figure(q.img));
      var ol = el('div', 'opts');
      q.options.forEach(function (op, j) {
        var cls = 'opt';
        if (j === q.answer) cls += ' right'; else if (j === q.chosen) cls += ' wrong';
        ol.appendChild(el('div', cls, '<span class="k">' + LET[j] + '</span><span>' + esc(op) + '</span>'));
      });
      box.appendChild(ol);
      if (q.explain) box.appendChild(el('div', 'exp', esc(q.explain)));
      var ibh = ideaHtml(q.lesson, q.idea);
      if (ibh) box.insertAdjacentHTML('beforeend', ibh);
      else if (!q.ok) box.insertAdjacentHTML('beforeend', '<div class="ibnone">راجع الدرس من أوله</div>');
      if (q.srcUrl) box.appendChild(el('div', 'src', '<a href="' + esc(q.srcUrl) + '" target="_blank" rel="noopener" style="color:var(--cy)">صفحة الأرشيف</a>'));
      rev.appendChild(box);
    });
    app.appendChild(rev);

    var act = el('div', 'row');
    var pr = el('button', 'btn gold', 'اطبع ورقة النتيجة A4');
    pr.onclick = function () { buildSheet(res); window.print(); };
    var ag = el('button', 'btn', 'امتحان جديد');
    ag.onclick = function () { screenStart({ name: res.name }); };
    act.appendChild(pr); act.appendChild(ag);
    app.appendChild(act);
    math(app);
    buildSheet(res);
  }

  /* ---------- A4 ---------- */
  function buildSheet(res) {
    var pct = res.scored ? Math.round(100 * res.right / res.scored) : 0;
    var rows = '', weak = [];
    Object.keys(res.per).forEach(function (k) {
      var v = res.per[k], p = Math.round(100 * v.c / v.n), bad = p < 60;
      if (bad) weak.push(v.title);
      rows += '<tr' + (bad ? ' class="weak"' : '') + '><td>' + v.ch + '</td><td>' + esc(v.title) +
        '</td><td>' + v.c + ' من ' + v.n + '</td><td>' + p + '%</td></tr>';
    });
    var grade = pct >= 85 ? 'ممتاز' : pct >= 75 ? 'جيد جدًا' : pct >= 65 ? 'جيد' : pct >= 50 ? 'مقبول' : 'يحتاج مراجعة';
    var allWrong = res.detail.filter(function (q) { return !q.ok && !q.nokey; });
    var wrongs = allWrong.slice(0, 6);
    var wHtml = '';
    if (wrongs.length) {
      wHtml = '<div class="appendix"><h3 class="sh">الأسئلة اللي محتاجة مراجعة — أول ' + wrongs.length +
        ' من ' + allWrong.length + '</h3>' +
        '<div class="wgrid">' + wrongs.map(function (q) {
          return '<div class="wcard">' +
            (q.img ? '<img class="wfig" src="' + esc(asset(q.img)) + '" alt="">' : '') +
            '<div class="wchip">' + srcchip(q) + '</div>' + '<div class="wtxt">' + esc(q.text) + '</div>' +
            (q.answer == null ? '' : '<div class="wans">الصح: <b>' + LET[q.answer] + ') ' + esc(q.options[q.answer] || '') + '</b></div>') +
            (q.explain ? '<div class="wexp">' + esc(q.explain) + '</div>' : '') +
            ideaHtml(q.lesson, q.idea, 'wib') +
            '</div>';
        }).join('') + '</div></div>';
    }
    printroot.innerHTML =
      '<div class="sheet">' +
      '<div class="top"><div class="brand">ASCEND<small>من تطوير محمد حموده · الثانوية العامة</small></div>' +
      '<div class="who"><div>التاريخ: <b><bdi>' + today() + '</bdi></b></div>' +
      '<div>نوع الامتحان: <b>' + esc(res.label) + '</b></div></div></div>' +
      '<h2>ورقة نتيجة امتحان ' + esc(subjName()) + '</h2>' +
      '<div class="meta">الطالب: <b>' + esc(res.name) + '</b> · المدة: ' + res.minutes + ' دقيقة · الزمن المستغرق: ' +
      Math.floor(res.elapsed / 60) + ' د ' + (res.elapsed % 60) + ' ث</div>' +
      '<div class="scorebox"><div class="bigscore" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
      '<div class="kv">الدرجة: <b>' + res.right + ' من ' + res.scored + '</b><br>التقدير: <b>' + grade + '</b><br>' +
      'صحيحة: <b>' + res.right + '</b> · خطأ: <b>' + res.wrong + '</b> · بدون إجابة: <b>' + res.blank + '</b>' +
      (res.noKey ? '<br>أسئلة بدون مفتاح إجابة: <b>' + res.noKey + '</b> (مش محسوبة) — ' + nokeySrcText(res.noKeyBy) : '') + '</div></div>' +
      '<table><tr><th>الباب</th><th>الدرس</th><th>الدرجة</th><th>النسبة</th></tr>' + rows + '</table>' +
      (weak.length ? '<div class="stamp">دروس تحتاج مراجعة: <b>' + weak.map(esc).join(' · ') + '</b></div>' : '') +
      wHtml +
      '<div class="notes"><b>ملاحظات المعلم / ولي الأمر</b><div class="lines"></div></div>' +
      '<div class="sign"><span>توقيع الطالب: ......................</span><span>توقيع ولي الأمر: ......................</span></div>' +
      '<div class="foot"><span>ASCEND · امتحانات الفيزياء</span><span>' + esc(res.name) + ' · <bdi>' + today() + '</bdi></span></div>' +
      '</div>';
    math(printroot);
  }

  /* ---------- boot ---------- */
  var P = {};
  location.search.replace(/^\?/, '').split('&').forEach(function (kv) {
    if (!kv) return; var p = kv.split('='); P[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
  });

  loadManifest().then(function () {
    if (P.s === 'exam' || P.s === 'result' || P.s === 'print') {
      return getLesson(P.les || '2-4').then(function (b) {
        var qs = qsOf(b).map(function (q) { return { q: q, lesson: b.lesson, title: b.title, chapter: b.chapter }; });
        S.exam = { name: P.name || 'محمد حموده', label: 'امتحان درس · ' + b.title, qs: qs,
          minutes: suggestMinutes(qs), startedAt: Date.now() - 420000, endsAt: Date.now() + 900000, answers: {} };
        if (P.s === 'exam') {
          qs.forEach(function (z, ix) { if (ix < 4) S.exam.answers[ix] = (z.q.answer + 1) % 4; });
          var fi = 0; qs.forEach(function (z, ix) { if (!fi && z.q.img) fi = ix; });
          S.i = fi; screenExam(); startTimer();
        } else {
          qs.forEach(function (z, ix) { S.exam.answers[ix] = (ix % 4 === 0) ? ((z.q.answer + 1) % 4) : z.q.answer; });
          finish(false);
        }
      });
    }
    screenStart({ type: P.type || 'lesson', lesson: P.les, name: P.name, diff: P.diff, cnt: P.cnt });
  }).catch(function (err) {
    app.innerHTML = '<div class="card"><b>تعذّر تحميل البنك</b><div class="mut">' + esc(err.message) + '</div></div>';
  });
})();
