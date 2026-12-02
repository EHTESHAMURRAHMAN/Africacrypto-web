import { HiShieldCheck, HiEye, HiDeviceMobile, HiSupport } from 'react-icons/hi'

const items = [
  { icon: <HiShieldCheck />, title: '100% transparent, POR verified', text: 'Customer assets are backed 1:1 and verified through proof of reserves.' },
  { icon: <HiEye />, title: 'Privacy and security first', text: 'Institutional-grade custody and encrypted storage of your personal data.' },
  { icon: <HiDeviceMobile />, title: 'Easy-to-use mobile app', text: 'A clean, simple app that makes managing crypto easy on any device.' },
  { icon: <HiSupport />, title: 'Real support, when you need it', text: 'A responsive support team and an active community to help you along.' }
]

export default function Security() {
  return (
    <section className="section">
      <div className="container security">
        <div className="security-visual">
          <div className="shield">
            <div className="shield-ring r1" />
            <div className="shield-ring r2" />
            <div className="shield-ring r3" />
            <div className="shield-core">
              <HiShieldCheck />
            </div>
          </div>
          <div className="security-stats">
            <div><strong className="mono">1:1</strong><span>Reserve backing</span></div>
            <div><strong className="mono">2FA</strong><span>On every account</span></div>
            <div><strong className="mono">24/7</strong><span>Monitoring</span></div>
          </div>
        </div>
        <div>
          <span className="eyebrow">Why Africa Crypto</span>
          <h2 className="section-title">Security you can see, an app you'll enjoy</h2>
          <div className="security-list">
            {items.map((i) => (
              <div className="security-item" key={i.title}>
                <span className="icon-badge">{i.icon}</span>
                <div>
                  <h3>{i.title}</h3>
                  <p>{i.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
