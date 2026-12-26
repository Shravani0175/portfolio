import { kb } from './kb.js'
const STOP = new Set('a an the is are was were of to in on for and or with what who how do does did can you your her she he his about me my tell i it this that at as by from be have has please'.split(' '))
const SYN = { degree: 'education bsc msc', study: 'education msc', studying: 'education msc', college: 'education', university: 'education', intern: 'experience flyrank', work: 'experience project', job: 'experience', tech: 'skills tools', stack: 'skills tools', languages: 'programming python', email: 'contact', hire: 'contact', reach: 'contact', projects: 'project rag resume pcos', design: 'design ui ux behance', interests: 'about interested' }
const stem = w => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w)
const toks = (t, expand) => {
  let w = (t.toLowerCase().match(/[a-z0-9]+/g) || []).filter(x => !STOP.has(x))
  if (expand) w = w.flatMap(x => (SYN[x] ? [x, ...SYN[x].split(' ')] : [x]))
  return w.map(stem)
}
const docs = kb.map(d => toks(d.title + ' ' + d.text))
const df = {}
docs.forEach(d => new Set(d).forEach(t => { df[t] = (df[t] || 0) + 1 }))
const idf = t => Math.log(1 + docs.length / (df[t] || 0.5))
const vec = ts => { const v = {}; ts.forEach(t => { v[t] = (v[t] || 0) + idf(t) }); return v }
const norm = v => Math.sqrt(Object.values(v).reduce((s, x) => s + x * x, 0)) || 1
const dv = docs.map(vec)
const dn = dv.map(norm)
export function ask(q) {
  const qv = vec(toks(q, true)), qn = norm(qv)
  const sc = dv.map((v, i) => { let dot = 0; for (const t in qv) if (v[t]) dot += qv[t] * v[t]; return { i, score: dot / (qn * dn[i]) } }).sort((a, b) => b.score - a.score)
  if (!sc[0] || sc[0].score < 0.1) return []
  return sc.slice(0, 2).filter((s, k) => k === 0 || s.score >= sc[0].score * 0.6).map(s => ({ title: kb[s.i].title, text: kb[s.i].text, score: s.score }))
}
