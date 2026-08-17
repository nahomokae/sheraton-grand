import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { useUI } from '../context/UIContext.jsx'
import { DINING } from '../data.js'
import { IconClock, IconArrowRight } from '../icons.jsx'

export default function Dining() {
  const { notify } = useUI()
  return (
    <section id="dine" className="section dining">
      <SectionHeading eyebrow="Dining" title="Four tables, one skyline"
        blurb="From first coffee in the Atrium to the last cocktail on Level 42 — every service, every mood." />
      <div className="dine-list container">
        {DINING.map((d, i) => (
          <Reveal key={d.name} className="dine-row" delay={i * 60}>
            <span className="dine-index mono">{String(i + 1).padStart(2, '0')}</span>
            <figure className="dine-media">
              <img src={`https://picsum.photos/seed/${d.seed}/520/380`} alt={d.name} loading="lazy" />
            </figure>
            <div className="dine-txt">
              <h3>{d.name} <small>{d.cuisine}</small></h3>
              <p>{d.desc}</p>
              <p className="dine-dress mono">DRESS · {d.dress}</p>
            </div>
            <div className="dine-side">
              <p className="mono dine-hours"><IconClock size={13} /> {d.hours}</p>
              <button className="link-btn" onClick={() => notify(`${d.name} — our maître d\u2019 will confirm your table shortly.`)}>
                Reserve a table <IconArrowRight size={12} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}