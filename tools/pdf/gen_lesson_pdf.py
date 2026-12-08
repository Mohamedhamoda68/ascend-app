#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد شرح الدروس (ASCEND) — من JSON لـ PDF بنفس تصميم دروس التطبيق.

الاستخدام:
    python3 tools/pdf/gen_lesson_pdf.py                 # كل الملفات في units/<subj>/src/*.json
    python3 tools/pdf/gen_lesson_pdf.py geo_1-3 ...     # دروس محددة بالـ key

المخرج: units/<subj>/<key>_sharh_v<n>.pdf
الخطوات الإلزامية: WeasyPrint → gs (/ebook ثم /prepress) → بوابة pdftotext
(نفس بوابة commit e8eb817d: ترفض أي PDF طبقة نصه فيها لام-ألف بالترتيب البصري).

المولّد مش مربوط بعدد دروس ولا بأبواب معيّنة: أي JSON فيه key/unit/title/sections
بيتولد لوحده، فإضافة الباب الرابع والخامس بعدين مجرد ملفات جديدة في src/.
"""
import json
import os
import re
import subprocess
import sys
import html

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

ARCLS = r'\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff'
# رقم لاتيني أو عربي، ومعه % أو ° أو فاصل داخلي (1-3 / 3d / 12° / 66%)
NUM = re.compile(r'(?<![\w])([0-9\u0660-\u0669][0-9\u0660-\u0669A-Za-z.,:/\\-]*\s?[%°]?)(?![\w])')

LAYER_BAD = ('عىل', 'إىل', 'اإل', 'األ', 'اآل')


BANK = None


def bank():
    """بنك أسئلة المادة: id ← السؤال وأوبشناته وإجابته، زي ما هي في exam/bank.

    أسئلة «اختبر نفسك» بتتجاب بالـid من البنك مش بتتكتب بالإيد، فمفيش
    احتمال نقل غلط في نص السؤال ولا في الاختيارات ولا في الإجابة.
    """
    global BANK
    if BANK is None:
        BANK = {}
        import glob
        for f in sorted(glob.glob(os.path.join(R, 'exam', 'bank', '*.json'))):
            try:
                d = json.load(open(f, encoding='utf-8'))
            except Exception:
                continue
            if not isinstance(d, dict):
                continue
            for q in d.get('questions') or []:
                if q.get('id'):
                    BANK[q['id']] = q
    return BANK


def question(item):
    """سؤال اختبر نفسك: إما id في البنك، أو سؤال مكتوب جوه الدرس."""
    if item.get('id'):
        q = bank().get(item['id'])
        if not q:
            raise SystemExit('سؤال مش موجود في البنك: ' + item['id'])
        return {'q': q['question'], 'opts': [(o['k'], o['t']) for o in q['options']],
                'ans': q.get('answer') or '', 'why': item.get('why') or '', 'id': item['id'],
                'fig': q.get('figure')}
    return item


def esc(s):
    return html.escape(str(s if s is not None else ''), quote=False)


def bd(s):
    """يحوّل كل رقم/رمز لاتيني جوه نص عربي لعنصر LTR معزول بـ bidi-override.

    أي رقم أو إشارة درس لازم تكون ملفوفة بـ direction:ltr;unicode-bidi:bidi-override
    وإلا الترتيب بيتقلب في العربي (1-3 تطلع 3-1).
    اللي بيتكتب بين [[]] بيتلف كله بالغلاف ده (للرموز اللي مش رقم زي Geo أو 3d).
    """
    parts = re.split(r'(\[\[.*?\]\])', str(s if s is not None else ''))
    out = []
    for p in parts:
        if p.startswith('[[') and p.endswith(']]'):
            out.append('<span class="bd" dir="ltr">' + esc(p[2:-2]) + '</span>')
        else:
            out.append(NUM.sub(lambda m: '<span class="bd" dir="ltr">' + m.group(1).strip() + '</span>', esc(p)))
    return ''.join(out)


def stem(t):
    """نص السؤال: لافتة الامتحان في آخره (دور أول ٢٣، استرشادي ٢٥) تتلف في عنصر ممنوع يتكسر."""
    t = str(t or '')
    m = re.match(r'^(.*?)(\s*\([^()]*\)\s*)$', t, re.S)
    if m:
        return bd(m.group(1)) + '<span class="lbl">' + bd(m.group(2)) + '</span>'
    return bd(t)


def table(t):
    head = ''.join('<th>' + bd(h) + '</th>' for h in t.get('head') or [])
    rows = ''
    for row in t.get('rows') or []:
        rows += '<tr>' + ''.join('<td>' + bd(c) + '</td>' for c in row) + '</tr>'
    out = '<table>'
    if head:
        out += '<thead><tr>' + head + '</tr></thead>'
    out += '<tbody>' + rows + '</tbody></table>'
    if t.get('cap'):
        out += '<div class="cap">' + bd(t['cap']) + '</div>'
    return out


def blocks(items):
    out = []
    for b in items or []:
        t = b.get('t')
        if t == 'p':
            out.append('<p>' + bd(b.get('x')) + '</p>')
        elif t == 'lead':
            out.append('<p class="lead">' + bd(b.get('x')) + '</p>')
        elif t == 'table':
            out.append(table(b))
        elif t == 'list':
            out.append('<ul class="bl">' + ''.join('<li>' + bd(i) + '</li>' for i in b.get('items') or []) + '</ul>')
        elif t == 'note':
            out.append('<div class="note"><b>ملاحظة</b> ' + bd(b.get('x')) + '</div>')
        elif t == 'trap':
            out.append('<div class="trap"><b>مصيدة الامتحان</b>'
                       + ''.join('<div class="ti">' + bd(i) + '</div>' for i in b.get('items') or []) + '</div>')
        elif t == 'fig':
            src = b['src']
            out.append('<div class="fig"><img src="' + esc(figsrc(src)) + '">'
                       + ('<div class="cap">' + bd(b['cap']) + '</div>' if b.get('cap') else '') + '</div>')
        elif t == 'hr':
            out.append('<div class="hr"></div>')
        elif t == 'video':
            v = b.get('v') or {}
            if v.get('url'):
                out.append('<div class="video"><b>فيديو الدرس</b><div class="vt">'
                           + bd(v.get('title') or 'شرح الدرس بالفيديو') + '</div>'
                           + '<div class="vu">' + esc(v['url']) + '</div></div>')
        else:
            raise SystemExit('نوع بلوك مش معروف: %r' % (t,))
    return ''.join(out)


CSS = '''
@page {
  size: A4;
  margin: 15mm 13mm 17mm 13mm;
  @top-right { content: "%(runhead)s"; font-family: "Noto Naskh Arabic"; font-size: 7.8pt; color: #8AA09C; }
  @bottom-center { content: "%(foot)s"; font-family: "Noto Naskh Arabic"; font-size: 7.8pt; color: #8AA09C; }
}
@page :first { @top-right { content: "%(runhead)s"; } }
html, body { margin: 0; padding: 0; background: #fff; }
body { font-family: "Noto Naskh Arabic", "Liberation Serif", serif; direction: rtl;
       color: #16302B; font-size: 11.3pt; line-height: 1.84; }
h1 { font-size: 22pt; line-height: 1.45; color: #0B4F45; text-align: center;
     margin: 6mm 0 1mm; font-weight: bold; }
.sub { text-align: center; color: #7C918D; font-size: 10pt; margin: 0 0 4mm; }
.chips { text-align: center; margin: 0 0 5mm; }
.chip { display: inline-block; border: 1px solid #CFDFDB; border-radius: 99px;
        padding: 0.6mm 3mm; font-size: 8.6pt; color: #4B615D; margin: 0 1mm; background: #fff; }
.outcomes { background: #F4F9F8; border-radius: 2mm; padding: 3mm 5mm; margin: 0 0 4mm; }
.outcomes b.ttl { display: block; text-align: center; color: #0B4F45; font-size: 11.2pt; margin-bottom: 1mm; }
.outcomes ul { margin: 0; padding: 0 4mm 0 0; list-style: none; }
.outcomes li { font-size: 10.4pt; line-height: 1.75; margin: 0.4mm 0; }
.outcomes li:before { content: "•"; color: #0B4F45; margin-left: 2mm; }
.idea { background: #0B4F45; color: #fff; border-radius: 2mm; padding: 3mm 5mm; margin: 0 0 3mm; }
.idea b { display: block; text-align: center; font-size: 10.6pt; margin-bottom: 1mm; }
.idea div { font-size: 10.4pt; line-height: 1.8; text-align: center; }
.sec { background: #0B4F45; color: #fff; font-weight: bold; font-size: 11.4pt;
       padding: 1.2mm 3.5mm; border-radius: 1.2mm; margin: 5mm 0 2mm;
       break-after: avoid; page-break-after: avoid; }
p { margin: 0 0 1.6mm; text-align: justify; }
p.lead { color: #0B4F45; }
.bd { direction: ltr; unicode-bidi: bidi-override; font-family: "Liberation Serif", serif; }
table { width: 100%%; border-collapse: collapse; margin: 2mm 0 1mm;
        break-inside: avoid; page-break-inside: avoid; }
th { background: #EAF2F0; border: 1px solid #CFDFDB; padding: 1mm 2mm;
     font-size: 10pt; font-weight: bold; text-align: center; color: #0B4F45; }
td { border: 1px solid #DCE6E3; padding: 1mm 2mm; font-size: 10pt; text-align: center; }
td.r { text-align: right; }
.cap { font-size: 8.8pt; color: #7C918D; text-align: center; margin: 0.5mm 0 3mm; }
.note { background: #F4F9F8; border-right: 1mm solid #0B4F45; padding: 1.6mm 3mm;
        font-size: 10.2pt; margin: 2mm 0; break-inside: avoid; }
.note b { color: #0B4F45; }
.trap { background: #FDF4F3; border: 1px solid #EBD3D0; border-radius: 1.6mm;
        padding: 2mm 4mm; margin: 2.5mm 0; break-inside: avoid; page-break-inside: avoid; }
.trap b { display: block; text-align: center; color: #B3261E; font-size: 10.6pt; margin-bottom: 1mm; }
.trap .ti { font-size: 10.2pt; line-height: 1.8; margin: 0.6mm 0; }
.trap .ti:before { content: "•"; color: #B3261E; margin-left: 2mm; }
ul.bl { margin: 1mm 0 2mm; padding: 0 5mm 0 0; }
ul.bl li { font-size: 10.6pt; line-height: 1.85; }
.fig { text-align: center; margin: 2mm 0 1mm; break-inside: avoid; page-break-inside: avoid; }
.fig img { max-width: 92%%; max-height: 62mm; }
.hr { border-top: 1px solid #DCE6E3; margin: 3mm 0; }
.video { border: 1px solid #CFDFDB; border-radius: 1.6mm; padding: 2mm 4mm; margin: 3mm 0;
         background: #fff; break-inside: avoid; }
.video b { color: #0B4F45; }
.video .vt { font-size: 10.2pt; }
.video .vu { font-size: 9pt; color: #4B615D; direction: ltr; unicode-bidi: bidi-override;
             font-family: "Liberation Serif", serif; text-align: left; }
.test .q { margin: 0 0 2mm; break-inside: avoid; page-break-inside: avoid; }
.test .q:first-child { break-before: avoid; page-break-before: avoid; }
.test .qt { font-size: 10.6pt; }
.test .lbl { white-space: nowrap; }
.test .fig { margin: 1.5mm 0; }
.test .fig img { max-height: 36mm; }
.test .qn { color: #0B4F45; font-weight: bold; margin-left: 1.5mm; }
.test .gen { display: inline-block; font-size: 7.4pt; color: #7C918D; border: 1px solid #CFDFDB;
            border-radius: 99px; padding: 0 1.6mm; margin: 0 1.2mm 0 0; vertical-align: 1.5px; }
.test .opt { font-size: 10.2pt; line-height: 1.62; padding-right: 5mm; }
.test .opt b { color: #0B4F45; }
.test .ans { font-size: 9.8pt; color: #4B615D; padding-right: 5mm; }
.test .ans b { color: #0B4F45; }
.src { font-size: 8.6pt; color: #8AA09C; margin-top: 2mm; border-top: 1px solid #DCE6E3; padding-top: 1.5mm;
       break-before: avoid; page-break-before: avoid; }
'''


def figsrc(src):
    rel = src[5:] if src.startswith('exam/') else src
    if rel.startswith('figs/'):
        rel = rel[5:]
    cand = os.path.join(R, 'exam', 'figs', 'clean', rel)
    if os.path.exists(cand):
        return 'exam/figs/clean/' + rel
    return src


def build(lesson, pages=None):
    subj = lesson.get('subject') or 'جيولوجيا'
    unit = lesson.get('unit') or {}
    runhead = subj + ' · ' + (unit.get('title') or '')
    n = lesson['n']
    title = lesson['title']
    foot = ('صفحة <span class="pn"></span> من <span class="pt"></span> · من تطوير محمد حموده · ASCEND · '
            + subj + ' · ' + (unit.get('title') or '') + ' · \u2066' + n + '\u2069 ' + title)

    secs = lesson.get('sections') or []
    nq = len(lesson.get('test') or [])
    chips = [str(nq) + ' سؤال اختيار']
    if lesson.get('essay'):
        chips.append(str(len(lesson['essay'])) + ' أسئلة مقالية')
    chips.append(str(len(secs)) + ' أقسام')
    if pages:
        chips.append(str(pages) + ' صفحات')

    body = ['<h1>' + bd('شرح ASCEND — ' + n + ' ' + title) + '</h1>',
            '<div class="sub">شرح كامل من التطبيق</div>',
            '<div class="chips">' + ''.join('<span class="chip">' + bd(c) + '</span>' for c in chips) + '</div>']
    if lesson.get('outcomes'):
        body.append('<div class="outcomes"><b class="ttl">ماذا تخرج به من الدرس؟</b><ul>'
                    + ''.join('<li>' + bd(o) + '</li>' for o in lesson['outcomes']) + '</ul></div>')
    if lesson.get('idea'):
        body.append('<div class="idea"><b>فكرة الدرس في سطر</b><div>' + bd(lesson['idea']) + '</div></div>')
    if lesson.get('video'):
        body.append(blocks([{'t': 'video', 'v': lesson['video']}]))
    for i, s in enumerate(secs, 1):
        body.append('<div class="sec">' + bd('.%d %s' % (i, s['h'])) + '</div>')
        body.append(blocks(s.get('blocks')))
    if lesson.get('test'):
        body.append('<div class="sec testsec">' + bd('.%d اختبر نفسك' % (len(secs) + 1)) + '</div>')
        body.append('<div class="test">')
        for i, raw in enumerate(lesson['test'], 1):
            q = question(raw)
            opts = ''.join('<div class="opt"><b>' + bd(k) + ')</b> ' + bd(t) + '</div>' for k, t in q.get('opts') or [])
            why = q.get('why')
            ans = ('<div class="ans"><b>الإجابة:</b> ' + bd(q.get('ans') or '')
                   + (' — ' + bd(why) if why else '') + '</div>')
            fig = ('<div class="fig"><img src="' + esc(figsrc(q['fig'])) + '"></div>' if q.get('fig') else '')
            gen = '' if q.get('id') else '<span class="gen">' + bd('مولّد') + '</span>'
            body.append('<div class="q"><div class="qt"><span class="qn">' + bd(str(i) + '.') + '</span>'
                        + gen + stem(q['q']) + '</div>' + fig + opts + ans + '</div>')
        body.append('</div>')
    if lesson.get('sources'):
        body.append('<div class="src">' + bd('مصادر الدرس: ' + lesson['sources']) + '</div>')

    css = CSS % {'runhead': runhead, 'foot': foot}
    # عدّاد الصفحات في الفوتر: WeasyPrint بيحسبها من counter(page)/counter(pages)
    css = css.replace('<span class="pn"></span>', '" counter(page) "').replace('<span class="pt"></span>', '" counter(pages) "')
    css = re.sub(r'content: "([^"]*)" counter\(page\) "([^"]*)" counter\(pages\) "([^"]*)"',
                 lambda m: 'content: "%s" counter(page) "%s" counter(pages) "%s"' % (m.group(1), m.group(2), m.group(3)), css)
    return ('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">'
            '<title>' + esc(title) + '</title><style>' + css + '</style></head><body>'
            + ''.join(body) + '</body></html>')


def layer_text(path):
    return subprocess.run(['pdftotext', path, '-'], capture_output=True, text=True, timeout=180).stdout


def norm(t):
    """يشيل علامات الاتجاه والترقيم والمسافات قبل مقارنة الطبقة بالنص الأصلي."""
    return re.sub(r'[^0-9A-Za-z\u0621-\u064a]', '', t)


def layer_bad(path, must=()):
    """بوابة طبقة النص: لام-ألف مقلوبة، مربعات فاضية، أو نص الدرس مش موجود."""
    t = layer_text(path)
    if any(b in t for b in LAYER_BAD):
        return 'لام-ألف مقلوبة'
    if '\ufffd' in t or '□□' in t:
        return 'حروف مش متسطّبة'
    flat = norm(t)
    for m in must:
        if norm(m) and norm(m) not in flat:
            return 'نص ناقص من الطبقة: ' + m
    return None


def npages(path):
    try:
        out = subprocess.run(['pdfinfo', path], capture_output=True, text=True, timeout=60).stdout
        return int(re.search(r'^Pages:\s+(\d+)', out, re.M).group(1))
    except Exception:
        return None


def render(lesson, outdir):
    from weasyprint import HTML
    key = lesson['key']
    ver = lesson.get('v', 1)
    pdf = os.path.join(outdir, '%s_sharh_v%d.pdf' % (key, ver))
    must = [lesson['title']] + (lesson.get('outcomes') or [])[:1]
    h = build(lesson)
    HTML(string=h, base_url=R).write_pdf(pdf)
    pages = npages(pdf)
    if pages:
        h = build(lesson, pages=pages)
        HTML(string=h, base_url=R).write_pdf(pdf)
    tmp = pdf + '.small'
    err = layer_bad(pdf, must)
    for preset in ('/ebook', '/prepress'):
        if not err:
            break
        subprocess.run(['gs', '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.5', '-dPDFSETTINGS=' + preset,
                        '-dNOPAUSE', '-dQUIET', '-dBATCH', '-sOutputFile=' + tmp, pdf],
                       capture_output=True, timeout=300)
        if os.path.exists(tmp) and os.path.getsize(tmp) > 8000:
            os.replace(tmp, pdf)
        elif os.path.exists(tmp):
            os.remove(tmp)
        err = layer_bad(pdf, must)
    if err:
        print('LAYER-FAIL %s — %s' % (key, err), flush=True)
        raise RuntimeError('بوابة طبقة النص رفضت %s: %s' % (pdf, err))
    size = os.path.getsize(pdf)
    if size < 8000:
        raise RuntimeError('ملف صغير بشكل مريب: ' + pdf)
    print('ok %-10s %6d صفحة %7d بايت  %s' % (key, npages(pdf) or 0, size, os.path.relpath(pdf, R)), flush=True)
    return pdf


def main(argv):
    srcs = {}
    for subj in sorted(os.listdir(os.path.join(R, 'units'))):
        sd = os.path.join(R, 'units', subj, 'src')
        if os.path.isdir(sd):
            srcs[subj] = sd
    if not srcs:
        raise SystemExit('مفيش units/<subj>/src/*.json')
    only = set(argv)
    done = 0
    for subj, sd in srcs.items():
        outdir = os.path.join(R, 'units', subj)
        for f in sorted(os.listdir(sd)):
            if not f.endswith('.json'):
                continue
            lesson = json.load(open(os.path.join(sd, f), encoding='utf-8'))
            if only and lesson['key'] not in only:
                continue
            render(lesson, outdir)
            done += 1
    print('تم:', done)


if __name__ == '__main__':
    main(sys.argv[1:])
