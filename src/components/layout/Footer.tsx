import { Link } from 'react-router-dom'
import SmartLink from '../ui/SmartLink'
import { FaFacebookF, FaXTwitter, FaTelegram, FaGooglePlay, FaApple } from 'react-icons/fa6'
import Logo from '../ui/Logo'
import { companyAddress, footerColumns, socialLinks } from '../../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>Buy, trade and pay with crypto. Built for Africa, starting in Kenya.</p>
            <div className="socials">
              <a href={socialLinks.facebook} aria-label="Facebook"><FaFacebookF /></a>
              <a href={socialLinks.x} aria-label="X"><FaXTwitter /></a>
              <a href={socialLinks.telegram} aria-label="Telegram"><FaTelegram /></a>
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
          {footerColumns.map((col) => (
            <div className="footer-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <SmartLink to={link.to} key={link.label}>{link.label}</SmartLink>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-risk">
          Crypto assets are volatile and their value can go down as well as up. Only trade with funds you can afford to lose. Read our{' '}
          <Link to="/legal/risk-disclosure">Risk Disclosure</Link> before trading.
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Africa Crypto. All rights reserved.</span>
          <span>{companyAddress}</span>
        </div>
      </div>
    </footer>
  )
}