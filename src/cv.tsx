// Print-only CV page, rendered by scripts/make-cv.py into A4 PDFs.
// Hash picks language and version: #sv, #en (frontend) or #sv-it, #en-it (IT).
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/schibsted-grotesk'
import './cv.css'
import { content, cvText, email, type Job, type Lang } from './content'

const [langPart, variantPart] = window.location.hash.replace('#', '').split('-')
const lang: Lang = langPart === 'en' ? 'en' : 'sv'
const isIT = variantPart === 'it'
const t = content[lang]
const cv = cvText[lang]
document.documentElement.lang = lang
document.title = `Viktor Andersson – CV`

function Jobs({ jobs }: { jobs: Job[] }) {
  return (
    <>
      {jobs.map((j) => (
        <div className="entry" key={j.years + j.org}>
          <p className="years">{j.years}</p>
          <div>
            <h3>
              {j.org} <span className="sep">|</span> <span className="role">{j.title}</span>
            </h3>
            {j.note && <p className="note">{j.note}</p>}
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
        </div>
      ))}
    </>
  )
}

function Skills() {
  // The IT version leads with IT skills; the frontend version keeps the site's order.
  // Web3 tools are already named in the FireFlies line, so the CV skips that row.
  const all = t.experience.skills.filter((s) => s.group !== 'Web3')
  const isItGroup = (g: string) => g.startsWith('IT')
  const ordered = isIT ? [...all.filter((s) => isItGroup(s.group)), ...all.filter((s) => !isItGroup(s.group))] : all
  return (
    <section>
      <h2>{t.experience.skillsHeading}</h2>
      <dl className="skills">
        {ordered.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Projects() {
  return (
    <section>
      <h2>{cv.projectsHeading}</h2>
      <ul className="projects">
        {(isIT ? cv.projects.slice(0, 2) : cv.projects).map((p) => (
          <li key={p.lead}>
            <strong>{p.lead}.</strong> {p.text}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Education() {
  return (
    <section>
      <h2>{t.experience.educationHeading}</h2>
      <Jobs jobs={t.experience.education} />
      <p className="games">{cv.gamesLine}</p>
    </section>
  )
}

function CV() {
  return (
    <article className="cv">
      <header>
        <div>
          <h1>Viktor Andersson</h1>
          <p className="title">{isIT ? cv.itTitle : cv.title}</p>
          <p className="contact">
            <span>{cv.location}</span>
            <span>{cv.phone}</span>
            <span>{email}</span>
            <span>{isIT ? 'viktorandersson.dev/it' : 'viktorandersson.dev'}</span>
            <span>github.com/sappels</span>
            <span>
              {cv.licence.group} {cv.licence.items}
            </span>
          </p>
        </div>
        {/* Replace public/photo/viktor.jpg to change the photo (square, head and shoulders). */}
        <img className="photo" src="photo/viktor.jpg" alt="Viktor Andersson" />
      </header>

      <section>
        <h2>{cv.profileHeading}</h2>
        <p className="profile">{isIT ? cv.itProfile : cv.profile}</p>
      </section>

      <section>
        <h2>{t.experience.workHeading}</h2>
        <Jobs jobs={t.experience.jobs} />
      </section>

      {isIT ? (
        <>
          <Skills />
          <Education />
          <Projects />
        </>
      ) : (
        <>
          <Projects />
          <Education />
          <Skills />
        </>
      )}

      <p className="foot">
        {cv.references} {cv.footer}
      </p>
    </article>
  )
}

createRoot(document.getElementById('cv')!).render(<CV />)
