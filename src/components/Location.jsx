import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { DISTANCES } from '../data.js'
import { IconPin, IconPhone, IconMail, IconArrowRight } from '../icons.jsx'

export default function Location() {
  return (
    <section id="location" className="section location">
      <SectionHeading eyebrow="Location" title="Planted on the promenade"
        blurb="One harbour address, everything else within reach." />
      <div className="container loc-grid">
        <Reveal className="loc-info">
          <address className="loc-address">
            <IconPin size={18} />
            <span>Sheraton Grand Marina Bay<br />1 Harbour Crescent, Marina Bay<br /><span className="mono">25.2048° N · 55.2708° E</span></span>
          </address>
          <p className="loc-line"><IconPhone size={15} /> +971 4 555 0100</p>
          <p className="loc-line"><IconMail size={15} /> stay@sheratongrandbay.com</p>
          <ul className="dist">
            {DISTANCES.map(d => (
              <li key={d.place}><span>{d.place}</span><i className="lead" /><span className="mono">{d.time}</span></li>
            ))}
          </ul>
          <div className="loc-cta">
            <a className="btn" href="https://maps.google.com/?q=Sheraton+Grand+Marina+Bay" target="_blank" rel="noreferrer">
              Get directions <IconArrowRight size={14} />
            </a>
            <a className="btn ghost" href="tel:+97145550100">Call the concierge</a>
          </div>
        </Reveal>
        <Reveal className="loc-map" delay={120}>
          <img src="https://picsum.photos/seed/sheraton-marina-map/1000/760" alt="Stylised map of the marina district" loading="lazy" />
          <span className="pin" aria-hidden="true" />
          <span className="loc-map-cap mono">MARINA BAY DISTRICT · WE ARE THE GOLD PIN</span>
        </Reveal>
      </div>
    </section>
  )
}