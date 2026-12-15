# Viktor Andersson – portfolio site and CVs

Personal portfolio + CV for Viktor Andersson, Gothenburg, Sweden. He is job hunting in Gothenburg for **frontend developer** roles and **IT roles** (support, IT specialist). Swedish employers are the main audience.

**Positioning:** a product-minded frontend developer with an IT background since 2015. Three pillars carry everything:
1. *Jag bygger* – React, TypeScript, JavaScript, Python; AI as a power tool, but he makes the decisions and owns the code
2. *Jag vet hur det funkar i verkligheten* – years of IT support/operations at large organisations
3. *Jag får teknik och människor att förstå varandra* – community manager, student representative, event organiser

## Hard rules for content
- **Swedish first.** Write Swedish natively, then adapt English from it. Never translate English word-for-word into Swedish – stiff, translated Swedish has been rejected before.
- **Honest wording.** No "full stack" title. Organisation sizes describe the organisation ("support för regionens omkring 50 000 medarbetare"), never inflated per-person claims. On FireFlies Viktor did frontend/design/product; his partner did backend/contracts.
- **Whole years only** in the work history. Never mention the time abroad in England (2017, 2019) – years are written so there are no visible gaps. The England jobs (Cordant People, Domino's) stay on LinkedIn only – never on the site or CVs.
- **Brila Finance** is "deltid, på distans" (part-time, remote). Don't call the duties "light".
- **AI framing:** open and positive, never "AI does it for me". The carpenter-with-a-power-drill line is Viktor's.
- Games are a strength, not the headline. Don't make the 2026 browser games playable on the site.
- **Show Viktor the wording before changing content**, unless he has already approved it.
- Phone number appears in the PDF CVs only, **never on the website**.
- Avoid relative time words that go stale ("i år", "nyligen") – use explicit years.

## How the repo works
- React + TypeScript + Vite. All text lives in `src/content.ts` (Swedish and English, same shape). `src/App.tsx` is the site; routing uses plain hashes (`#projects`, `#experience`, `#about`, `#contact`).
- CVs: `cv.html` + `src/cv.tsx` + `src/cv.css` render a print layout. CV-only text is `cvText` in `content.ts`. Hash `#sv`, `#en`, `#sv-it`, `#en-it` picks the version. The IT version uses `cvText.itTitle/itProfile`, leads with IT skills and shows only the first 2 projects.
- `scripts/make-cv.py` builds four A4 PDFs into `public/cv/`: `Viktor_Andersson_CV_{Frontend,IT}_{SV,EN}.pdf`, and fails if any isn't exactly 2 pages. Run `npm run build:cv` first (the normal build leaves cv.html out so the phone number is never deployed); commit the regenerated PDFs.
- **Every CV must stay at exactly 2 pages.** If something spills, cut words – never shrink fonts below current sizes or tighten margins.
- Project screenshots: `scripts/screenshots.py` captures the landing pages (1440×900, saved as 960px WebP) into `public/projects/`; a project's `image` field in `content.ts` points to one. Shown only on the Projekt page, not the compact rows on the start page. Look at every capture before committing.
- **IT version of the site** at `/it/` (the link Viktor sends with IT applications). Same app; `it/index.html` exists only so link previews get the IT title/description – keep its head in step with `content.ts` (`it.meta`), and `index.html` with `meta`. The IT version swaps only the start page headline/intro/CTA/closing question, leads with the "verkligheten" pillar and with IT skills on Erfarenhet, says "IT- eller frontendroll" on Om mig, and serves the IT CV. Quiet switch links (start page + footer, `switcher` in `content.ts`) go between versions; no toggle in the header. Old `?it` links redirect to `/it/`; the choice is remembered per browser tab.
- The Frontend version offers the Frontend CV for download and the IT version offers the IT CV (in the current language). Viktor also attaches the IT CV to IT applications.

## Deploy
Cloudflare Pages, connected to `Sappels/portfolio-web`. Build `npm run build`, output `dist`, env `NODE_VERSION=22`, framework preset None. Every push to `main` deploys. Live at https://viktorandersson.dev/ (also www; the old portfolio-web-6ln.pages.dev address still works, so links in sent applications keep working). Canonical and og:url in `index.html` and `it/index.html` point to the domain.

## Design
Clean and minimal. Font: Schibsted Grotesk (bundled via @fontsource). Palette: cool paper `#f2f5f4`, harbour navy ink `#16232e`, Gothenburg tram blue accent `#1d5fb8`, plus a dark theme. A to-scale career strip on the start page (IT 2015–2024, development 2021–now). Responsive down to 320px, 44px touch targets on phones, reduced motion respected. Keep it this way unless asked.

## Settled facts (already in content.ts)
- Work: Brila Finance (formerly TrueFi DAO) 2025– · Game Dev GBG founding board member 2024 · Infracom Managed Services (part of Infracom Group) IT-specialist 2023–2024 – full name in the job entry, short "Infracom" in running text · RISE gästforskare (praktik inom FoU) 2022–2023 · Nexer IT-konsult 2020–2023 (study leave 2021–2023; Soltak AB 2023, Göteborgs Stad 2nd line, VGR 1st line) · Modis at Volvo AB 2020 · Experis at SKF HQ Gothenburg 2017–2019 · own WordPress sites 2017–2019 · Chalmers system administrator 2015–2017.
- Education: Yrgo Game Creator Programmer 2021–2023 (student representative on the programme board with game-industry reps; raised the lack of industry contact, then hosted GBG Game Day 2022 himself, ~50 attendees); Thoren Innovation School 2016.
- Lead project: Hard Water Report (hardwaterreport.com), built solo, 8 states now, goal all 50 within a year.
- "Tidsvåg 2023" (event Viktor co-organised as guest organiser) and "Tidernas Göteborg 2023" (the jam where Mordiska Mickes Minnespalats was made) are two different events.
- Thoren programme: El- och energiprogrammet, inriktning dator- och kommunikationsteknik (2013–2016).
- LinkedIn: Viktor only wants the work history kept up to date there – no projects section.
- IT tools: AD, Entra ID, Intune, M365 admin, ServiceNow, Remote Desktop. Driver's licence B.
- Org-size sources: Volvo Group ~50,000 white-collar (Q3 2026 report: 52,350); Göteborgs Stad 44,362 employees (2025, SKR/Kolada); VGR 49,727 positions (Nov 2024, SKR); Chalmers 3,388 employees (2025); Infracom Managed Services ~3,000 customers while Viktor worked there (his own figure).

## Working style
Viktor writes in English, but Swedish carries more weight on the site. Keep replies short and concrete, ask before big changes, and say plainly when something he wants would hurt his chances.
