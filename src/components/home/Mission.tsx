import { useState } from 'react'
import { HiCheckCircle, HiChevronDown } from 'react-icons/hi'
import Flag from '../ui/Flag'
import { liveCountries, targetedCountries } from '../../data/site'

const points = [
  'Protect your savings from inflation',
  'Send money across borders in seconds',
  'Learn as you go with simple, clear guidance',
  'Start small, with no minimum to get going'
]

const PREVIEW = 12

export default function Mission() {
  const [showAll, setShowAll] = useState(false)
  const total = liveCountries.length + targetedCountries.length
  const shown = showAll ? targetedCountries : targetedCountries.slice(0, PREVIEW)

  return (
    <section className="section section-alt">
      <div className="container mission">
        <div>
          <span className="eyebrow">Our mission</span>
          <h2 className="section-title">Crypto that works for everyday households</h2>
          <p className="section-sub">
            We're making crypto simple for families across the continent. We launched in Kenya and are expanding to {total} African countries. Our goal is to help people keep their assets secure while growing their income.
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
          <div className="rollout-head">
            <h3>Rollout across Africa</h3>
            <span className="rollout-count">
              <strong>{total}</strong> countries
            </span>
          </div>
          <p>Launching country by country across the continent.</p>

          <span className="rollout-label">Live now</span>
          {liveCountries.map((c) => (
            <div className="rollout-live" key={c.code}>
              <Flag code={c.code} name={c.name} size={36} />
              <strong>{c.name}</strong>
              <span className="status live">
                <span className="dot" /> Live
              </span>
            </div>
          ))}

          <span className="rollout-label">
            Coming next <em>{targetedCountries.length}</em>
          </span>
          <div className="rollout-chips">
            {shown.map((c) => (
              <span className="rollout-chip" key={c.code}>
                <Flag code={c.code} name={c.name} size={20} />
                {c.name}
              </span>
            ))}
          </div>
          {targetedCountries.length > PREVIEW && (
            <button type="button" className={`rollout-more ${showAll ? 'open' : ''}`} onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Show less' : `Show all ${targetedCountries.length} countries`} <HiChevronDown />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}