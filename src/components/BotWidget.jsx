import { useEffect, useRef, useState } from 'react'
import { ask } from '../rag.js'
const SUGGESTIONS = ['What are you studying?', 'Tell me about the RAG project', 'Which skills do you have?', 'Do you have work experience?']
const Chat = () => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 21 12z" /><circle cx="9" cy="12" r=".7" fill="currentColor" /><circle cx="12.5" cy="12" r=".7" fill="currentColor" /><circle cx="16" cy="12" r=".7" fill="currentColor" /></svg>
const Close = () => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>

export default function BotWidget() {
  const [open, setOpen] = useState(false)
  const [log, setLog] = useState([{ role: 'bot', intro: true }])
  const [q, setQ] = useState('')
  const box = useRef(null)
  const input = useRef(null)
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight }, [log, open])
  useEffect(() => { if (open) input.current?.focus() }, [open])
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const send = text => {
    const t = text.trim()
    if (!t) return
    setLog(l => [...l, { role: 'user', text: t }, { role: 'bot', hits: ask(t) }])
    setQ('')
  }
  return (
    <div className="botw">
      <div className={`bot-panel ${open ? 'open' : ''}`} id="bpanel" role="dialog" aria-label="Ask my portfolio" aria-hidden={!open}>
        <div className="bot-head">
          <div><strong>Ask Shravani’s portfolio</strong><span>Answers come from her portfolio notes</span></div>
          <button className="bot-x" type="button" onClick={() => setOpen(false)} aria-label="Close chat"><Close /></button>
        </div>
        <div className="log" ref={box} aria-live="polite">
          {log.map((m, i) => m.role === 'user' ? <div key={i} className="msg user">{m.text}</div> : (
            <div key={i} className="msg bot">
              {m.intro ? 'Hi! Ask me about my projects, skills, education or experience.' : !m.hits.length ? "I don't have that in my notes. Try asking about my projects, skills, education or experience." : (
                <><p>{m.hits[0].text}</p><ul className="src">{m.hits.map(h => <li key={h.title}>{h.title} – {Math.round(h.score * 100)}% match</li>)}</ul></>
              )}
            </div>
          ))}
        </div>
        <div className="sugg">{SUGGESTIONS.map(s => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}</div>
        <form onSubmit={e => { e.preventDefault(); send(q) }}>
          <input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder="Ask something…" aria-label="Your question" />
          <button className="btn primary sm" type="submit">Ask</button>
        </form>
      </div>
      <span className="bot-tip" aria-hidden="true">Ask me</span>
      <button className="bot-btn" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="bpanel" aria-label={open ? 'Close chat' : 'Open chat'}>
        {open ? <Close /> : <Chat />}
      </button>
    </div>
  )
}
