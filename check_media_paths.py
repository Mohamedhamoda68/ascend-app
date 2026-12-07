#!/usr/bin/env python3
"""يفشل البيلد لو مسار pdf في أي JSON ميديا مش مطابق للملف المنشور فعلاً في b_skel."""
import glob, json, os, re, sys

REPO = os.path.dirname(os.path.abspath(__file__))

def load_skel():
    s = open(os.path.join(REPO, 'b_skel.js'), encoding='utf-8').read()
    i = s.find('"id":"ar"'); j = s.rfind('{', 0, i); d = 0
    for k in range(j, len(s)):
        if s[k] == '{': d += 1
        elif s[k] == '}':
            d -= 1
            if d == 0: return json.loads(s[j:k+1])
    raise SystemExit('b_skel: مش قادر أقرأ شجرة العربي')

def main():
    o = load_skel()
    bad, checked, skipped = [], 0, 0
    for p in sorted(glob.glob(os.path.join(REPO, 'media/ar/*.json'))):
        d = json.load(open(p, encoding='utf-8'))
        key = d.get('lesson') or ''
        m = re.fullmatch(r'ar\|(\d+)\|(\d+)', key)
        pdf = d.get('pdf') or d.get('path')
        if not m or not pdf:
            skipped += 1; continue
        ui, li = int(m.group(1)), int(m.group(2))
        try:
            entry = o['units'][ui]['lessons'][li]['pdfs'][0]['p']
        except (IndexError, KeyError):
            bad.append((os.path.basename(p), key, pdf, 'الدرس مش موجود أو ملوش شرح')); continue
        checked += 1
        if entry != pdf:
            bad.append((os.path.basename(p), key, pdf, entry))
        elif not os.path.exists(os.path.join(REPO, pdf)):
            bad.append((os.path.basename(p), key, pdf, 'الملف نفسه مش موجود في الريبو'))
    print('check_media_paths: %d ملف متطابق · %d متخطى (مفيش حقل pdf)' % (checked - len(bad), skipped))
    if bad:
        print('FAIL: مسار pdf في الـJSON مش مطابق للمنشور:')
        for b in bad:
            print('  %s | %s | json=%s | published=%s' % b)
        return 1
    print('OK')
    return 0

if __name__ == '__main__':
    sys.exit(main())
