import Reveal from './Reveal.jsx'
import { skills } from '../data.js'
export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal as="h2">Technical skills</Reveal>
        <div className="skill-list">
          {skills.map(([group, items]) => (
            <Reveal key={group} className="skill-row">
              <h3>{group}</h3>
              <ul>{items.map(s => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
