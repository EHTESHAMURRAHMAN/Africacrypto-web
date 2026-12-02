import { HiCheckCircle } from 'react-icons/hi'

const points = [
  'Protect your savings from inflation',
  'Send money across borders in seconds',
  'Learn as you go with simple, clear guidance',
  'Start small, with no minimum to get going'
]

const countries = [
  { name: 'Kenya', status: 'Live', flag: '🇰🇪' },
  { name: 'Nigeria', status: 'Coming soon', flag: '🇳🇬' },
  { name: 'South Africa', status: 'Coming soon', flag: '🇿🇦' }
]

export default function Mission() {
  return (
    <section className="section section-alt">
      <div className="container mission">
        <div>
          <span className="eyebrow">Our mission</span>
          <h2 className="section-title">Crypto that works for everyday households</h2>
          <p className="section-sub">
            We're making crypto simple for families across the continent, starting in Kenya and expanding to Nigeria, South Africa and beyond. Our goal is to help people keep their assets secure while growing their income.
          </p>
          <ul className="check-list">
            {points.map((p) => (
              <li key={p}>
                <HiCheckCircle /> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rollout card">
          <h3>Rollout across Africa</h3>
          <p>Launching country by country, with local payment rails in each market.</p>
          <div className="rollout-list">
            {countries.map((c) => (
              <div className="rollout-row" key={c.name}>
                <span className="flag">{c.flag}</span>
                <strong>{c.name}</strong>
                <span className={`status ${c.status === 'Live' ? 'live' : ''}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
