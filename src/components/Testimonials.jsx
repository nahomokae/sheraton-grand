import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { TESTIMONIALS } from '../data.js'
import { useReducedMotion } from '../hooks.js'
import { IconStar } from '../icons.jsx'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || hover) return
    const t = setInterval(() => setI(v => (v + 1) % TESTIMONIALS.length), 6000)
    return () => clearInterval(t)
  }, [reduced, hover])

  const t = TESTIMONIALS[i]
  return (
    <section className="section testimonials" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <SectionHeading eyebrow="Guest words" title="In their own words" center />
      <div className="container t-stage" aria-live="polite">
        <blockquote key={i} className="t-slide">
          <p className="t-quote">“{t.text}”</p>
          <footer className="mono">
            <span className="t-stars" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, k) => <IconStar key={k} size={13} />)}
            </span>
            {t.name} · {t.from}
          </footer>
        </blockquote>
        <div className="t-dots" role="tablist" aria-label="Testimonials">
          {TESTIMONIALS.map((x, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`Guest ${k + 1}`}
              className={k === i ? 'on' : ''} onClick={() => setI(k)} />
          ))}
        </div>
      </div>
    </section>
  )
}