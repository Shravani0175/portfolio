import { useEffect, useState } from 'react'
const ICONS = {"home": "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5\"/>", "user": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 3.6-7 8-7s8 3 8 7\"/>", "code": "<path d=\"m8 8-5 4 5 4\"/><path d=\"m16 8 5 4-5 4\"/><path d=\"m14 5-4 14\"/>", "window": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"M3 9.5h18\"/>", "briefcase": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7\"/><path d=\"M3 13h18\"/>", "cap": "<path d=\"M2 9.5 12 5l10 4.5L12 14z\"/><path d=\"M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5\"/>", "mail": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"m3.5 7 8.5 6 8.5-6\"/>"}
const items = [["top", "Home", "home"], ["about", "About", "user"], ["skills", "Skills", "code"], ["projects", "Projects", "window"], ["experience", "Experience", "briefcase"], ["education", "Education", "cap"], ["contact", "Contact", "mail"]]
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
export default function Nav() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <header className="nav">
      <a className="nav-side" href="#top">Shravani Dandane</a>
      <nav className="pill" aria-label="Main">
        {items.map(([id, label, icon]) => (
          <a key={id} href={`#${id}`} className={`ni${active === id ? ' active' : ''}`} aria-label={label} title={label} aria-current={active === id ? 'true' : undefined}>
            <Icon name={icon} /><span>{label}</span>
          </a>
        ))}
      </nav>
      <span className="nav-side r">Portfolio ’26</span>
    </header>
  )
}
