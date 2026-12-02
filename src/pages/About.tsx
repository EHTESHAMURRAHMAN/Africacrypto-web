import { Link } from 'react-router-dom'
import { HiArrowRight, HiGlobe, HiLightningBolt, HiLockOpen, HiShieldCheck, HiAcademicCap, HiUserGroup } from 'react-icons/hi'
import SmartLink from '../components/ui/SmartLink'
import { EXCHANGE_URL } from '../data/site'
import './pages.css'

const values = [
  { icon: <HiLockOpen />, title: 'Remove financial barriers', text: 'Anyone with a phone should be able to save, send and grow their money, without needing a bank.' },
  { icon: <HiGlobe />, title: 'Open global markets', text: 'Give African individuals and businesses direct access to the global crypto economy.' },
  { icon: <HiLightningBolt />, title: 'Fast local transactions', text: 'Make paying and transferring crypto at home quick, simple and low-cost.' },
  { icon: <HiShieldCheck />, title: 'Security first', text: 'Protect every user and every asset, so people can trust crypto with their savings.' },
  { icon: <HiAcademicCap />, title: 'Education for all', text: 'Share the knowledge and resources people need to use crypto with confidence.' },
  { icon: <HiUserGroup />, title: 'Community driven', text: 'Grow together with our users, partners and investors across the continent.' }
]

const timeline = [
  { year: '2022', title: 'Africa Crypto is founded', text: 'Started with one goal: to widen access to digital finance across Africa.' },
  { year: 'Today', title: 'Live in Kenya', text: 'Africa Crypto Exchange and the mobile app serve users in Kenya.' },
  { year: 'Next', title: 'Nigeria & South Africa', text: 'Expanding country by country, with local payment methods in each market.' }
]

export default function About() {
  return (
    <>
      <section className="page-header about-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / About Us
          </div>
          <span className="eyebrow">About Africa Crypto</span>
          <h1>
            Empowering millions with <span className="text-gradient">economic freedom</span>
          </h1>
          <p>We build simple, secure crypto tools that make everyday transactions easier for people and businesses across Africa.</p>
          <div className="about-hero-ctas">
            <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-lg">
              Start trading <HiArrowRight />
            </SmartLink>
            <Link to="/partner" className="btn btn-ghost btn-lg">
              Become a partner
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="section-title">The story behind Africa Crypto</h2>
          </div>
          <div className="about-story-body">
            <p>
              Africa Crypto launched in 2022 to widen access to digital finance across the continent. We believe every African deserves financial freedom, and that crypto should be accessible, simple and practical for daily use, at home and across borders.
            </p>
            <p>
              Many African economies face currency swings and high inflation. People need a dependable, straightforward way to protect what they earn. So we built a digital currency exchange for individuals and businesses who want to protect and grow their money.
            </p>
            <p>
              Our platform brings trading, payments and local currency deposits and withdrawals together in one place, so anyone can take part in the global crypto economy.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">What we stand for</span>
            <h2 className="section-title">Our values</h2>
          </div>
          <div className="grid-3">
            {values.map((v) => (
              <div className="card value-card" key={v.title}>
                <span className="icon-badge">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-message">
          <div className="message-card">
            <span className="eyebrow">A message from the founders</span>
            <blockquote>
              We see digital currency and the technology behind it as a way to unite people across Africa and beyond, and to bring prosperity to households. Our mission is to help people build a stable income through crypto, by making trading simple and by sharing the education and resources they need. This is only the beginning, and we invite users, investors and supporters to build it with us.
            </blockquote>
            <div className="message-sign">
              <span className="sign-logo">AC</span>
              <div>
                <strong>The founders</strong>
                <span>Africa Crypto Exchange</span>
              </div>
            </div>
          </div>
          <div className="timeline">
            <span className="eyebrow">Our journey</span>
            {timeline.map((t) => (
              <div className="timeline-item" key={t.year}>
                <span className="timeline-year mono">{t.year}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="about-cta">
            <div>
              <h2 className="section-title">Let's build Africa's crypto future together</h2>
              <p className="section-sub">Interested in a partnership, or ready to start investing? We'd love to hear from you.</p>
            </div>
            <div className="about-cta-actions">
              <Link to="/partner" className="btn btn-primary btn-lg">
                Become a partner <HiArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}