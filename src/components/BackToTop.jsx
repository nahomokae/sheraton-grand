import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks.js'
import { IconArrowUp } from '../icons.jsx'

export default function BackToTop() {
  const [show, setShow] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button className={`back-top ${show ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
      aria-label="Back to top">
      <IconArrowUp size={17} />
    </button>
  )
}