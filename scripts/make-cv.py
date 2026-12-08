"""Render dist/cv.html into A4 PDFs: frontend and IT versions, Swedish and English, in public/cv/.

Run `npm run build:cv` first. Needs `pip install playwright pypdf` and `python -m playwright install chromium`.
Fails if any CV is not exactly 2 pages.
"""
import pathlib, subprocess, sys, time
from playwright.sync_api import sync_playwright
from pypdf import PdfReader

PAGES = 2
PORT = 4174
root = pathlib.Path(__file__).resolve().parent.parent
dist = root / 'dist'
out = root / 'public' / 'cv'
if not (dist / 'cv.html').exists():
    sys.exit('dist/cv.html not found – run `npm run build:cv` first.')
out.mkdir(parents=True, exist_ok=True)

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', str(dist)],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
files = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()  # Playwright's bundled Chromium
        for lang, variant, name in [('sv', '', 'Frontend'), ('en', '', 'Frontend'), ('sv', '-it', 'IT'), ('en', '-it', 'IT')]:
            pg = b.new_page()
            pg.goto(f'http://localhost:{PORT}/cv.html#{lang}{variant}')
            pg.wait_for_selector('.cv')
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(400)
            path = out / f'Viktor_Andersson_CV_{name}_{lang.upper()}.pdf'
            pg.pdf(path=str(path), prefer_css_page_size=True, print_background=True)
            files.append(path)
            pg.close()
        b.close()
finally:
    srv.terminate()

bad = False
for f in files:
    n = len(PdfReader(f).pages)
    ok = n == PAGES
    bad |= not ok
    print(f"{'ok ' if ok else 'BAD'} {f.name}: {n} pages")
if bad:
    sys.exit(f'Every CV must be exactly {PAGES} pages – cut words, don\'t shrink fonts or margins.')
