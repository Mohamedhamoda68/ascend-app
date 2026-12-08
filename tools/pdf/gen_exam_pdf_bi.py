#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد ورقة امتحان A4 للأحياء والجيولوجيا من exam/bank/bi-*.json و geo-*.json.
ورقة واحدة لكل امتحان: الأسئلة بالترتيب (اختيار من متعدد + ترجمة + مقالي بمساحة إجابة).
مفيش صفحة مفتاح إجابة لأن بنوك العربي والإنجليزي من غير مفتاح (answer = null).
اسم الملف زي ما التطبيق بينادي عليه: exam/pdf/<subject>-<lesson>-<section>.pdf
"""
import json, os, re, subprocess, sys, html

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from qhtml import fmt as qfmt

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EX = R + '/exam'
OUT = EX + '/pdf'
GEN = OUT + '/_gen_papers'

AR_DIGITS = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')


def ar(x):
    return str(x).translate(AR_DIGITS)


ARCLS = r'\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff'
ATOM = re.compile(r'\([^()' + ARCLS + r']{1,60}?\)|[^' + ARCLS + r']+')
HASAR = re.compile('[' + ARCLS + ']')


def esc(s):
    return html.escape(str(s or ''), quote=False)


def bd(s):
    """bdi حول المقاطع اللاتينية جوه سياق عربي."""
    s = esc(s)
    out, i = [], 0
    for m in ATOM.finditer(s):
        out.append(s[i:m.start()])
        seg = m.group(0)
        core = seg.strip()
        if re.search(r'[A-Za-z0-9$]', core):
            lead = seg[:len(seg) - len(seg.lstrip())]
            trail = seg[len(seg.rstrip()):]
            out.append(lead + '<bdi dir="ltr">' + core + '</bdi>' + trail)
        else:
            out.append(seg)
        i = m.end()
    out.append(s[i:])
    return ''.join(out)


def qtext(t):
    """نص السؤال: لو كله إنجليزي يتحط في عنصر LTR معزول."""
    t = str(t or '')
    if HASAR.search(t):
        return qfmt(t, math=bd)
    t = re.sub(r'[ \t]*\n[ \t]*', ' ', t).strip()
    return '<span class="ltrq" dir="ltr">' + qfmt(t, math=bd) + '</span>'


def srcline(q):
    try:
        p = ((q.get('source') or {}).get('parts') or [{}])[0]
        lab = p.get('label')
        if lab and lab != 'غير مذكور':
            return lab
    except Exception:
        pass
    return 'بنك الدرس'


CSS = '''
 @page{size:A4;margin:0}
 html,body{background:#fff;margin:0;padding:0}
 body{font-family:"Noto Sans Arabic","Cairo","Tajawal","Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
 .sheet{width:210mm;min-height:297mm;box-sizing:border-box;padding:16mm 14mm;background:#fff;color:#101828;
   margin:0;page-break-after:always}
 .sheet:last-child{page-break-after:auto}
 .top{display:flex;justify-content:space-between;align-items:flex-end;gap:8mm;
   border-bottom:1px solid #EAECF0;padding-bottom:4mm;margin-bottom:6mm}
 .brand{font-size:20px;font-weight:900;color:#6B2D8C;letter-spacing:.6px;line-height:1.1}
 .brand small{display:block;font-size:9.5px;font-weight:600;color:#98A2B3;letter-spacing:0;margin-top:1mm}
 .who{text-align:left;font-size:10px;color:#667085;line-height:1.9}
 .who b{color:#101828;font-weight:800}
 h2{font-size:17px;margin:0 0 2mm;color:#101828;font-weight:900}
 .meta{font-size:10.5px;color:#667085;margin-bottom:6mm;padding-bottom:3mm;border-bottom:1px solid #F2F4F7}
 .meta b{color:#101828}
 .hint{font-size:10.5px;color:#667085;margin-bottom:4mm;padding:3mm 4mm;background:#F9FAFB;
   border:1px solid #EAECF0;border-radius:2mm}
 .psg{margin:0 0 3mm;padding:3.5mm 4mm;background:#FCFCFD;border:1px solid #EAECF0;border-radius:2mm;
   font-size:11.2px;line-height:1.9;page-break-inside:auto}
 .psg b{display:block;font-size:10.5px;color:#6B2D8C;margin-bottom:1.5mm}
 .psg + .pq{page-break-inside:auto;break-inside:auto}
 .sect{margin:5mm 0 3mm;padding:2.4mm 3mm;border-radius:2mm;font-weight:900;font-size:11.5px;
   border:1px solid #EAECF0;background:#F9FAFB;color:#475467;page-break-after:avoid}
 .sect .n{font-weight:700;opacity:.8;margin-inline-start:2mm}
 .pq{margin:0 0 3.2mm;page-break-inside:avoid;break-inside:avoid;orphans:4;widows:4}
 .pq .qt{font-size:12.4px;line-height:1.85;white-space:pre-line}
 .pq .qn{font-weight:900;color:#6B2D8C;margin-inline-end:2mm}
 .ltrq{direction:ltr;unicode-bidi:isolate;text-align:left;display:inline-block;vertical-align:top;max-width:100%}
 .pq .qt:has(.ltrq){white-space:normal;direction:ltr;text-align:left}
 .psrc{font-size:9px;color:#7C8798;margin:0.8mm 0 0;font-weight:600}
 .psrc::before{content:"· ";color:#D0D5DD}
 .tagt{display:inline-block;font-size:9.5px;font-weight:800;color:#4338CA;background:#EEF2FF;
   border-radius:1.4mm;padding:0.6mm 2mm;margin-bottom:1.5mm}
 .popt{font-size:12.2px;line-height:1.8;margin:0.5mm 0;padding-inline-start:6mm;white-space:pre-line}
 .popt b{color:#6B2D8C;font-weight:900;margin-inline-end:1mm}
 .ansbox{margin:2mm 0 4mm;border:1px dashed #CBD5E1;border-radius:2mm;height:34mm;
   background:repeating-linear-gradient(#fff,#fff 7.6mm,#EEF2F6 7.6mm,#EEF2F6 7.8mm)}
 .ansbox.tall{height:92mm}
 .foot{margin-top:8mm;display:flex;justify-content:space-between;gap:6mm;font-size:8.5px;color:#98A2B3;
   border-top:1px solid #EAECF0;padding-top:2mm}
 .fig img{max-width:78mm;max-height:62mm;display:block;margin:1.5mm 0;border:1px solid #EAECF0;border-radius:1.5mm}
 .keyrow{display:flex;gap:3mm;font-size:11.5px;line-height:1.8;padding:1.2mm 0;border-bottom:1px solid #F2F4F7}
 .keyrow b{color:#6B2D8C;min-width:9mm}
 .keyrow .ka{font-weight:900;min-width:7mm}
 .keyrow .ke{color:#475467;flex:1}
 bdi{direction:ltr;unicode-bidi:isolate}
 .katex{direction:ltr;unicode-bidi:isolate;display:inline-block}
'''

TAIL = '''<script src="../../../vendor/katex/katex.min.js"></script>
<script src="../../../vendor/katex/auto-render.min.js"></script>
<script>
try{renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});}catch(e){}
</script></body></html>'''


def build(subject, sid, lesson, title, section_name, bank):
    qs = bank.get('questions') or []
    psg = {p['id']: p.get('text', '') for p in (bank.get('passages') or []) if p.get('id')}
    mcq = [q for q in qs if q.get('type') != 'essay']
    ess = [q for q in qs if q.get('type') == 'essay']
    tr = [q for q in mcq if q.get('type') == 'translation']
    n = len(qs)
    head = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>ASCEND · {esc(subject)} · {esc(title)}</title>
<link rel="stylesheet" href="../../../vendor/katex/katex.min.css">
<style>{CSS}</style></head><body>'''
    p = [head, '<div class="sheet">',
         '<div class="top"><div class="brand">ASCEND<small>من تطوير محمد حموده · الثانوية العامة ٢٠٢٧</small></div>',
         f'<div class="who"><div>المادة: <b>{esc(subject)}</b></div><div>الورقة: <b>{esc(title)}</b></div>'
         f'<div>القسم: <b>{esc(section_name)}</b></div><div>عدد الأسئلة: <b>{ar(n)}</b></div></div></div>',
         f'<h2>{esc(title)}</h2>',
         f'<div class="meta">عدد الأسئلة: <b>{ar(n)}</b> · ' + (
             f'اختيار من متعدد <b>{ar(len(mcq))}</b>' + (f' · منها <b>{ar(len(tr))}</b> ترجمة' if tr else '') +
             (f' · مقالي <b>{ar(len(ess))}</b>' if ess else '') if mcq else 'أسئلة مقالية') + '</div>',
         '<div class="hint">اكتب اسمك: .................................................... · الوقت: ....................</div>']

    if mcq:
        p.append('<div class="sect">أسئلة الاختيار من متعدد<span class="n">' + ar(len(mcq)) + ' سؤال</span></div>')
    last_psg = None
    i = 0
    for q in mcq:
        i += 1
        pid = q.get('passage_id')
        if pid and pid != last_psg and psg.get(pid):
            p.append('<div class="psg"><b>القطعة</b>' + qfmt(psg[pid], math=bd) + '</div>')
            last_psg = pid
        tag = ''
        if q.get('type') == 'translation':
            tag = '<div class="tagt">' + ('ترجمة: عربي ← إنجليزي' if q.get('direction') == 'ar-en' else 'ترجمة: إنجليزي ← عربي') + '</div>'
        opts = ''.join(f'<div class="popt"><b>{esc(o.get("k"))})</b> {bd(o.get("t"))}</div>' for o in (q.get('options') or []))
        fig = ''
        if q.get('figure'):
            fig = '<div class="fig"><img src="../../' + esc(q.get("figure")) + '"></div>'
        p.append(f'<div class="pq">{tag}<div class="qt"><span class="qn">{ar(i)})</span>{qtext(q.get("question"))}</div>'
                 f'{fig}<div class="psrc">المصدر: {esc(srcline(q))}</div>{opts}</div>')
    if ess:
        p.append('<div class="sect">أسئلة مقالية<span class="n">' + ar(len(ess)) + ' سؤال</span></div>')
        for q in ess:
            i += 1
            p.append(f'<div class="pq"><div class="qt"><span class="qn">{ar(i)})</span>{qtext(q.get("question"))}</div>'
                     f'<div class="psrc">المصدر: {esc(srcline(q))}</div><div class="ansbox tall"></div></div>')
    p.append(f'<div class="foot"><span>ASCEND · امتحانات {esc(subject)}</span><span>{esc(title)}</span></div></div>')
    keyed = [q for q in mcq if q.get('answer')]
    if keyed:
        p.append('<div class="sheet"><div class="top"><div class="brand">ASCEND<small>من تطوير محمد حموده · الثانوية العامة ٢٠٢٧</small></div>'
                 f'<div class="who"><div>المادة: <b>{esc(subject)}</b></div><div>الورقة: <b>{esc(title)}</b></div>'
                 f'<div>مفتاح الإجابة</div></div></div>')
        p.append('<h2>مفتاح الإجابة</h2>')
        for j, q in enumerate(mcq, 1):
            if not q.get('answer'):
                continue
            expl = q.get('explanation') or ''
            p.append('<div class="keyrow"><b>' + ar(j) + ')</b><span class="ka">' + esc(q.get('answer')) + '</span>'
                     + ('<span class="ke">' + bd(expl) + '</span>' if expl else '') + '</div>')
        p.append(f'<div class="foot"><span>ASCEND · امتحانات {esc(subject)}</span><span>{esc(title)} · مفتاح الإجابة</span></div></div>')
    return ''.join(p) + TAIL


LAYER_BAD = ('عىل', 'إىل', 'اإل', 'األ', 'اآل')


def layer_bad(path):
    """طبقة نص الـPDF فيها «لا» بالترتيب البصري (Chrome بيكتب الليجاتشر كده)."""
    try:
        t = subprocess.run(['pdftotext', path, '-'], capture_output=True, text=True, timeout=180).stdout
    except Exception:
        return False
    return any(b in t for b in LAYER_BAD)


def render(name, html_text):
    os.makedirs(GEN, exist_ok=True)
    hp = f'{GEN}/{name}.html'
    open(hp, 'w', encoding='utf-8').write(html_text)
    pdf = f'{OUT}/{name}.pdf'
    ud = f'/tmp/crp-{name}'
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
            print('LAYER-FAIL ' + name, flush=True)
            raise RuntimeError('انقلاب لام-ألف في طبقة النص: ' + pdf)
    ok = os.path.exists(pdf) and os.path.getsize(pdf) > 8000
    print(('ok ' if ok else 'FAIL ') + name, os.path.getsize(pdf) if os.path.exists(pdf) else 0, flush=True)
    return ok


SUBJECTS = {'bi': 'الأحياء', 'geo': 'الجيولوجيا'}
SEC_NAMES = {'past': 'أسئلة السنوات الماضية والاسترشادي', 'ext': 'أسئلة وأفكار خارجية'}


def main(only=None):
    idx = json.load(open(EX + '/bank/index.json', encoding='utf-8'))
    idx = [r for r in idx if str(r.get('file', '')).startswith(('bi-', 'geo-'))]
    done = 0
    for row in sorted(idx, key=lambda r: (str(r.get('subject')), r.get('chapter') or 0)):
        f = row['file']
        sid = 'bi' if f.startswith('bi-') else 'geo'
        sec = row.get('section') or 'past'
        name = f"{sid}-{row['lesson']}-{sec}"
        if only and name not in only:
            continue
        bank = json.load(open(f'{EX}/bank/{f}', encoding='utf-8'))
        h = build(SUBJECTS[sid], sid, row['lesson'], row.get('title') or row['lesson'],
                  SEC_NAMES.get(sec, sec), bank)
        if render(name, h):
            done += 1
    print('تم:', done)


if __name__ == '__main__':
    main(sys.argv[1:] or None)
