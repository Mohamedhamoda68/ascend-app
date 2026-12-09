#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد ورقة امتحان الفيزياء A4 لكل درس من exam/bank/ph-*.json.
أسئلة اختيار من متعدد + أسئلة مقالية بمساحة إجابة، وبعدهم مفتاح الإجابة.
الصيغ بترندر بـKaTeX + mhchem."""
import json, os, re, subprocess, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qhtml import fmt as qfmt

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EX = R + '/exam'
OUT = EX + '/pdf'
GEN = OUT + '/_gen'

AR_DIGITS = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')


def ar(x):
    return str(x).translate(AR_DIGITS)


ARCLS = r'\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff'
NOTAR = re.compile(r'[^' + ARCLS + r']+')


def esc(s):
    return html.escape(str(s or ''), quote=False)


ATOM = re.compile(r'\([^()' + ARCLS + r']{1,60}?\)|[^' + ARCLS + r']+')


def bd(s):
    """يهرب النص ويلف كل مقطع لاتيني/رقمي (ومجموعات الأقواس اللاتينية) بـbdi
    عشان ترتيب الاتجاه والأقواس يبقى صح جوه سياق عربي."""
    s = esc(s)
    out, i = [], 0
    for m in ATOM.finditer(s):
        out.append(s[i:m.start()])
        seg = m.group(0)
        core = seg.strip()
        if re.search(r'[A-Za-z0-9$]', core):
            lead_ws = seg[:len(seg) - len(seg.lstrip())]
            trail_ws = seg[len(seg.rstrip()):]
            out.append(lead_ws + '<bdi dir="ltr">' + core + '</bdi>' + trail_ws)
        else:
            out.append(seg)
        i = m.end()
    out.append(s[i:])
    return ''.join(out)


def srcline(q):
    p = ((q.get('source') or {}).get('parts') or [{}])[0]
    lab = p.get('label')
    if lab and lab != 'غير مذكور':
        return lab
    return 'بنك الدرس'


CSS = '''
 @page{size:A4;margin:0}
 html,body{background:#fff;margin:0;padding:0}
 body{font-family:"Noto Sans Arabic","Cairo","Tajawal","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
 .sheet{width:210mm;min-height:297mm;box-sizing:border-box;padding:16mm 14mm;background:#fff;color:#101828;
   box-shadow:none;margin:0;page-break-after:always}
 .sheet:last-child{page-break-after:auto}
 .top{display:flex;justify-content:space-between;align-items:flex-end;gap:8mm;
   border-bottom:1px solid #EAECF0;padding-bottom:4mm;margin-bottom:6mm}
 .brand{font-size:20px;font-weight:900;color:#6B2D8C;letter-spacing:.6px;line-height:1.1}
 .brand small{display:block;font-size:9.5px;font-weight:600;color:#98A2B3;letter-spacing:0;margin-top:1mm}
 .who{text-align:left;font-size:10px;color:#667085;line-height:1.9}
 .who b{color:#101828;font-weight:800}
 h2{font-size:17px;margin:0 0 2mm;color:#101828;font-weight:900;letter-spacing:0}
 .meta{font-size:10.5px;color:#667085;margin-bottom:6mm;padding-bottom:3mm;border-bottom:1px solid #F2F4F7}
 .meta b{color:#101828}
 .hint{font-size:10.5px;color:#667085;margin-bottom:5mm;padding:3mm 4mm;background:#F9FAFB;
   border:1px solid #EAECF0;border-radius:2mm}
 .sect{margin:5mm 0 3mm;padding:2.4mm 3mm;border-radius:2mm;font-weight:900;font-size:11.5px;
   border:1px solid transparent;page-break-after:avoid}
 .sect .n{font-weight:700;opacity:.8;margin-inline-start:2mm}
 .sect.e{background:#E7F6EE;color:#0F7B57;border-color:#CDEBDC}
 .sect.m{background:#FDF3E2;color:#9A6512;border-color:#F3E1C2}
 .sect.h{background:#FDECEC;color:#A3242B;border-color:#F6D5D6}
 .sect.o{background:#F9FAFB;color:#667085;border-color:#EAECF0}
 .pq{margin:0 0 3.2mm;page-break-inside:avoid}
 .pq .qt{font-size:12.4px;line-height:1.85;white-space:pre-line}
 .pq .qn{font-weight:900;color:#6B2D8C;margin-inline-end:2mm}
 .psrc{font-size:9px;color:#7C8798;margin:0.8mm 0 0;font-weight:600}
 .psrc::before{content:"· ";color:#D0D5DD}
 .pfig{max-width:100mm;max-height:70mm;display:block;margin:2mm auto;border:1px solid #EAECF0;border-radius:1.5mm}
 .popt-badge{display:flex;align-items:center;gap:2mm;margin:0.7mm 0}
 .popt-badge span{display:inline-flex;align-items:center;justify-content:center;width:7.6mm;height:7.6mm;border:1px solid #cbd5e1;border-radius:50%;font-family:"Noto Naskh Arabic";font-weight:700;font-size:17px;color:#6B2D8C;line-height:1}
 .popt{font-size:12.2px;line-height:2.5;margin:1.2mm 0;padding-inline-start:6mm;white-space:pre-line}
 .popt b{color:#6B2D8C;font-weight:900;margin-inline-end:1mm}
 .ansbox{margin:2mm 0 4mm;border:1px dashed #CBD5E1;border-radius:2mm;height:34mm;
   background:repeating-linear-gradient(#fff,#fff 7.6mm,#EEF2F6 7.6mm,#EEF2F6 7.8mm)}
 .ansbox.tall{height:92mm}
 .ansbox.tall.first{height:92mm}
 .pfig.sm{min-width:40mm;width:40mm;max-width:none}
 table.exqtab{width:100%;border-collapse:collapse;margin:2mm 0 3mm;font-size:11px}
 table.exqtab th,table.exqtab td{border:1px solid #CBD5E1;padding:1.4mm 2mm;text-align:right;vertical-align:top;white-space:pre-line}
 table.exqtab th{background:#F9FAFB;font-weight:800;color:#101828}
 .exqtail{margin:0 0 2mm;font-weight:800;color:#101828}
 table.key{width:100%;border-collapse:collapse;font-size:10.5px}
 table.key th,table.key td{border-bottom:1px solid #EAECF0;padding:2mm 2.4mm;text-align:right;vertical-align:top;white-space:pre-line}
 table.key th{background:#F9FAFB;color:#667085;font-size:9.5px;font-weight:800;border-bottom:1px solid #D0D5DD}
 table.key td.n{width:9mm;text-align:center;font-weight:900;color:#6B2D8C}
 table.key td.a{width:10mm;text-align:center;font-weight:900;color:#101828}
 .essaykey{margin:3mm 0 0;padding:3mm;border:1px solid #EAECF0;border-radius:2mm;background:#FCFCFD;font-size:10.5px;line-height:1.8}
 .essaykey .qh{font-weight:800;color:#101828;margin-bottom:1mm}
 .essaykey .mh{color:#0F7B57;font-weight:800;margin-top:1.5mm}
 .foot{margin-top:8mm;display:flex;justify-content:space-between;gap:6mm;font-size:8.5px;color:#98A2B3;
   border-top:1px solid #EAECF0;padding-top:2mm}
 .katex{direction:ltr;unicode-bidi:isolate;display:inline-block}
 bdi{direction:ltr;unicode-bidi:isolate}
'''

TAIL = '''<script src="../../vendor/katex/katex.min.js"></script>
<script src="../../vendor/katex/mhchem.min.js"></script>
<script src="../../vendor/katex/auto-render.min.js"></script>
<script>
try{renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false},{left:"\\\\(",right:"\\\\)",display:false}],throwOnError:false});}catch(e){}
</script></body></html>'''


def _figw():
    w = {}
    base = EX + '/figs/ph'
    if os.path.isdir(base):
        for slug in os.listdir(base):
            ip = os.path.join(base, slug, 'index.json')
            if not os.path.exists(ip):
                continue
            data = json.load(open(ip, encoding='utf-8'))
            if not isinstance(data, list):
                continue
            for f in data:
                if isinstance(f, dict) and f.get('ok'):
                    w['figs/ph/%s/%02d.png' % (slug, f['n'])] = (f.get('w') or 0, f.get('h') or 0)
    return w

FIGW = _figw()


def figs_html(q):
    lst = []
    if q.get('figure'):
        lst.append(q['figure'])
    lst += (q.get('figures') or [])
    out = []
    for f in lst:
        w = FIGW.get(f, (0, 0))[0]
        cls = 'pfig sm' if (w and w < 200) else 'pfig'
        out.append('<img class="%s" src="../../%s" alt="شكل السؤال">' % (cls, f))
    return ''.join(out)


def build(lesson, title, chapter, qs, secname, essay_only=False):
    mcq = [] if essay_only else [q for q in qs if q.get('type') != 'essay']
    ess = [q for q in qs if q.get('type') == 'essay']
    head = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>ASCEND · امتحان {esc(lesson)}</title>
<link rel="stylesheet" href="../../vendor/katex/katex.min.css">
<style>{CSS}</style></head><body>'''
    n = len(mcq) + len(ess)
    if not ess:
        what = 'كل سؤال اختيار من متعدد بأربعة خيارات'
    elif mcq:
        what = ar(len(mcq)) + ' اختيار من متعدد + ' + ar(len(ess)) + ' مقالي بمساحة إجابة'
    else:
        what = 'أسئلة مقالية بمساحة إجابة كاملة'
    p1 = [head, '<div class="sheet">',
          '<div class="top"><div class="brand">ASCEND<small>من تطوير محمد حموده · الثانوية العامة ٢٠٢٧</small></div>',
          f'<div class="who"><div>المادة: <b>الفيزياء</b></div><div>الباب: <b>{ar(chapter)}</b></div><div>الدرس: <b>{ltr(ar(esc(lesson)))}</b></div><div>القسم: <b>{esc(secname)}</b></div></div></div>',
          f'<h2>امتحان: {esc(title)}</h2>',
          f'<div class="meta">عدد الأسئلة: <b>{ar(n)}</b> · {what} · الإجابات في آخر الورقة</div>',
          '<div class="hint">اكتب اسمك: .................................................... · الوقت: ....................</div>']

    ORDER = [('easy', 'القسم الأول: أسئلة سهلة'), ('medium', 'القسم الثاني: أسئلة متوسطة'), ('hard', 'القسم الثالث: أسئلة صعبة')]

    def _d(q):
        d = str(q.get('diff') or '').lower()
        return d if d in ('easy', 'medium', 'hard') else 'other'

    groups = []
    for key, label in ORDER:
        g = [q for q in mcq if _d(q) == key]
        if g:
            groups.append((label, g))
    rest = [q for q in mcq if _d(q) == 'other']
    if rest:
        groups.append(('القسم الرابع: أسئلة متنوعة', rest))

    qi = 0
    for label, g in groups:
        cls = {'القسم الأول: أسئلة سهلة': 'e', 'القسم الثاني: أسئلة متوسطة': 'm',
               'القسم الثالث: أسئلة صعبة': 'h'}.get(label, 'o')
        p1.append('<div class="sect ' + cls + '">' + esc(label) + '<span class="n">' + ar(len(g)) + ' سؤال</span></div>')
        for q in g:
            qi += 1
            opts = ''.join(f'<div class="popt"><b>{o.get("k")})</b> {bd(o.get("t"))}</div>' for o in (q.get('options') or []))
            p1.append(f'<div class="pq"><div class="qt"><span class="qn">{ar(qi)})</span>{qfmt(q.get("question"), math=bd)}</div>'
                      f'<div class="psrc">المصدر: {esc(srcline(q))}</div>{figs_html(q)}{opts}</div>')
    if ess:
        p1.append('<div class="sect o">أسئلة مقالية<span class="n">' + ar(len(ess)) + ' سؤال</span></div>')
        firstess = True
        for q in ess:
            qi += 1
            box = ('ansbox tall first' if firstess else 'ansbox tall') if essay_only else 'ansbox'
            firstess = False
            p1.append(f'<div class="pq"><div class="qt"><span class="qn">{ar(qi)})</span>{qfmt(q.get("question"), math=bd)}</div>'
                      f'<div class="psrc">المصدر: {esc(srcline(q))}</div>{figs_html(q)}<div class="{box}"></div></div>')
    p1.append(f'<div class="foot"><span>ASCEND · امتحانات الفيزياء</span><span>{ltr(ar(esc(lesson)))} · الباب {ar(chapter)}</span></div></div>')

    p2 = ['<div class="sheet">',
          '<div class="top"><div class="brand">ASCEND<small>مفتاح الإجابة</small></div>',
          f'<div class="who"><div>الدرس: <b>{ltr(ar(esc(lesson)))}</b></div><div>عدد الأسئلة: <b>{ar(n)}</b></div></div></div>',
          f'<h2>الإجابات — {esc(title)}</h2>',
          '<div class="meta">الإجابة الصحيحة ثم شرح مختصر</div>']
    if mcq:
        p2.append('<table class="key"><tr><th>#</th><th>الإجابة</th><th>الشرح</th></tr>')
        i = 0
        for q in mcq:
            i += 1
            a = q.get('answer') if isinstance(q.get('answer'), str) else ''
            idx = {'أ': 0, 'ب': 1, 'ج': 2, 'د': 3}.get(a, -1)
            o = q.get('options') or []
            txt = ''
            if 0 <= idx < len(o):
                txt = o[idx].get('t') if isinstance(o[idx], dict) else o[idx]
            p2.append(f'<tr><td class="n">{ar(i)}</td><td class="a">{esc(a)}<div style="font-weight:400;color:#334155;font-size:10px">{bd(txt)}</div></td>'
                      f'<td>{bd(q.get("explanation"))}</td></tr>')
        p2.append('</table>')
    if ess:
        p2.append('<div class="sect o">أسئلة مقالية — راجعها بنفسك</div>')
        j = 0
        for q in ess:
            j += 1
            p2.append(f'<div class="essaykey"><div class="qh">{ar(j)}) {qfmt(q.get("question"), math=bd)}</div>'
                      f'<div class="mh">الإجابة النموذجية (من المصدر)</div><div>{bd(q.get("answer_model") or q.get("answer"))}</div></div>')
    p2.append(f'<div class="foot"><span>ASCEND · مفتاح الإجابة</span><span>{esc(lesson)}</span></div></div>')
    return ''.join(p1) + ''.join(p2) + TAIL


SEC_NAMES = {'past': 'أسئلة السنوات الماضية والاسترشادي', 'ext': 'أسئلة وأفكار خارجية', 'essay': 'أسئلة مقالية', 'all': 'كل الأسئلة'}


def ltr(s):
    """يخلي «٧-١» تظهر بالترتيب المنطقي جوه نص عربي (الأرقام الهندية + الشرطة بتتقلب في RTL)."""
    return f'<span style="direction:ltr;unicode-bidi:bidi-override">{s}</span>'


LAYER_BAD = ('عىل', 'إىل', 'اإل', 'األ', 'اآل')


def layer_bad(path):
    """طبقة نص الـPDF فيها «لا» بالترتيب البصري (Chrome بيكتب الليجاتشر كده)."""
    try:
        t = subprocess.run(['pdftotext', path, '-'], capture_output=True, text=True, timeout=180).stdout
    except Exception:
        return False
    return any(b in t for b in LAYER_BAD)


def render(tag, html_text):
    hp = f'{GEN}/ph-{tag}.html'
    open(hp, 'w', encoding='utf-8').write(html_text)
    pdf = f'{OUT}/ph-{tag}.pdf'
    ud = f'/tmp/crc-{tag}'
    subprocess.run(['google-chrome', '--headless', '--disable-gpu', '--no-sandbox',
                    f'--user-data-dir={ud}', '--disable-dev-shm-usage',
                    '--no-pdf-header-footer', '--virtual-time-budget=8000',
                    f'--print-to-pdf={pdf}', 'file://' + hp], capture_output=True, timeout=300)
    if os.path.exists(pdf):
        tmp = pdf + '.small'
        for preset in ('/ebook', '/prepress'):
            subprocess.run(['gs', '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.5', '-dPDFSETTINGS=' + preset,
                            '-dNOPAUSE', '-dQUIET', '-dBATCH', f'-sOutputFile={tmp}', pdf],
                           capture_output=True, timeout=300)
            if os.path.exists(tmp) and os.path.getsize(tmp) > 8000:
                os.replace(tmp, pdf)
            elif os.path.exists(tmp):
                os.remove(tmp)
            if not layer_bad(pdf):
                break
        if layer_bad(pdf):
            print('LAYER-FAIL ' + tag, flush=True)
            raise RuntimeError('انقلاب لام-ألف في طبقة النص: ' + pdf)
    ok = os.path.exists(pdf) and os.path.getsize(pdf) > 8000
    print(('ok ' if ok else 'FAIL ') + tag, os.path.getsize(pdf) if os.path.exists(pdf) else 0, flush=True)
    return ok


def main(only=None):
    idx = json.load(open(EX + '/bank/index.json', encoding='utf-8'))
    idx = [r for r in idx if str(r.get('file', '')).startswith('ph-')]
    os.makedirs(GEN, exist_ok=True)
    lessons = {}
    for row in idx:
        lessons.setdefault(row['lesson'], {})[row.get('section')] = row
    done = 0
    for lesson, secs in sorted(lessons.items(), key=lambda kv: [int(x) for x in kv[0].split('-')]):
        allqs = []
        for s2 in ('past', 'ext'):
            r2 = secs.get(s2)
            if r2:
                allqs += json.load(open(f"{EX}/bank/{r2['file']}", encoding='utf-8')).get('questions', [])
        if allqs and (not only or lesson in only):
            h = build(lesson, lessons[lesson][sorted(secs)[0]].get('title') or lesson, secs[sorted(secs)[0]].get('chapter'), allqs, SEC_NAMES['all'])
            render(lesson, h)
            done += 1
        for sec in ('past', 'ext'):
            row = secs.get(sec)
            if not row:
                continue
            tag = lesson + '-' + sec
            if only and tag not in only:
                continue
            bank = json.load(open(f"{EX}/bank/{row['file']}", encoding='utf-8'))
            qs = bank.get('questions', [])
            if not qs:
                continue
            h = build(lesson, row.get('title') or lesson, row.get('chapter'), qs, SEC_NAMES[sec])
            render(tag, h)
            done += 1
        row = secs.get('ext')
        if row:
            tag = lesson + '-essay'
            if not only or tag in only:
                bank = json.load(open(f"{EX}/bank/{row['file']}", encoding='utf-8'))
                ess = [q for q in bank.get('questions', []) if q.get('type') == 'essay']
                if ess:
                    h = build(lesson, row.get('title') or lesson, row.get('chapter'), ess, SEC_NAMES['essay'], essay_only=True)
                    render(tag, h)
                    done += 1
    print('تم:', done)


if __name__ == '__main__':
    main(sys.argv[1:] or None)
