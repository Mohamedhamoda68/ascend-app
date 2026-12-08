# -*- coding: utf-8 -*-
"""نسخة بايثون من fmtQ في exam_inapp.js — نفس شكل الجدول للـPDF."""
import re, html as _h

QMARK = re.compile(r'^(ما|أي|أى|عند|ادرس|حدد|رتب|قارن|اذكر|علل|فسر|توقع|أثبت|ماذا|اختر|أكمل|اكتب|بم|كيف|لماذا|استنتج|أوجد|احسب|بين|وضح|صنف|سمِّ|سمى)\b')

def esc(t): return _h.escape(str(t or ''), quote=False)

def split_tail(txt):
    m = re.match(r'^([\s\S]*?[.؟])\s+([\s\S]+)$', txt)
    if m and QMARK.match(m.group(2).strip()) and len(m.group(2).strip()) > 15:
        return m.group(1).strip(), m.group(2).strip()
    return txt, ''

def tab(rows):
    h = ['<table class="exqtab"><tbody>']
    for r in rows:
        if len(r) >= 2:
            h.append('<tr><th>%s</th><td>%s</td></tr>' % (r[0], r[1]))
        else:
            h.append('<tr><td colspan="2">%s</td></tr>' % (r[0] if r else ''))
    h.append('</tbody></table>')
    return ''.join(h)

def nl2br(t): return '<br>'.join(str(t or '').split('\n'))

NUM = re.compile(r'([^:،•\n]{2,70}?)\s*:\s*((?:[\d\u0660-\u0669][^،•:\n]*?)(?:\s*،\s*[\d\u0660-\u0669][^،•:\n]*?)+)')

def fmt(t, math=None):
    m = math or esc
    t = str(t or '')
    if t.count('•') >= 2:
        parts = re.split(r'\s*•\s*', t)
        head = parts.pop(0)
        segs = [p for p in parts if p.strip()]
        if len(segs) >= 2:
            rows = []
            for r in segs:
                i = r.find(':')
                rows.append([r[:i].strip(), r[i+1:].strip()] if i > 0 else [r.strip()])
            sp = split_tail(rows[-1][-1])
            rows[-1][-1] = sp[0]
            return nl2br(m(head)) + tab([[m(c) for c in r] for r in rows]) + (('<div class="exqtail">%s</div>' % m(sp[1])) if sp[1] else '')
    ms = list(NUM.finditer(t))
    if len(ms) >= 2:
        cols = [[v.strip() for v in re.split(r'\s*،\s*', x.group(2).strip()) if v.strip()] for x in ms]
        n = min(len(c) for c in cols)
        if n >= 3:
            rows = [[x.group(1).strip() for x in ms]] + [[cols[i][j] for i in range(len(ms))] for j in range(n)]
            rest = t
            for x in reversed(ms):
                rest = rest[:x.start()] + rest[x.end():]
            rest = re.sub(r'\s{2,}', ' ', rest).strip(' :،')
            return nl2br(m(rest)) + tab([[m(c) for c in r] for r in rows])
    return nl2br(m(t))
