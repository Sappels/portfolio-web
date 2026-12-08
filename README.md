# Viktor Andersson – portfolio

My personal portfolio and CV site. Swedish by default, with an English toggle that switches every page.

Built with React, TypeScript and Vite. No UI framework and no tracking.

## How it works

- **One source of text.** All copy lives in `src/content.ts`, in Swedish and English with the same shape, so the language toggle swaps the whole site at once.
- **CVs generated from the same content.** `cv.html` + `src/cv.tsx` render a print layout. `scripts/make-cv.py` turns it into four A4 PDFs in `public/cv/`: a frontend version and an IT version, each in Swedish and English. The site and the CVs can't drift apart.
- **Accessible by default.** Keyboard focus, skip link, reduced-motion support, light and dark themes, and comfortable touch targets on phones.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
```

Regenerate the CV PDFs after changing content. One-time setup:

```bash
pip install playwright pypdf
python -m playwright install chromium
```

Then:

```bash
npm run build:cv               # also builds cv.html, which is never deployed
python scripts/make-cv.py   # fails if any CV isn't exactly 2 pages
```

## Deploy

Hosted on Cloudflare Pages. Build command `npm run build`, output folder `dist`. Every push to `main` deploys.
