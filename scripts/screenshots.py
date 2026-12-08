"""Capture the landing pages of the main projects into public/projects/*.webp.

Needs `pip install playwright pillow` and `python -m playwright install chromium`.
Look at every image before committing: maps, wallet pop-ups or banners can catch a bad frame.
"""
import io, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright

SITES = {
    'hardwaterreport': 'https://hardwaterreport.com/',
    'fireflies': 'https://fireflies.market/',
    'baskets': 'https://baskets-web.vercel.app/explore.html',
}
VIEWPORT = {'width': 1440, 'height': 900}
OUT_WIDTH = 960  # 2x for a ~320–480px card image

out = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'projects'
out.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport=VIEWPORT, color_scheme='light', reduced_motion='reduce')
    for slug, url in SITES.items():
        pg = ctx.new_page()
        pg.goto(url, wait_until='load', timeout=60000)
        try:  # dapps poll RPCs forever, so network idle is best effort
            pg.wait_for_load_state('networkidle', timeout=10000)
        except Exception:
            pass
        pg.evaluate('document.fonts.ready')
        pg.wait_for_timeout(4000)  # let maps, charts, prices and fade-ins settle
        png = pg.screenshot()
        img = Image.open(io.BytesIO(png)).convert('RGB')
        img = img.resize((OUT_WIDTH, round(img.height * OUT_WIDTH / img.width)), Image.LANCZOS)
        path = out / f'{slug}.webp'
        img.save(path, 'WEBP', quality=80, method=6)
        print(f'{path.name}: {img.width}x{img.height}, {path.stat().st_size // 1024} KB')
        pg.close()
    b.close()
