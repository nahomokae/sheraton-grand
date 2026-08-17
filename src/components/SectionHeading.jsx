import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, blurb, center = false }) {
  return (
    <Reveal className={`sec-head container ${center ? 'center' : ''}`}>
      <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
      <h2 className="sec-title">{title}</h2>
      {blurb && <p className="sec-blurb">{blurb}</p>}
    </Reveal>
  )
}