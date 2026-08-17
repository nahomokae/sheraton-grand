import { useEffect, useRef, useState } from 'react'
import { IconBell, IconClose, IconSend } from '../icons.jsx'

const REPLIES = [
  { m: /pool|swim|sunbed/i, a: 'The 25 m infinity pool on Level 7 is open 06:00–22:00. Towels, sunscreen and infused water are always laid out.' },
  { m: /breakfast|buffet|morning/i, a: 'Veranda serves breakfast 06:30–11:00 (weekends till 11:30). In-room dining runs 24/7 — dial 4.' },
  { m: /spa|massage|sauna|hammam/i, a: 'Shine Spa welcomes you 10:00–22:00 on Level 6. The hammam and cold plunge are complimentary for spa guests.' },
  { m: /airport|car|pickup|transfer|taxi/i, a: 'Chauffeur transfer is AED 220 per way. Share your flight number with concierge and we will track your landing.' },
  { m: /checkout|late/i, a: 'Standard check-out is 12:00. Late check-out is subject to availability — Bonvoy elites enjoy it complimentary.' },
  { m: /wi-?fi|internet/i, a: 'Complimentary fibre Wi-Fi everywhere — join the “SGRAND” network, no password needed.' },
  { m: /bonvoy|points|member/i, a: 'Every stay earns Marriott Bonvoy® points. Add your number at check-in or we will attach it to your folio.' },
]
const FALLBACK = 'A lovely question — let me pass it to our concierge desk. For anything urgent, dial 0 from your room or call +971 4 555 0100.'
const CHIPS = ['Pool hours', 'Breakfast', 'Airport pickup', 'Late check-out', 'Wi-Fi']

export default function Concierge() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([])
  const [typing, setTyping] = useState(false)
  const [text, setText] = useState('')
  const scrollRef = useRef(null)
  const greeted = useRef(false)

  useEffect(() => {
    if (open && !greeted.current) {
      greeted.current = true
      setTyping(true)
      const t = setTimeout(() => {
        setTyping(false)
        setMsgs([{ from: 'bot', text: 'Good evening, and welcome to Sheraton Grand Marina Bay. How may I take care of you today?' }])
      }, 800)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => { scrollRef.current?.scrollTo({ top: 9e5, behavior: 'smooth' }) }, [msgs, typing])

  const send = q => {
    const question = (q ?? text).trim()
    if (!question) return
    setMsgs(m => [...m, { from: 'me', text: question }])
    setText('')
    setTyping(true)
    const hit = REPLIES.find(r => r.m.test(question))
    setTimeout(() => {
      setTyping(false)
      setMsgs(m => [...m, { from: 'bot', text: hit ? hit.a : FALLBACK }])
    }, 750 + Math.random() * 500)
  }

  return (
    <>
      <button className={`concierge-fab ${open ? 'open' : ''}`} onClick={() => setOpen(v => !v)}
        aria-label={open ? 'Close concierge chat' : 'Open concierge chat'} aria-expanded={open}>
        {open ? <IconClose size={20} /> : <IconBell size={22} />}
      </button>

      {open && (
        <div className="concierge" role="dialog" aria-label="Concierge chat">
          <header className="c-head">
            <strong>Sheraton Concierge</strong>
            <span className="mono">● ONLINE · REPLIES INSTANTLY</span>
          </header>
          <div className="c-msgs" ref={scrollRef}>
            {msgs.map((m, i) => (
              <p key={i} className={`c-msg ${m.from}`}>{m.text}</p>
            ))}
            {typing && <p className="c-msg bot typing"><i /><i /><i /></p>}
            {msgs.length <= 1 && !typing && (
              <div className="c-chips">
                {CHIPS.map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}
              </div>
            )}
          </div>
          <form className="c-input" onSubmit={e => { e.preventDefault(); send() }}>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Ask me anything…" aria-label="Message the concierge" />
            <button type="submit" aria-label="Send"><IconSend size={16} /></button>
          </form>
        </div>
      )}
    </>
  )
}