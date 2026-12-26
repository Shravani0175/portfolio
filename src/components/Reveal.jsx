import { useEffect, useRef } from 'react'
export default function Reveal({ as: T = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <T ref={ref} className={`reveal ${className}`} {...rest}>{children}</T>
}
