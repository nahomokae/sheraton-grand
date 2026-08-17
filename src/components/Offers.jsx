import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { useBooking } from '../context/BookingContext.jsx'
import { OFFERS } from '../data.js'
import { IconArrowRight } from '../icons.jsx'

export default function Offers() {
  const { openBooking } = useBooking()
  return (
    <section id="offers" className="section offers">
      <SectionHeading eyebrow="Signature offers" title="Reasons to stay a little longer"
        blurb="Seasonal rates and quiet luxuries, bookable direct — no middlemen, no hidden fees, best rate guaranteed." />
      <div className="offers-stack container">
        {OFFERS.map((o, i) => (
          <Reveal key={o.id} className={`offer v${i % 4}`} style={{ '--i': i }}>
            <div className="offer-media">
              <img src={`https://picsum.photos/seed/${o.seed}/900/640`} alt={o.title} loading="lazy" />
              <span className="offer-save mono">{o.save}</span>
            </div>
            <div className="offer-body">
              <span className="offer-code mono">CODE · {o.code}</span>
              <h3>{o.title}</h3>
              <p>{o.blurb}</p>
              <ul className="offer-points">{o.bullets.map(b => <li key={b}>{b}</li>)}</ul>
              <button className="btn ghost" onClick={() => openBooking({ promo: o.code })}>
                Redeem {o.code} <IconArrowRight size={14} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}