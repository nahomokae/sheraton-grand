import { useEffect, useState } from 'react'
import { useBooking } from '../context/BookingContext.jsx'
import { useUI, CURRENCIES } from '../context/UIContext.jsx'
import { IconMenu, IconClose, IconGlobe } from '../icons.jsx'

const LINKS = [
  ['Stay', '#stay'], ['Offers', '#offers'], ['Dine', '#dine'], ['Experience', '#experience'],
  ['Events', '#events'], ['Gallery', '#gallery'], ['Contact', '#contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { openBooking } = useBooking()
  const { currency, setCurrency } = useUI()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { document.body.classList.toggle('no-scroll', menu) }, [menu])

  return (
    <>
      <nav className={`nav ${scrolled || menu ? 'solid' : ''}`} aria-label="Primary">
        <div className="nav-in container-wide">
          <a href="#top" className="brand" onClick={() => setMenu(false)}>
            <span className="brand-mark">S</span>
            <span className="brand-text">SHERATON<small>GRAND · MARINA BAY</small></span>
          </a>
          <ul className="nav-links">
            {LINKS.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          <div className="nav-tools">
            <label className="currency">
              <IconGlobe size={15} />
              <select value={currency} onChange={e => setCurrency(e.target.value)} aria-label="Currency">
                {Object.keys(CURRENCIES).map(c => <option key={c}>{c}</option>)}
              </select>
            </label>
            <button className="btn small" onClick={() => { setMenu(false); openBooking() }}>Reserve</button>
            <button className="nav-burger" onClick={() => setMenu(v => !v)}
              aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}>
              {menu ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </nav>

      {menu && (
        <div className="mobile-menu">
          {LINKS.map(([label, href], i) => (
            <a key={href} href={href} style={{ '--d': `${i * 60}ms` }} onClick={() => setMenu(false)}>{label}</a>
          ))}
          <button className="btn" onClick={() => { setMenu(false); openBooking() }}>Reserve a stay</button>
        </div>
      )}
    </>
  )
}