import { useState } from 'react'
import { useUI } from '../context/UIContext.jsx'
import { validEmail } from '../utils.js'
import { IconSend, IconSparkle } from '../icons.jsx'

export default function Newsletter() {
  const { notify } = useUI()
  const [email, setEmail] = useState('')

  const submit = e => {
    e.preventDefault()
    if (!validEmail(email)) { notify('That email looks off — mind checking it?'); return }
    setEmail('')
    notify('Welcome aboard — first light, first offers.')
  }

  return (
    <section id="newsletter" className="section newsletter">
      <div className="container news-inner">
        <p className="eyebrow light center-row"><span className="eyebrow-line" /><IconSparkle size={15} /> The first-light list</p>
        <h2 className="sec-title">Offers land here first.</h2>
        <p className="sec-blurb">One email a month — seasonal rates, suite upgrades and the occasional secret weekend.</p>
        <form className="news-form" onSubmit={submit}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="your@email.com" aria-label="Email address" required />
          <button className="btn" type="submit">Subscribe <IconSend size={14} /></button>
        </form>
        <p className="mono news-note">BONVOY® MEMBERS EARN ON EVERY DIRECT STAY</p>
      </div>
    </section>
  )
}