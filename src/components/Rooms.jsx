import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { useBooking } from '../context/BookingContext.jsx'
import { useUI } from '../context/UIContext.jsx'
import { ROOMS } from '../data.js'
import { IconRuler, IconBed, IconUsers } from '../icons.jsx'

export default function Rooms() {
  const { openBooking } = useBooking()
  const { money } = useUI()
  return (
    <section id="stay" className="section rooms">
      <SectionHeading eyebrow="Rooms & suites" title="Sleep above the water"
        blurb="Every room opens to the marina or the sea. Feathers or foam, high floor or courtyard hush — tell us, and consider it done." />
      <div className="rooms-grid container">
        {ROOMS.map((r, i) => (
          <Reveal key={r.id} className="room-card" delay={(i % 3) * 90}>
            <figure className="room-media">
              <img src={`https://picsum.photos/seed/${r.seed}/840/620`} alt={r.name} loading="lazy" />
              {r.tag && <figcaption className="room-tag mono">{r.tag}</figcaption>}
            </figure>
            <div className="room-body">
              <h3>{r.name}</h3>
              <ul className="room-meta mono">
                <li><IconRuler size={13} /> {r.size} m²</li>
                <li><IconBed size={13} /> {r.bed}</li>
                <li><IconUsers size={13} /> Sleeps {r.occupancy}</li>
              </ul>
              <ul className="room-perks">{r.perks.map(p => <li key={p}>{p}</li>)}</ul>
              <div className="room-foot">
                <p className="room-price">from <strong>{money(r.rate)}</strong><span>/ night</span></p>
                <button className="btn" onClick={() => openBooking({ roomId: r.id })}>Reserve</button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}