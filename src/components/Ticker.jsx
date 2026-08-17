const ITEMS = [
  'Shine Spa & Hammam', 'Cloud Nine · Level 42', '25 m Infinity Pool',
  'Sheraton Club Lounge', 'In-Room Dining 24/7', 'Valet & EV Charging',
  'Marriott Bonvoy® Accepted', 'Kids Club Weekends',
]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span className="ticker-item" key={i}>{t}<i>✦</i></span>
        ))}
      </div>
    </div>
  )
}