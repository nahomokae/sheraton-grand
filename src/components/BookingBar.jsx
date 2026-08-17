import { useState } from 'react'
import { useBooking } from '../context/BookingContext.jsx'
import { todayISO, addDaysISO, shiftISO, nightsBetween } from '../utils.js'
import { IconCalendar, IconUsers, IconTag, IconArrowRight } from '../icons.jsx'

export default function BookingBar() {
  const { openBooking } = useBooking()
  const [checkIn, setCheckIn] = useState(addDaysISO(7))
  const [checkOut, setCheckOut] = useState(addDaysISO(9))
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [promo, setPromo] = useState('')
  const [err, setErr] = useState('')

  const submit = e => {
    e.preventDefault()
    if (nightsBetween(checkIn, checkOut) < 1) { setErr('Check-out must fall after check-in.'); return }
    setErr('')
    openBooking({ checkIn, checkOut, adults, children, promo: promo.trim().toUpperCase() || null })
  }

  return (
    <form className="booking-bar" onSubmit={submit} aria-label="Check availability">
      <label className="bb-field">
        <span className="bb-label"><IconCalendar size={13} /> Check-in</span>
        <input type="date" value={checkIn} min={todayISO()} onChange={e => setCheckIn(e.target.value)} required />
      </label>
      <label className="bb-field">
        <span className="bb-label"><IconCalendar size={13} /> Check-out</span>
        <input type="date" value={checkOut} min={shiftISO(checkIn, 1)} onChange={e => setCheckOut(e.target.value)} required />
      </label>
      <div className="bb-field">
        <span className="bb-label"><IconUsers size={13} /> Guests</span>
        <span className="bb-selects">
          <select value={adults} onChange={e => setAdults(+e.target.value)} aria-label="Adults">
            {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}
          </select>
          <select value={children} onChange={e => setChildren(+e.target.value)} aria-label="Children">
            {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n} child{n === 1 ? '' : 'ren'}</option>)}
          </select>
        </span>
      </div>
      <label className="bb-field bb-promo">
        <span className="bb-label"><IconTag size={13} /> Promo code</span>
        <input type="text" value={promo} onChange={e => setPromo(e.target.value)} placeholder="Optional" />
      </label>
      <button className="btn bb-submit" type="submit">Check availability <IconArrowRight size={14} /></button>
      {err && <p className="bb-err" role="alert">{err}</p>}
    </form>
  )
}