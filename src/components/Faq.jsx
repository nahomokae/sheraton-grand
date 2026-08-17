import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { FAQS } from '../data.js'
import { IconChevronDown } from '../icons.jsx'

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section id="faq" className="section faq-section">
      <SectionHeading eyebrow="Good to know" title="Questions, answered" center />
      <div className="container faq">
        {FAQS.map((f, i) => (
          <div key={f.q} className={`faq-item ${openIdx === i ? 'open' : ''}`}>
            <button aria-expanded={openIdx === i} onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
              <span>{f.q}</span>
              <IconChevronDown size={18} />
            </button>
            <div className="faq-a"><div className="faq-a-in"><p>{f.a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  )
}