// AI-themed cursor: a "detection box" that snaps around what you hover,
// plus a drifting neural-network canvas in the hero. Desktop mouse only.
const INTERACTIVE = 'a,button,input,textarea,summary,.ni'

function kind(el) {
  if (el.matches('.ni')) return 'menu'
  if (el.matches('input,textarea')) return 'input'
  if (el.matches('summary')) return 'toggle'
  if (el.matches('button,.btn')) return 'button'
  if (el.matches('a')) return 'link'
  if (el.matches('.project')) return 'project'
  return 'skill'
}

function initBox() {
  const box = document.createElement('div')
  const label = document.createElement('span')
  box.className = 'dbox'
  box.setAttribute('aria-hidden', 'true')
  box.appendChild(label)
  document.body.appendChild(box)
  let mx = -100, my = -100, cx = -100, cy = -100, cw = 18, ch = 18, target = null, first = true
  addEventListener('pointermove', e => {
    mx = e.clientX
    my = e.clientY
    if (first) { cx = mx - 9; cy = my - 9; first = false }
    const t = e.target instanceof Element ? e.target : null
    // Only active over the hero; everywhere else the normal cursor is used
    const inHero = !!t && !!t.closest('#top') && !t.closest('.nav,.botw')
    if (!inHero) { target = null; box.classList.remove('on', 'hit'); return }
    target = t.closest(INTERACTIVE) || t.closest('.project') || t.closest('.skill-row li,.track span')
    box.classList.add('on')
    box.classList.toggle('hit', !!target)
    if (target) label.textContent = kind(target)
  }, { passive: true })
  document.documentElement.addEventListener('mouseleave', () => box.classList.remove('on'))
  const loop = () => {
    let tx = mx - 9, ty = my - 9, tw = 18, th = 18
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect()
      tx = r.left - 6; ty = r.top - 6; tw = r.width + 12; th = r.height + 12
    }
    cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22
    cw += (tw - cw) * 0.22; ch += (th - ch) * 0.22
    box.style.transform = `translate(${cx}px,${cy}px)`
    box.style.width = cw + 'px'
    box.style.height = ch + 'px'
    requestAnimationFrame(loop)
  }
  loop()
}

function initNetwork() {
  const hero = document.getElementById('top')
  if (!hero) return
  const cv = document.createElement('canvas')
  cv.className = 'nnet'
  cv.setAttribute('aria-hidden', 'true')
  hero.prepend(cv)
  const ctx = cv.getContext('2d')
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let W = 0, H = 0, nodes = [], visible = true, looping = false
  const mouse = { x: -999, y: -999 }
  function size() {
    const r = hero.getBoundingClientRect()
    W = r.width; H = r.height
    cv.width = W * dpr; cv.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const n = Math.round(Math.min(60, (W * H) / 22000))
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 }))
  }
  function frame() {
    if (!visible || document.hidden) { looping = false; return }
    ctx.clearRect(0, 0, W, H)
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy
      if (n.x < 0 || n.x > W) n.vx *= -1
      if (n.y < 0 || n.y > H) n.vy *= -1
    })
    ctx.lineWidth = 1
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
        if (d < 120) { ctx.strokeStyle = `rgba(201,184,255,${(1 - d / 120) * 0.22})`; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke() }
      }
      const dm = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y)
      if (dm < 170) { ctx.strokeStyle = `rgba(201,184,255,${(1 - dm / 170) * 0.6})`; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke() }
    }
    ctx.fillStyle = 'rgba(201,184,255,.85)'
    nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2); ctx.fill() })
    requestAnimationFrame(frame)
  }
  function start() { if (!looping) { looping = true; requestAnimationFrame(frame) } }
  size()
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start() }).observe(hero)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start() })
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top })
  hero.addEventListener('pointerleave', () => { mouse.x = -999; mouse.y = -999 })
  let t
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(size, 200) })
  start()
}

export function initCursor() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
  initNetwork()
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) initBox()
}
