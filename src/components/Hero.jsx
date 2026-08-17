import { useScramble, useReducedMotion } from '../hooks.js'
import BookingBar from './BookingBar.jsx'
import { IconStar, IconPin } from '../icons.jsx'

export default function Hero() {
  const eyebrow = useScramble('SHERATON GRAND · MARINA BAY ★★★★★', 400)
  const reduced = useReducedMotion()

  return (
    <header className="hero" id="top">
      <div className={`hero-media ${reduced ? '' : 'kenburns'}`}>
        <img src="https://picsum.photos/seed/sheraton-grand-facade-dusk/1920/1200"
          alt="The Sheraton Grand Marina Bay tower at dusk over the water" />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-inner container">
        <p className="hero-eyebrow mono">{eyebrow}</p>
        <h1 className="hero-title">
          <span className="line-mask"><span style={{ '--d': '150ms' }}>The city glitters.</span></span>
          <span className="line-mask"><span style={{ '--d': '320ms' }}><em>Your haven</em> awaits.</span></span>
        </h1>
        <p className="hero-sub">
          Four hundred and eighty-six rooms above the marina — a 25-metre infinity pool,
          four floors of dining, and the calmest Club Lounge in the city.
        </p>
        <div className="hero-meta">
          <span className="chip"><IconStar size={13} /> 4.8 · 12,480 verified reviews</span>
          <span className="chip"><IconPin size={13} /> 1 Harbour Crescent, Marina Bay</span>
          <span className="chip">Marriott Bonvoy® partner</span>
        </div>
      </div>

      <div className="booking-shell"><BookingBar /></div>
    </header>
  )
}