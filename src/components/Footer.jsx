import { useUI } from '../context/UIContext.jsx'
import { IconPin, IconPhone, IconMail, IconInstagram, IconFacebook, IconXSocial, IconYoutube } from '../icons.jsx'

export default function Footer() {
  const { notify } = useUI()
  const year = new Date().getFullYear()
  const social = n => () => notify(`Opening ${n}…`)

  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div className="f-brand">
          <a href="#top" className="brand"><span className="brand-mark">S</span>
            <span className="brand-text">SHERATON<small>GRAND · MARINA BAY</small></span></a>
          <p>Five-star waterfront hospitality since 1987 — 486 rooms, four tables, one unforgettable skyline.</p>
          <div className="f-social">
            <button onClick={social('Instagram')} aria-label="Instagram"><IconInstagram size={17} /></button>
            <button onClick={social('Facebook')} aria-label="Facebook"><IconFacebook size={17} /></button>
            <button onClick={social('X')} aria-label="X"><IconXSocial size={17} /></button>
            <button onClick={social('YouTube')} aria-label="YouTube"><IconYoutube size={17} /></button>
          </div>
        </div>
        <nav className="f-col" aria-label="Explore">
          <h4 className="mono">EXPLORE</h4>
          <a href="#stay">Rooms & suites</a>
          <a href="#offers">Offers</a>
          <a href="#dine">Dining</a>
          <a href="#experience">Amenities</a>
          <a href="#events">Events</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <div className="f-col">
          <h4 className="mono">CONTACT</h4>
          <p><IconPin size={14} /> 1 Harbour Crescent, Marina Bay</p>
          <p><IconPhone size={14} /> +971 4 555 0100</p>
          <p><IconMail size={14} /> stay@sheratongrandbay.com</p>
        </div>
        <div className="f-col">
          <h4 className="mono">HOUSE NOTES</h4>
          <p>Check-in 15:00 · Check-out 12:00</p>
          <p>Breakfast 06:30 – 11:00</p>
          <p>Pool 06:00 – 22:00</p>
          <p>Concierge & fitness, 24/7</p>
        </div>
      </div>
      <div className="container f-bottom">
        <p className="mono">© {year} SHERATON GRAND MARINA BAY — CONCEPT BUILD</p>
        <p className="mono">PRIVACY · TERMS · COOKIES</p>
      </div>
    </footer>
  )
}