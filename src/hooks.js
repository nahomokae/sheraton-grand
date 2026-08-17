import { useEffect, useRef, useState } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = e => setReduced(e.matches)
    mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener('change', on)
    return () => mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener('change', on)
  }, [])
  return reduced
}

/* Scramble-decode text effect */
export function useScramble(text, delay = 300) {
  const reduced = useReducedMotion()
  const [out, setOut] = useState(reduced ? text : '')
  useEffect(() => {
    if (reduced) { setOut(text); return }
    const chars = 'AEHLMNORSTU·—★'
    let raf, frame = 0
    const start = performance.now() + delay
    const tick = now => {
      if (now < start) { raf = requestAnimationFrame(tick); return }
      frame++
      const reveal = Math.floor(frame / 2)
      if (reveal >= text.length) { setOut(text); return }
      setOut(text.split('').map((c, i) =>
        i < reveal ? c : (c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)])
      ).join(''))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, reduced])
  return out
}

/* Count-up that fires when scrolled into view */
export function useCountUp(target, dur = 1800) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) { setVal(target); return }
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = t => {
        const p = Math.min(1, (t - t0) / dur)
        setVal(Math.round(target * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [target, dur, reduced])
  return { ref, val }
}