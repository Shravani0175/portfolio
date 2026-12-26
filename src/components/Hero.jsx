import { Fragment, useEffect, useRef, useState } from 'react'
const ITEMS = ['Python', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'LLMs', 'RAG', 'Embeddings', 'Prompt Engineering', 'FastAPI', 'TensorFlow', 'Hugging Face']
export default function Hero() {
  // The portrait only shows if you add public/portrait.jpg
  const [photo, setPhoto] = useState(true)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const move = e => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', e.clientX - r.left + 'px')
      el.style.setProperty('--my', e.clientY - r.top + 'px')
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])
  return (
    <section id="top" ref={ref} className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hello">Hello, I'm Shravani</p>
          <h1>{'Building Intelligent Solutions with AI.'.split(' ').map((w, i) => <Fragment key={i}><span className="w" style={{ '--i': i }}>{w}</span>{' '}</Fragment>)}</h1>
          <p className="lead">I'm an aspiring AI/ML engineer exploring machine learning, large language models and generative AI, and turning them into practical applications.</p>
          <div className="btns">
            <a className="btn primary" href="#projects">Explore My Work</a>
            <a className="btn ghost" href="#contact">Let's Connect</a>
          </div>
        </div>
        {photo && (
          <div className="portrait-wrap">
            <div className="portrait">
              <img src="/portrait.jpg" alt="Portrait of Shravani Dandane" onError={() => setPhoto(false)} />
            </div>
          </div>
        )}
      </div>
      <div className="wrap">
        <dl className="facts">
          <div><dt>Studying</dt><dd>MSc Information Technology (Artificial Intelligence), expected 2027</dd></div>
          <div><dt>Completed</dt><dd>BSc Information Technology, 2025</dd></div>
          <div><dt>Focus</dt><dd>LLMs, RAG and deep learning</dd></div>
        </dl>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">{[...ITEMS, ...ITEMS].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>
    </section>
  )
}
