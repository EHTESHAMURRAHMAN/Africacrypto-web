import { Link } from 'react-router-dom'
import { FaGooglePlay, FaApple } from 'react-icons/fa6'
import { HiArrowRight } from 'react-icons/hi'
import SmartLink from '../ui/SmartLink'
import { EXCHANGE_URL, socialLinks } from '../../data/site'

export default function CTA() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-box">
          <div className="glow" style={{ width: 400, height: 400, background: '#F5B841', top: -200, right: -100, opacity: 0.25 }} />
          <div className="cta-copy">
            <h2 className="section-title">Ready to start trading?</h2>
            <p className="section-sub">Head to Africa Crypto Exchange to buy, sell and trade crypto, or get the mobile app.</p>
            <div className="cta-actions">
              <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-lg">
                Go to the exchange <HiArrowRight />
              </SmartLink>
            </div>
            <div className="store-buttons">
              <a href={socialLinks.playStore} className="store-btn" target="_blank" rel="noreferrer">
                <FaGooglePlay />
                <span><small>Get it on</small>Google Play</span>
              </a>
              <a href={socialLinks.appStore} className="store-btn">
                <FaApple />
                <span><small>Download on the</small>App Store</span>
              </a>
            </div>
          </div>
          <div className="partner-card">
            <h3>Become a partner</h3>
            <p>Exchanges, fintechs, merchants and projects: let's build Africa's crypto economy together.</p>
            <Link to="/partner" className="btn btn-ghost">
              Partner with us <HiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}