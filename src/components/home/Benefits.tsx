import { HiTrendingUp, HiSearchCircle, HiGlobe, HiDeviceMobile, HiUserGroup, HiLockClosed } from 'react-icons/hi'

const benefits = [
  { icon: <HiTrendingUp />, title: 'Beat inflation', text: 'Hold assets that can protect your money when local prices keep rising.' },
  { icon: <HiSearchCircle />, title: 'Invest with confidence', text: 'Market tools and alerts help you spot opportunities and act on time.' },
  { icon: <HiGlobe />, title: 'Low-cost cross-border payments', text: 'Commission-free transfers inside Africa Crypto, at home or abroad.' },
  { icon: <HiDeviceMobile />, title: 'Access 24/7', text: 'Markets never close. Manage your assets anytime, anywhere, from your phone.' },
  { icon: <HiUserGroup />, title: 'A global community', text: 'Connect with traders and crypto professionals from around the world.' },
  { icon: <HiLockClosed />, title: 'Protected from hackers', text: 'Two-factor authentication, device controls and withdrawal whitelists.' }
]

export default function Benefits() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Why crypto, why now</span>
          <h2 className="section-title">Benefits built around real needs</h2>
        </div>
        <div className="benefits-grid">
          {benefits.map((b) => (
            <div className="benefit" key={b.title}>
              <span className="icon-badge green">{b.icon}</span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
