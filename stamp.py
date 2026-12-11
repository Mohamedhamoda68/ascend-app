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

# ---- معرّف البناء: بصمة ثابتة لكل بناء، تتكتب في index.html وفي اسم كاش الـ SW ----
def build_id():
    parts=[]
    for f in ['index.html','app-main.js','v3.css','app-core.css','ascend-boot.js','v2.css','v2dark.css','play.css']:
        fp=os.path.join(ROOT,f)
        if not os.path.isfile(fp): continue
        if f=='index.html':
            t=open(fp,encoding='utf-8').read()
            t=re.sub(r'<meta name="ascend-build" content="[^"]*">','',t)
            parts.append(hashlib.md5(t.encode()).hexdigest()[:8])
        else:
            parts.append(h(fp))
    return hashlib.md5((''.join(parts)).encode()).hexdigest()[:8]
BID=build_id()
ip=os.path.join(ROOT,'index.html'); isx=open(ip,encoding='utf-8').read()
is2=re.sub(r'(<meta name="ascend-build" content=")[^"]*(")', lambda m:m.group(1)+BID+m.group(2), isx)
if is2!=isx: open(ip,'w',encoding='utf-8').write(is2)
sp=os.path.join(ROOT,'sw.js'); ss=open(sp,encoding='utf-8').read()
ss2=re.sub(r"const V='ascend-v9-0[^']*'", "const V='ascend-v9-0-"+BID+"'", ss)
if ss2!=ss: open(sp,'w',encoding='utf-8').write(ss2)
print('build', BID)
