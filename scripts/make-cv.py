"""Render dist/cv.html into A4 PDFs: frontend and IT versions, Swedish and English, in public/cv/."""
import pathlib, subprocess, time
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'public' / 'cv'
out.mkdir(parents=True, exist_ok=True)
srv = subprocess.Popen(['python3', '-m', 'http.server', '4174', '-d', str(root / 'dist')],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for lang, variant, name in [('sv', '', 'Frontend'), ('en', '', 'Frontend'), ('sv', '-it', 'IT'), ('en', '-it', 'IT')]:
            pg = b.new_page()
            pg.goto(f'http://localhost:4174/cv.html#{lang}{variant}')
            pg.wait_for_selector('.cv')
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(400)
            pg.pdf(path=str(out / f'Viktor_Andersson_CV_{name}_{lang.upper()}.pdf'),
                   prefer_css_page_size=True, print_background=True)
            pg.close()
        b.close()
finally:
    srv.terminate()
