import Reveal from './Reveal.jsx'
import { projects, links } from '../data.js'
import cases from '../caseStudies.json'
export default function Projects() {
  return (
    <section id="projects" className="section soft">
      <div className="wrap">
        <Reveal as="h2">Featured projects</Reveal>
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} className={`project ${i % 2 ? 'flip' : ''}`}>
            <div className="shot" role="img" aria-label={`Preview of ${p.title}`}>
              {p.image ? <img src={p.image} alt="" loading="lazy" /> : (
                <>
                  <div className="dots"><i /><i /><i /></div>
                  <strong>{p.title}</strong>
                  <div className="lines"><b /><b /><b /></div>
                </>
              )}
            </div>
            <div className="p-body">
              <p className="kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul className="tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
              <div className="btns">
                {p.demo && <a className="btn primary sm" href={p.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                {p.github && <a className="btn ghost sm" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              </div>
              {cases[i] && (
                <details className="case">
                  <summary>View case study</summary>
                  <p>{cases[i].goal}</p>
                  <ol className="flow">{cases[i].steps.map(s => <li key={s}>{s}</li>)}</ol>
                  {cases[i].note && <p className="note">{cases[i].note}</p>}
                </details>
              )}
            </div>
          </Reveal>
        ))}
        <Reveal className="designs">
          <div className="d-head">
            <h3>UI/UX designs</h3>
            <a className="btn primary" href={links.behance} target="_blank" rel="noreferrer">View my work on Behance ↗</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
