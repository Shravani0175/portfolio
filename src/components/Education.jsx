import Reveal from './Reveal.jsx'
const steps = [
  ['2025', 'BSc Information Technology', 'Completed'],
  ['2025 – 2027', 'MSc Information Technology (Artificial Intelligence)', 'Pursuing'],
]
export default function Education() {
  return (
    <section id="education" className="section soft">
      <div className="wrap">
        <Reveal as="h2">Education</Reveal>
        <ol className="timeline">
          {steps.map(([y, t, s]) => (
            <Reveal as="li" key={t}><span className="year">{y}</span><h3>{t}</h3><p>{s}</p></Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
