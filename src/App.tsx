import { createContext, Fragment, useContext, useEffect, useState } from 'react'
import { content, email, externalLinks, itchUrl, type Job, type Lang, type Project } from './content'

type Route = 'home' | 'projects' | 'experience' | 'about' | 'contact'
const routes: Route[] = ['home', 'projects', 'experience', 'about', 'contact']

function readRoute(): Route {
  const r = window.location.hash.replace(/^#\/?/, '') as Route
  return routes.includes(r) ? r : 'home'
}

function readLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'sv' || saved === 'en') return saved
  } catch {
    /* storage unavailable */
  }
  return 'sv'
}

/**
 * Which version of the site is shown. The IT version lives at /it/ (the link Viktor
 * sends with IT applications); it/index.html has its own title and link-preview tags.
 * Old ?it links still work and move to /it/. The choice is also remembered for the
 * browser tab, in case someone lands on / again during the same visit.
 */
type Focus = 'frontend' | 'it'

/** Site root, from either / or /it/, so files like cv/… resolve on both pages. */
const siteRoot = window.location.pathname.replace(/[^/]*$/, '').replace(/it\/$/, '')
const onItPage = /\/it\/?(index\.html)?$/.test(window.location.pathname)

function asset(path: string) {
  return siteRoot + path
}

function readFocus(): Focus {
  if (onItPage) return 'it'
  if (new URLSearchParams(window.location.search).has('it')) return 'it'
  try {
    if (sessionStorage.getItem('focus') === 'it') return 'it'
  } catch {
    /* storage unavailable */
  }
  return 'frontend'
}

const FocusContext = createContext<{ focus: Focus; switchFocus: (f: Focus) => void }>({
  focus: 'frontend',
  switchFocus: () => {},
})

function cvHref(lang: Lang, focus: Focus) {
  const kind = focus === 'it' ? 'IT' : 'Frontend'
  return asset(`cv/Viktor_Andersson_CV_${kind}_${lang.toUpperCase()}.pdf`)
}

function href(route: Route) {
  return route === 'home' ? '#home' : `#${route}`
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang)
  const [route, setRoute] = useState<Route>(readRoute)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [focus, setFocus] = useState<Focus>(readFocus)
  const t = content[lang]
  const meta = focus === 'it' ? t.it.meta : t.meta

  useEffect(() => {
    try {
      sessionStorage.setItem('focus', focus)
    } catch {
      /* storage unavailable */
    }
    // Keep the address honest, so a copied link (and its preview) shows the same version.
    const path = focus === 'it' ? siteRoot + 'it/' : siteRoot
    if (window.location.pathname !== path || window.location.search) {
      window.history.replaceState(null, '', path + window.location.hash)
    }
  }, [focus])

  function switchFocus(next: Focus) {
    setFocus(next)
    if (route !== 'home') window.location.hash = '#home' // hashchange handler scrolls to top
    else window.scrollTo(0, 0)
  }

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute())
      setMenuOpen(false)
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    const page = route === 'home' ? '' : `${t.nav[route]} – `
    document.title = page + meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, route, t, meta])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    if (next) document.documentElement.dataset.theme = 'dark'
    else delete document.documentElement.dataset.theme
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <FocusContext.Provider value={{ focus, switchFocus }}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        {t.ui.skip}
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="wordmark" href="#home">
            Viktor Andersson
          </a>
          <button
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {t.ui.menu}
          </button>
          <div className={`header-controls${menuOpen ? ' is-open' : ''}`} id="site-nav">
            <nav aria-label={t.ui.menu}>
              <ul>
                {routes.map((r) => (
                  <li key={r}>
                    <a href={href(r)} aria-current={route === r ? 'page' : undefined}>
                      {t.nav[r]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="toggles">
              <div className="lang-toggle" role="group" aria-label={t.ui.langLabel}>
                {(['sv', 'en'] as Lang[]).map((l) => (
                  <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} lang={l}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={dark ? t.ui.themeToLight : t.ui.themeToDark}
                title={dark ? t.ui.themeToLight : t.ui.themeToDark}
              >
                <span aria-hidden="true" className={`theme-icon${dark ? ' is-dark' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        {route === 'home' && <Home lang={lang} />}
        {route === 'projects' && <Projects lang={lang} />}
        {route === 'experience' && <Experience lang={lang} />}
        {route === 'about' && <About lang={lang} />}
        {route === 'contact' && <Contact lang={lang} />}
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <p>{t.footer}</p>
            <SwitchLink lang={lang} short />
          </div>
          <ul className="footer-links">
            {externalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </FocusContext.Provider>
  )
}

/** Quiet link to the other version of the site (frontend ⇄ IT). */
function SwitchLink({ lang, short }: { lang: Lang; short?: boolean }) {
  const { focus, switchFocus } = useContext(FocusContext)
  const target: Focus = focus === 'it' ? 'frontend' : 'it'
  const s = content[lang].switcher
  const text = target === 'it' ? s.toIt : s.toFrontend
  return (
    <p className="switch-link">
      {!short && <>{text.lead} </>}
      <a
        className="text-link"
        href={target === 'it' ? siteRoot + 'it/#home' : siteRoot + '#home'}
        onClick={(e) => {
          e.preventDefault()
          switchFocus(target)
        }}
      >
        {text.link}
        <span aria-hidden="true">{' →'}</span>
      </a>
    </p>
  )
}

/* ---------- Pages ---------- */

function Home({ lang }: { lang: Lang }) {
  const t = content[lang]
  const { focus } = useContext(FocusContext)
  const it = focus === 'it'
  const home = it ? { ...t.home, ...t.it.home } : t.home
  // IT version leads with "Jag vet hur det funkar i verkligheten".
  const pillars = it ? [t.home.pillars[1], t.home.pillars[0], t.home.pillars[2]] : t.home.pillars
  return (
    <>
      <section className="hero wrap">
        <p className="status">
          <span>{t.home.location}</span>
          <span className="status-available">
            <span className="dot" aria-hidden="true" />
            {t.home.status}
          </span>
        </p>
        <h1>
          {/* Fixed line breaks in content.ts give the long, medium, short staircase. */}
          {home.title.split('\n').map((line, i) => (
            <Fragment key={line}>
              {i > 0 && ' '}
              <span className="h1-line">{line}</span>
            </Fragment>
          ))}
        </h1>
        <p className="lede">{home.intro}</p>
        <div className="actions">
          <a className="button button-primary" href={it ? '#experience' : '#projects'}>
            {home.primaryCta}
          </a>
          <a className="button" href={cvHref(lang, focus)} target="_blank" rel="noreferrer">
            {t.ui.downloadCv}
          </a>
        </div>
        <SwitchLink lang={lang} />
        <Path lang={lang} />
      </section>

      <section className="wrap section" aria-labelledby="pillars-h">
        <h2 id="pillars-h" className="section-title">
          {t.home.pillarsHeading}
        </h2>
        <div className="pillars">
          {pillars.map((p) => (
            <div key={p.title} className="pillar">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="featured-h">
        <div className="section-head">
          <h2 id="featured-h" className="section-title">
            {t.home.featuredHeading}
          </h2>
          <a className="text-link" href="#projects">
            {t.ui.allProjects}
          </a>
        </div>
        <div className="project-list">
          {t.projects.main.map((p) => (
            <ProjectRow key={p.name} project={p} lang={lang} compact />
          ))}
        </div>
      </section>

      <section className="wrap section nudge">
        <p>{home.contactNudge}</p>
        <a className="button button-primary" href="#contact">
          {t.home.contactCta}
        </a>
      </section>
    </>
  )
}

/** A to-scale strip of the career path, 2015 to today. */
function Path({ lang }: { lang: Lang }) {
  const start = 2015
  // Right edge = today, so the strip never goes stale.
  const today = new Date()
  const end = today.getFullYear() + (today.getMonth() + 1) / 12
  const span = end - start
  const pct = (y: number) => `${((y - start) / span) * 100}%`
  const rows =
    lang === 'sv'
      ? [
          { label: 'IT-support och drift', from: 2015, to: 2024.4 },
          { label: 'Programmering och utveckling', from: 2021, to: end },
        ]
      : [
          { label: 'IT support and operations', from: 2015, to: 2024.4 },
          { label: 'Programming and development', from: 2021, to: end },
        ]
  // Every other year, stopping before the ticks would crowd the 'Now' label.
  const ticks = Array.from({ length: Math.floor((end - 1.5 - start) / 2) + 1 }, (_, i) => start + i * 2)
  return (
    <figure className="path" aria-label={lang === 'sv' ? 'Min väg från IT till utveckling, 2015 till idag' : 'My path from IT to development, 2015 to today'}>
      {rows.map((r, i) => (
        <div key={r.label} className={`path-row path-row-${i}`}>
          <div className="path-bar" style={{ left: pct(r.from), width: `calc(${pct(r.to)} - ${pct(r.from)})` }}>
            <span>{r.label}</span>
          </div>
        </div>
      ))}
      <div className="path-axis" aria-hidden="true">
        {ticks.map((y) => (
          <span key={y} style={{ left: pct(y) }}>
            {y}
          </span>
        ))}
        <span className="path-now" style={{ left: '100%' }}>
          {lang === 'sv' ? 'Nu' : 'Now'}
        </span>
      </div>
    </figure>
  )
}

function ProjectRow({ project, lang, compact }: { project: Project; lang: Lang; compact?: boolean }) {
  const t = content[lang]
  const shot = !compact && project.image
  return (
    <article className={shot ? 'project has-shot' : 'project'}>
      {shot && (
        // Mouse shortcut only: the text link above is the accessible way to the site.
        <a className="project-shot" href={project.link?.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
          <img src={asset(shot)} alt="" width={960} height={600} loading="lazy" decoding="async" />
        </a>
      )}
      <div className="project-head">
        <h3>{project.name}</h3>
        {project.link && (
          <a className="text-link" href={project.link.href} target="_blank" rel="noreferrer">
            {project.link.label}
            <span className="visually-hidden"> ({t.ui.visit})</span>
          </a>
        )}
      </div>
      <div className="project-text">
        <p className="project-role">{project.role}</p>
        <p className="project-desc">{project.description}</p>
      </div>
      {!compact && (
        <p className="project-stack">
          <span className="label">{t.ui.stack}:</span> {project.stack.join(', ')}
        </p>
      )}
      {compact && <p className="project-stack">{project.stack.slice(0, 5).join(', ')}</p>}
    </article>
  )
}

function Projects({ lang }: { lang: Lang }) {
  const t = content[lang].projects
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>{t.title}</h1>
        <p className="lede">{t.intro}</p>
      </header>
      <div className="project-list">
        {t.main.map((p) => (
          <ProjectRow key={p.name} project={p} lang={lang} />
        ))}
      </div>
      <p className="note">{t.privateNote}</p>

      <section className="section" aria-labelledby="side-h">
        <h2 id="side-h" className="section-title">
          {t.sideTitle}
        </h2>
        <p className="section-intro">{t.sideIntro}</p>
        <ul className="side-grid">
          {t.side.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <p className="project-stack">{s.stack.join(', ')}</p>
            </li>
          ))}
        </ul>
        <p className="note">{t.sideNote}</p>
      </section>

      <section className="section" aria-labelledby="games-h">
        <h2 id="games-h" className="section-title">
          {t.gamesHeading}
        </h2>
        <p className="section-intro">{t.gamesIntro}</p>
        <ul className="plain-list">
          {t.games.map((g) => (
            <li key={g.lead}>
              <strong>{g.lead}</strong> {g.text}
            </li>
          ))}
          <li>
            <strong>{t.jams.lead}</strong> {t.jams.items.join('; ')}
          </li>
        </ul>
        <p className="note">
          <a className="text-link" href={itchUrl} target="_blank" rel="noreferrer">
            {t.gamesLink}
            <span aria-hidden="true">{'\u00a0→'}</span>
          </a>
        </p>
      </section>
    </div>
  )
}

function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="timeline">
      {jobs.map((j) => (
        <li key={j.years + j.org}>
          <p className="years">{j.years}</p>
          <div>
            <h3>{j.org}</h3>
            <p className="job-title">
              {j.title}
              {j.note && <span className="job-note">{j.note}</span>}
            </p>
            {j.points.length > 0 && (
              <ul>
                {j.points.map((p) => (
                  <li key={p.text}>
                    {p.lead && <strong>{p.lead}: </strong>}
                    {p.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Experience({ lang }: { lang: Lang }) {
  const t = content[lang].experience
  const ui = content[lang].ui
  const { focus } = useContext(FocusContext)
  // IT version leads with the IT skills, like the IT CV ("IT och drift" / "IT and operations").
  const isItGroup = (g: string) => g.startsWith('IT')
  const skills = focus === 'it' ? [...t.skills.filter((s) => isItGroup(s.group)), ...t.skills.filter((s) => !isItGroup(s.group))] : t.skills
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>{t.title}</h1>
        <p className="lede">{t.intro}</p>
        <div className="actions">
          <a className="button button-primary" href={cvHref(lang, focus)} target="_blank" rel="noreferrer">
            {ui.downloadCv}
          </a>
          <a className="button" href={cvHref(lang === 'sv' ? 'en' : 'sv', focus)} target="_blank" rel="noreferrer" lang={lang === 'sv' ? 'en' : 'sv'}>
            {ui.cvOther}
          </a>
        </div>
      </header>

      <section className="section first" aria-labelledby="work-h">
        <h2 id="work-h" className="section-title">
          {t.workHeading}
        </h2>
        <JobList jobs={t.jobs} />
      </section>

      <section className="section" aria-labelledby="edu-h">
        <h2 id="edu-h" className="section-title">
          {t.educationHeading}
        </h2>
        <JobList jobs={t.education} />
      </section>

      <section className="section" aria-labelledby="skills-h">
        <h2 id="skills-h" className="section-title">
          {t.skillsHeading}
        </h2>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}

function About({ lang }: { lang: Lang }) {
  const t = content[lang].about
  const { focus } = useContext(FocusContext)
  // facts[1] is "Söker" / "Looking for"
  const facts = focus === 'it' ? t.facts.map((f, i) => (i === 1 ? { ...f, value: content[lang].it.seeking } : f)) : t.facts
  return (
    <div className="wrap page about">
      <header className="page-head">
        <h1>{t.title}</h1>
      </header>
      <div className="about-grid">
        {/* Same photo as the CVs (public/photo/viktor.jpg). */}
        <img className="about-photo" src={asset('photo/viktor.jpg')} alt="Viktor Andersson" width={480} height={480} />
        <div className="prose">
          {t.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function Contact({ lang }: { lang: Lang }) {
  const t = content[lang].contact
  return (
    <div className="wrap page contact">
      <header className="page-head">
        <h1>{t.title}</h1>
        <p className="lede">{t.text}</p>
      </header>
      <p className="contact-email">
        <a href={`mailto:${email}`}>
          {email.split('@')[0]}@<wbr />
          {email.split('@')[1]}
        </a>
      </p>
      <section className="section" aria-labelledby="links-h">
        <h2 id="links-h" className="section-title">
          {t.linksHeading}
        </h2>
        <ul className="contact-links">
          {externalLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
