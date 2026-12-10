#!/usr/bin/env python3
"""يختم كل مرجع ملف محلي (?v=) ببصمة محتوى الملف نفسه. شغّله قبل كل commit: python3 stamp.py
اللي اتغير محتواه رقمه بيتغير لوحده، فالكاش القديم مستحيل يفضل."""
import re,hashlib,os
ROOT=os.path.dirname(os.path.abspath(__file__))
def h(p):
    return hashlib.md5(open(p,'rb').read()).hexdigest()[:8]
PAT=re.compile(r'''((?:[A-Za-z0-9_\-./]+)\.(?:js|css|svg))\?v=[A-Za-z0-9._\-]+''')
def stamp(f):
    p=os.path.join(ROOT,f); s=open(p,encoding='utf-8').read()
    def rep(m):
        fn=m.group(1)
        if fn.startswith('http'): return m.group(0)
        fp=os.path.join(ROOT,fn)
        return fn+'?v='+h(fp) if os.path.isfile(fp) else m.group(0)
    n=PAT.sub(rep,s)
    if n!=s: open(p,'w',encoding='utf-8').write(n)
    return n!=s
# المحمّلات الداخلية الأول، بعدين boot، بعدين index (لأن بصمة كل واحد بتدخل في اللي فوقه)
for f in ['app-main.js','app.js','space.js','v2.js','play.js','ascend-boot.js','index.html']:
    print(f, 'updated' if stamp(f) else 'same')
