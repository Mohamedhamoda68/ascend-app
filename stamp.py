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

# ---- بيان الملفات المفتوحة: يتولد من ملفات المستودع، وPDF بيتخدم من raw مثبت على الكوميت ----
import subprocess
RAW='https://raw.githubusercontent.com/Mohamedhamoda68/ascend-app/'
def gen_manifest():
    try:
        out=subprocess.run(['git','ls-files','*.pdf'],capture_output=True,text=True,check=True).stdout
        sha=subprocess.run(['git','rev-parse','HEAD'],capture_output=True,text=True,check=True).stdout.strip()
    except Exception:
        return False
    paths=[p.strip() for p in out.split('\n') if p.strip().endswith('.pdf')]
    pairs=[]
    for p in paths:
        if p.startswith(('files/','units/','exam/')):
            url=RAW+sha+'/'+p
        else:
            url=p
        pairs.append('"%s":"%s"'%(p.replace('\\','\\\\').replace('"','\\"'), url.replace('"','\\"')))
    body='window.NB_PDF_MANIFEST=Object.assign(Object.create(null),{%s});window.NB_PDF_SHA="%s";\n'%(','.join(pairs),sha)
    fp=os.path.join(ROOT,'pdf_manifest.js')
    old=open(fp,encoding='utf-8').read() if os.path.isfile(fp) else ''
    if old==body: return False
    open(fp,'w',encoding='utf-8').write(body)
    return True
print('pdf_manifest.js', 'updated' if gen_manifest() else 'same')

# ---- روابط الملفات لكل درس: من أسماء الملفات على الديسك، للدروس اللي مفيهاش ملفات ----
def gen_links():
    try:
        out=subprocess.run(['git','ls-files','units/*/*.pdf'],capture_output=True,text=True,check=True).stdout
        sha=subprocess.run(['git','rev-parse','HEAD'],capture_output=True,text=True,check=True).stdout.strip()
    except Exception:
        return False
    import re as _re, collections
    KIND=[('sharh','شرح'),('molakhas','ملخص'),('summary','ملخص'),('moragaa','مراجعة'),('review','مراجعة'),('asela','أسئلة'),('qs','أسئلة'),('egabat','إجابات'),('answers','إجابات')]
    def kind(rest):
        for k,v in KIND:
            if rest.startswith(k): return v
        return None
    bucket=collections.OrderedDict()
    for p in out.split('\n'):
        p=p.strip()
        if not p.endswith('.pdf'): continue
        m=_re.match(r'units/([a-z]+)/\1_(\d+)-(\d+)_(.+)\.pdf$', p)
        if not m:
            m2=_re.match(r'units/([a-z]+)/\1_c(\d+)_(.+)\.pdf$', p)
            if m2:
                sid,cu,rest=m2.group(1),m2.group(2),m2.group(3)
                k=kind(rest)
                if k:
                    key='%s_ch%s'%(sid,cu)
                    bucket.setdefault(key,{})
                    rank=2 if rest.endswith('v2') else 1
                    cur=bucket[key].get(k)
                    if cur is None or rank>=cur[0]:
                        bucket[key][k]=(rank,p)
            continue
        sid,u,l,rest=m.group(1),m.group(2),m.group(3),m.group(4)
        k=kind(rest)
        if not k: continue
        key='%s_c%sl%s'%(sid,u,l)
        bucket.setdefault(key,{})
        # أعلى نسخة تفوز: v2 قبل v1
        rank=2 if rest.endswith('v2') else (3 if rest.endswith('v3') else 1)
        cur=bucket[key].get(k)
        if cur is None or rank>=cur[0]:
            bucket[key][k]=(rank,p)
    parts=[]
    for key,ks in bucket.items():
        items=[]
        for k,(rank,p) in ks.items():
            items.append('{"k":"%s","p":"%s","t":"%s"}'%(k, RAW+sha+'/'+p, k))
        parts.append('"%s":[%s]'%(key,','.join(items)))
    body='window.NB_PDF_LINKS=Object.assign(Object.create(null),{%s});\n'%(','.join(parts))
    fp=os.path.join(ROOT,'pdf_links.js')
    old=open(fp,encoding='utf-8').read() if os.path.isfile(fp) else ''
    if old==body: return False
    open(fp,'w',encoding='utf-8').write(body)
    return True
print('pdf_links.js', 'updated' if gen_links() else 'same')

# المحمّلات الداخلية الأول، بعدين boot، بعدين index (لأن بصمة كل واحد بتدخل في اللي فوقه)
for f in ['app-main.js','app.js','space.js','v2.js','play.js','ascend-boot.js','index.html']:
    print(f, 'updated' if stamp(f) else 'same')

# ---- معرّف البناء: بصمة ثابتة لكل بناء، تتكتب في index.html وفي اسم كاش الـ SW ----
def build_id():
    parts=[]
    for f in ['index.html','app-main.js','v3.css','app-core.css','ascend-boot.js','v2.css','v2dark.css','play.css','nb_pdfview.js']:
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
