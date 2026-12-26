import Reveal from './Reveal.jsx'
export default function About() {
  return (
    <section id="about" className="section soft">
      <Reveal className="wrap about">
        <h2>A little about me.</h2>
        <div>
          <p>I recently completed my BSc in Information Technology and am now pursuing an MSc in Information Technology with a specialisation in Artificial Intelligence.</p>
          <p>I enjoy building practical applications with AI and machine learning, from document-based assistants to tools that give people useful feedback. I'm most curious about how language models and retrieval can solve real-world problems, and I'm still learning something new with every project.</p>
          <p className="now">Currently exploring: large language models, retrieval-augmented generation and deep learning.</p>
        </div>
      </Reveal>
    </section>
  )
}
