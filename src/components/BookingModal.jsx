import { useEffect, useMemo, useRef, useState } from 'react'
import { useBooking } from '../context/BookingContext.jsx'
import { useUI } from '../context/UIContext.jsx'
import { ROOMS, ADDONS, TAX_RATE, PROMOS } from '../data.js'
import { todayISO, addDaysISO, shiftISO, nightsBetween, fmtDate, genCode, validEmail } from '../utils.js'
import { IconClose, IconCheck, IconMinus, IconPlus } from '../icons.jsx'

const STEPS = ['Dates & room', 'Extras & guest', 'Confirm']

function Stepper({ label, value, set, min, max }) {
  return (
    <div className="field">
      <span className="f-label">{label}</span>
      <div className="stepper">
        <button type="button" onClick={() => set(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${label}`}><IconMinus size={14} /></button>
        <span>{value}</span>
        <button type="button" onClick={() => set(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${label}`}><IconPlus size={14} /></button>
      </div>
    </div>
  )
}

export default function BookingModal() {
  const { open, prefill, closeBooking } = useBooking()
  const { money } = useUI()
  const panelRef = useRef(null)

  const [step, setStep] = useState(0)
  const [checkIn, setCheckIn] = useState(addDaysISO(7))
  const [checkOut, setCheckOut] = useState(addDaysISO(9))
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [roomId, setRoomId] = useState(ROOMS[0].id)
  const [addons, setAddons] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '', requests: '' })
  const [errors, setErrors] = useState({})
  const [confirming, setConfirming] = useState(false)
  const [code, setCode] = useState(null)

  useEffect(() => {
    if (!open) return
    setStep(0); setCode(null); setErrors({}); setAddons([]); setConfirming(false)
    setCheckIn(prefill?.checkIn || addDaysISO(7))
    setCheckOut(prefill?.checkOut || addDaysISO(9))
    setAdults(prefill?.adults || 2)
    setChildren(prefill?.children || 0)
    if (prefill?.roomId && ROOMS.some(r => r.id === prefill.roomId)) setRoomId(prefill.roomId)
    document.body.classList.add('no-scroll')
    const t = setTimeout(() => panelRef.current?.focus(), 60)
    return () => { document.body.classList.remove('no-scroll'); clearTimeout(t) }
  }, [open]) // eslint-disable-line

  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && closeBooking()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeBooking])

  const room = useMemo(() => ROOMS.find(r => r.id === roomId), [roomId])
  const nights = nightsBetween(checkIn, checkOut)
  const validDates = nights > 0
  const roomTotal = nights * room.rate
  const addonsTotal = addons.reduce((s, id) => s + ADDONS.find(a => a.id === id).price, 0)
  const tax = Math.round((roomTotal + addonsTotal) * TAX_RATE)
  const total = roomTotal + addonsTotal + tax

  if (!open) return null

  const toggleAddon = id => setAddons(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id])
  const setF = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const next = () => {
    if (step === 0 && !validDates) { setErrors({ dates: 'Check-out must be after check-in.' }); return }
    if (step === 1) {
      const e = {}
      if (form.name.trim().length < 2) e.name = 'Please tell us the guest name.'
      if (!validEmail(form.email)) e.email = 'Enter a valid email address.'
      if (form.phone && form.phone.replace(/\D/g, '').length < 7) e.phone = 'That number looks short.'
      setErrors(e)
      if (Object.keys(e).length) return
    }
    setErrors({})
    setStep(s => Math.min(s + 1, 2))
  }

  const confirm = () => {
    setConfirming(true)
    setTimeout(() => { setCode(genCode()); setConfirming(false) }, 900)
  }

  const guestLine = `${adults} adult${adults > 1 ? 's' : ''}${children ? `, ${children} child${children > 1 ? 'ren' : ''}` : ''}`

  return (
    <div className="modal-backdrop" onMouseDown={closeBooking}>
      <div className="modal" ref={panelRef} tabIndex={-1} role="dialog" aria-modal="true"
        aria-label="Reserve your stay" onMouseDown={e => e.stopPropagation()}>

        <div className="modal-top">
          <div>
            <p className="mono modal-brand">SHERATON GRAND · RESERVATIONS</p>
            {code
              ? <p className="mono modal-step-label">CONFIRMED</p>
              : <div className="modal-steps">{STEPS.map((s, i) => <span key={s} className={i <= step ? 'on' : ''}>{i + 1} · {s}</span>)}</div>}
          </div>
          <button className="icon-btn" onClick={closeBooking} aria-label="Close booking"><IconClose /></button>
        </div>

        {code ? (
          <div className="modal-body success">
            <span className="success-ring"><IconCheck size={26} /></span>
            <h3 className="success-title">Consider it done{form.name ? `, ${form.name.split(' ')[0]}` : ''}.</h3>
            <p className="success-sub">Confirmation <strong className="mono">{code}</strong> · sent to {form.email}</p>
            <div className="confirm-lines">
              <div><span>Dates</span><strong>{fmtDate(checkIn)} → {fmtDate(checkOut)} · {nights} night{nights > 1 ? 's' : ''}</strong></div>
              <div><span>Room</span><strong>{room.name}</strong></div>
              <div><span>Guests</span><strong>{guestLine}</strong></div>
              <div className="grand-line"><span>Total · taxes included</span><strong>{money(total)}</strong></div>
            </div>
            <p className="fine">Free cancellation until 48 hours before arrival · Pay at the property</p>
            <button className="btn" onClick={closeBooking}>Wonderful — see you soon</button>
          </div>
        ) : (
          <>
            <div className="modal-grid">
              <div className="modal-main">
                {step === 0 && (
                  <div className="step-panel" key="s0">
                    <div className="field-row two">
                      <label className="field"><span className="f-label">Check-in</span>
                        <input type="date" value={checkIn} min={todayISO()} onChange={e => setCheckIn(e.target.value)} /></label>
                      <label className="field"><span className="f-label">Check-out</span>
                        <input type="date" value={checkOut} min={shiftISO(checkIn, 1)} onChange={e => setCheckOut(e.target.value)} /></label>
                    </div>
                    {errors.dates && <p className="err" role="alert">{errors.dates}</p>}
                    <div className="field-row two">
                      <Stepper label="Adults" value={adults} set={setAdults} min={1} max={6} />
                      <Stepper label="Children" value={children} set={setChildren} min={0} max={4} />
                    </div>
                    <h4 className="modal-sub">Choose your room</h4>
                    <div className="room-options">
                      {ROOMS.map(r => (
                        <label key={r.id} className={`room-option ${r.id === roomId ? 'sel' : ''}`}>
                          <input type="radio" name="room" checked={r.id === roomId} onChange={() => setRoomId(r.id)} />
                          <span className="ro-name">{r.name}<small>{r.size} m² · {r.bed} · sleeps {r.occupancy}</small></span>
                          <span className="ro-price mono">{money(r.rate)}<small>/night</small></span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="step-panel" key="s1">
                    <h4 className="modal-sub">Tailor your arrival</h4>
                    <div className="addon-grid">
                      {ADDONS.map(a => (
                        <label key={a.id} className={`addon ${addons.includes(a.id) ? 'sel' : ''}`}>
                          <input type="checkbox" checked={addons.includes(a.id)} onChange={() => toggleAddon(a.id)} />
                          <span className="addon-name">{a.name}<small>{a.desc}</small></span>
                          <span className="mono addon-price">+{money(a.price)}</span>
                        </label>
                      ))}
                    </div>
                    <h4 className="modal-sub">Guest details</h4>
                    <div className="field-row two">
                      <label className="field"><span className="f-label">Full name</span>
                        <input value={form.name} onChange={setF('name')} placeholder="Amina Rahman" />
                        {errors.name && <em className="err">{errors.name}</em>}</label>
                      <label className="field"><span className="f-label">Email</span>
                        <input type="email" value={form.email} onChange={setF('email')} placeholder="you@email.com" />
                        {errors.email && <em className="err">{errors.email}</em>}</label>
                    </div>
                    <div className="field-row two">
                      <label className="field"><span className="f-label">Phone (optional)</span>
                        <input value={form.phone} onChange={setF('phone')} placeholder="+971 …" />
                        {errors.phone && <em className="err">{errors.phone}</em>}</label>
                      <label className="field"><span className="f-label">Arriving around (optional)</span>
                        <input value={form.requests} onChange={setF('requests')} placeholder="Flight EK 384, 21:40" />
                      </label>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="step-panel" key="s2">
                    <h4 className="modal-sub">Almost yours</h4>
                    <div className="confirm-lines">
                      <div><span>Dates</span><strong>{fmtDate(checkIn)} → {fmtDate(checkOut)} · {nights} night{nights > 1 ? 's' : ''}</strong></div>
                      <div><span>Room</span><strong>{room.name}</strong></div>
                      <div><span>Guests</span><strong>{guestLine}</strong></div>
                      <div><span>Guest</span><strong>{form.name} · {form.email}</strong></div>
                      {addons.length > 0 && <div><span>Extras</span><strong>{addons.map(id => ADDONS.find(a => a.id === id).name).join(', ')}</strong></div>}
                    </div>
                    <p className="fine">By confirming you accept the reservation policy. Free cancellation until 48 hours before arrival — afterwards the first night is charged.</p>
                  </div>
                )}
              </div>

              <aside className="modal-side">
                <h4 className="mono">YOUR STAY</h4>
                <dl>
                  <div><dt>Dates</dt><dd>{fmtDate(checkIn)} → {fmtDate(checkOut)}</dd></div>
                  <div><dt>Length</dt><dd>{validDates ? `${nights} night${nights > 1 ? 's' : ''}` : '—'}</dd></div>
                  <div><dt>Room</dt><dd>{room.name}</dd></div>
                  <div><dt>Guests</dt><dd>{guestLine}</dd></div>
                  {addons.length > 0 && <div><dt>Extras</dt><dd>{addons.map(id => ADDONS.find(a => a.id === id).name).join(' · ')}</dd></div>}
                </dl>
                <div className="side-totals">
                  <div><span>Room · {nights || 0} night{nights === 1 ? '' : 's'}</span><span>{money(roomTotal)}</span></div>
                  <div><span>Extras</span><span>{money(addonsTotal)}</span></div>
                  <div><span>Taxes & fees (12%)</span><span>{money(tax)}</span></div>
                  <div className="grand"><span>Total</span><span>{money(total)}</span></div>
                </div>
                {prefill?.promo && PROMOS.includes(prefill.promo) &&
                  <p className="promo-chip mono">CODE {prefill.promo} ATTACHED — BENEFITS APPLY</p>}
                <p className="fine">Pay at the property · Best-rate guarantee on direct bookings.</p>
              </aside>
            </div>

            <div className="modal-foot">
              {step > 0 && <button className="btn ghost" onClick={() => setStep(s => s - 1)}>Back</button>}
              <span className="foot-spacer" />
              {step < 2 && <button className="btn" onClick={next} disabled={step === 0 && !validDates}>Continue</button>}
              {step === 2 && (
                <button className="btn" onClick={confirm} disabled={confirming}>
                  {confirming ? 'Securing your room…' : `Confirm · ${money(total)}`}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}