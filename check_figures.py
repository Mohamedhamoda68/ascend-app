#!/usr/bin/env python3
# بوابة النشر: أي PDF صفحة فيه إشارة لشكل ومفيش صورة مدمجة = الرفع يتوقف.
# الاستخدام: python3 check_figures.py [ملفات...]
# بدون وسائط: يفحص ملفات PDF المضافة أو المعدلة في git (staged + غير متتبعة).
import sys, subprocess, re
try:
    import pymupdf as fitz
except ImportError:
    try:
        import fitz
    except ImportError:
        sys.exit("محتاج pymupdf: pip install pymupdf")

REF = re.compile(r"(?<!ب)(الشكل|شكل|أشكال|اشكال|المقابل|المقابلة|المقابلين|الشكلين)")
MIN_VEC = 20
BAD, EYE, OK = "ناقصة", "محتاجة عين", "سليمة"

def targets():
    if len(sys.argv) > 1:
        return sys.argv[1:]
    out = subprocess.run(["git", "diff", "--cached", "--name-only", "--diff-filter=ACM"],
                         capture_output=True, text=True).stdout.splitlines()
    out += subprocess.run(["git", "ls-files", "-o", "--exclude-standard"],
                          capture_output=True, text=True).stdout.splitlines()
    return [f for f in dict.fromkeys(out) if f.lower().endswith(".pdf")]

def check(path):
    doc = fitz.open(path)
    text_total = 0
    pages = []
    for i, pg in enumerate(doc):
        t = pg.get_text()
        text_total += len(t.strip())
        imgs = len(pg.get_images(full=True))
        try:
            vec = len(pg.get_drawings())
        except Exception:
            vec = -1
        pages.append((i + 1, t, imgs, vec))
    scanned = text_total < 40 and pages and all(p[2] > 0 for p in pages)
    bad, eye, ok = [], [], []
    if not scanned:
        for num, t, imgs, vec in pages:
            if not REF.search(t):
                continue
            if imgs > 0:
                ok.append(num)
            elif vec < MIN_VEC:
                bad.append(num)
            else:
                eye.append(num)
    doc.close()
    return scanned, bad, eye, ok

def main():
    files = targets()
    if not files:
        print("nothing to check")
        return 0
    failed = 0
    for f in files:
        try:
            scanned, bad, eye, ok = check(f)
        except Exception as e:
            print("ERR " + f + ": " + str(e))
            failed += 1
            continue
        if scanned:
            print("scan-skip: " + f)
            continue
        if bad:
            failed += 1
            print("REJECT: " + f)
            print("  missing: " + str(bad))
            if eye:
                print("  needs-eye: " + str(eye))
        elif eye:
            print("warn: " + f + " needs-eye " + str(eye))
        else:
            print("ok: " + f)
    if failed:
        print("BLOCKED: " + str(failed))
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
