import { useCallback, useEffect, useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { GALLERY } from '../data.js'
import { IconClose, IconChevronLeft, IconChevronRight } from '../icons.jsx'

export default function Gallery() {
  const [active, setActive] = useState(null)

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(dir => setActive(a => a === null ? a : (a + dir + GALLERY.length) % GALLERY.length), [])

  useEffect(() => {
    if (active === null) return
    const onKey = e => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll') }
  }, [active, close, step])

  const g = active !== null ? GALLERY[active] : null

  return (
    <section id="gallery" className="section gallery">
      <SectionHeading eyebrow="Gallery" title="Scenes from the Grand"
        blurb="Ten frames from a day at the hotel — tap any of them to step inside." center />
      <div className="gallery-masonry container">
        {GALLERY.map((img, i) => (
          <button key={img.seed} className="g-item" onClick={() => setActive(i)}
            aria-label={`Open photo: ${img.caption}`}>
            <img src={`https://picsum.photos/seed/${img.seed}/${img.w}/${img.h}`} alt={img.caption} loading="lazy" />
            <span className="g-cap mono">{img.caption}</span>
          </button>
        ))}
      </div>

      {g && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <span className="lb-count mono">{String(active + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')}</span>
          <button className="icon-btn lb-close" onClick={close} aria-label="Close"><IconClose /></button>
          <button className="icon-btn lb-nav prev" onClick={e => { e.stopPropagation(); step(-1) }} aria-label="Previous photo"><IconChevronLeft /></button>
          <figure onClick={e => e.stopPropagation()}>
            <img src={`https://picsum.photos/seed/${g.seed}/${g.w * 2}/${g.h * 2}`} alt={g.caption} />
            <figcaption className="mono">{g.caption}</figcaption>
          </figure>
          <button className="icon-btn lb-nav next" onClick={e => { e.stopPropagation(); step(1) }} aria-label="Next photo"><IconChevronRight /></button>
        </div>
      )}
    </section>
  )
}