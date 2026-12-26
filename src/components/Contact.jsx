import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { links } from '../data.js'
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const send = e => {
    e.preventDefault()
    const body = `${f.msg}\n\nFrom: ${f.name} (${f.email})`
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`
  }
  return (
    <section id="contact" className="section">
      <Reveal className="wrap contact">
        <div>
          <h2>Have an interesting idea? Let's connect.</h2>
          <ul className="social">
            <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            <li><a href={links.behance} target="_blank" rel="noreferrer">Behance ↗</a></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <label>Name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Email<input required type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
          <label>Message<textarea required rows="4" value={f.msg} onChange={set('msg')} /></label>
          <button className="btn primary" type="submit">Send message</button>
        </form>
      </Reveal>
    </section>
  )
}
