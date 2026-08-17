const pad = n => String(n).padStart(2, '0')
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function todayISO() { return iso(new Date()) }

export function addDaysISO(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return iso(d)
}

export function shiftISO(s, n) {
  const d = new Date(s + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return iso(d)
}

export function nightsBetween(a, b) {
  if (!a || !b) return 0
  return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000)
}

export function fmtDate(s) {
  if (!s) return '—'
  return new Date(s + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function genCode() {
  const s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let c = ''
  for (let i = 0; i < 6; i++) c += s[Math.floor(Math.random() * s.length)]
  return 'SG-' + c
}

export const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)