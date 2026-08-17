import Reveal from './Reveal.jsx'
import { useUI } from '../context/UIContext.jsx'
import { EVENT_SPACES } from '../data.js'

export default function Events() {
  const { notify } = useUI()
  return (
    <section id="events" className="section events">
      <div className="container events-grid">
        <Reveal className="events-media">
          <img src="https://picsum.photos/seed/sheraton-grand-ballroom/900/1100" alt="The Grand Ballroom set for a gala" loading="lazy" />
          <span className="events-badge mono">WEDDINGS · GALAS · SUMMITS</span>
        </Reveal>
        <div className="events-body">
          <p className="eyebrow"><span className="eyebrow-line" />Events & celebrations</p>
          <h2 className="sec-title">Rooms that rise to the occasion</h2>
          <p className="sec-blurb">
            A dedicated events team, menus built with our executive chef, and spaces
            that flex from twelve delegates to seven hundred dancing guests.
          </p>
          <ul className="events-spaces">
            {EVENT_SPACES.map(s => (
              <li key={s.name}><h4>{s.name}</h4><p className="mono">{s.size} · {s.capacity}</p></li>
            ))}
          </ul>
          <div className="events-cta">
            <button className="btn" onClick={() => notify('Thank you — our events team will call you within the hour.')}>Request a proposal</button>
            <button className="btn ghost" onClick={() => notify('Event fact sheet sent to your downloads.')}>Download fact sheet</button>
          </div>
        </div>
      </div>
    </section>
  )
}