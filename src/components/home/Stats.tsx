const stats = [
  { value: '$100.6B', label: 'Crypto volume in Sub-Saharan Africa, Jul 2021 – Jun 2022' },
  { value: '95%', label: 'Of African crypto volume is retail-sized transfers under $1,000' },
  { value: '88.5%', label: 'Of transactions by African citizens are cross-border payments' },
  { value: '2,670%', label: 'Peak growth in transactions for some African countries in 2021/22' }
]

const ranks = [
  { country: 'Nigeria', rank: 11, flag: '🇳🇬' },
  { country: 'Kenya', rank: 19, flag: '🇰🇪' },
  { country: 'South Africa', rank: 30, flag: '🇿🇦' }
]

export default function Stats() {
  return (
    <section className="section section-alt stats-section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">The opportunity</span>
          <h2 className="section-title">Africa is already going crypto</h2>
          <p className="section-sub">Africa is one of the fastest-growing crypto regions in the world, and most of that activity is everyday people.</p>
        </div>
        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat" key={s.value}>
              <strong className="text-gradient">{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="ranks card">
          <span className="ranks-title">Global Crypto Adoption Index rank</span>
          <div className="ranks-list">
            {ranks.map((r) => (
              <div className="rank" key={r.country}>
                <span className="flag">{r.flag}</span>
                <span>{r.country}</span>
                <strong className="mono">#{r.rank}</strong>
              </div>
            ))}
          </div>
        </div>
        <p className="stats-source">Source: Chainalysis Geography of Cryptocurrency Report, 2022.</p>
      </div>
    </section>
  )
}
