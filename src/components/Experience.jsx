import Reveal from './Reveal.jsx'
import { AMENITIES } from '../data.js'
import { IconWave, IconDroplet, IconDumbbell, IconCrown, IconSmile, IconBriefcase, IconCar, IconBell } from '../icons.jsx'

const ICONS = { pool: IconWave, spa: IconDroplet, gym: IconDumbbell, lounge: IconCrown, kids: IconSmile, business: IconBriefcase, car: IconCar, bell: IconBell }

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container exp-grid">
        <div className="exp-left">
          <div className="exp-sticky">
            <p className="eyebrow light"><span className="eyebrow-line" />Beyond the room</p>
            <h2 className="sec-title">A resort hiding inside a landmark</h2>
            <p className="sec-blurb">
              Eight floors devoted entirely to being well — water, steam, iron, quiet,
              and a lounge that pours at sunset.
            </p>
            <div className="exp-stats mono"><span>25 M POOL</span><span>LEVEL 32 LOUNGE</span><span>24/7 FITNESS</span></div>
            <figure className="exp-figure">
              <img src="https://picsum.photos/seed/sheraton-infinity-pool/900/1100" alt="Infinity pool over the marina" loading="lazy" />
            </figure>
          </div>
        </div>
        <div className="exp-right">
          {AMENITIES.map((a, i) => {
            const Ic = ICONS[a.icon]
            return (
              <Reveal key={a.name} className="exp-item" delay={i * 40}>
                <span className="exp-icon">{Ic && <Ic size={22} />}</span>
                <div className="exp-txt"><h3>{a.name}</h3><p>{a.desc}</p></div>
                <span className="exp-hours mono">{a.hours}</span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}