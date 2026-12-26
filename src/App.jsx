import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import BotWidget from './components/BotWidget.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero /><About /><Skills /><Projects /><Experience /><Education /><Contact />
      </main>
      <footer className="footer"><div className="wrap"><span>© 2026 Shravani Dandane</span><a href="#top">Back to top ↑</a></div></footer>
      <BotWidget />
    </>
  )
}
