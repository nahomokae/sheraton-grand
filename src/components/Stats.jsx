import { STATS } from '../data.js'
import { useCountUp } from '../hooks.js'

function Counter({ to, suffix, label }) {
  const { ref, val } = useCountUp(to)
  return (
    <div className="stat" ref={ref}>
      <span className="stat-num">{val}{suffix}</span>
      <span className="stat-label mono">{label}</span>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="stats-band" aria-label="Hotel at a glance">
      <div className="container stats-grid">
        {STATS.map(s => <Counter key={s.label} {...s} />)}
      </div>
    </section>
  )
}