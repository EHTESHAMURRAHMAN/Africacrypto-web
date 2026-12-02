import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HiSearch, HiUserCircle, HiCash, HiChartBar, HiPaperAirplane, HiShieldCheck, HiReceiptTax, HiChevronDown, HiMail, HiArrowRight } from 'react-icons/hi'
import { FaTelegram } from 'react-icons/fa6'
import SmartLink from '../components/ui/SmartLink'
import { EXCHANGE_URL, socialLinks } from '../data/site'
import './pages.css'

type Faq = { category: string; q: string; a: string }

const categories = [
  { id: 'account', icon: <HiUserCircle />, title: 'Account & verification', text: 'Sign up, KYC and account settings' },
  { id: 'deposits', icon: <HiCash />, title: 'Deposits & withdrawals', text: 'Fund your account and cash out' },
  { id: 'trading', icon: <HiChartBar />, title: 'Trading', text: 'Spot, futures and convert' },
  { id: 'pay', icon: <HiPaperAirplane />, title: 'Africa Pay', text: 'Send and receive crypto' },
  { id: 'security', icon: <HiShieldCheck />, title: 'Security', text: 'Keep your account and funds safe' },
  { id: 'fees', icon: <HiReceiptTax />, title: 'Fees', text: 'Trading and transfer costs' }
]

const faqs: Faq[] = [
  { category: 'account', q: 'How do I create an account?', a: 'Go to exchange.africacrypto.com or download the mobile app, tap Sign Up and follow the steps. It only takes a minute.' },
  { category: 'account', q: 'Why do I need to verify my identity?', a: 'Identity verification (KYC) keeps the platform safe and helps us meet anti-money-laundering rules. Verified accounts can deposit, withdraw and trade without restrictions.' },
  { category: 'account', q: 'Which countries can use Africa Crypto?', a: 'We are live in Kenya, with Nigeria and South Africa coming next. More countries will follow.' },
  { category: 'deposits', q: 'How do I deposit money?', a: 'Log in to the exchange, open Deposit and choose a payment method. You can deposit in your local currency or send crypto from another wallet.' },
  { category: 'deposits', q: 'How do I withdraw to my local currency?', a: 'Open Withdraw in the exchange or app, choose your local currency and payment method, enter the amount and confirm.' },
  { category: 'deposits', q: 'My deposit has not arrived. What should I do?', a: 'Crypto deposits need network confirmations, which can take a few minutes. If it is still missing, contact support with your transaction ID.' },
  { category: 'trading', q: 'What is the difference between spot and futures?', a: 'Spot trading buys and sells the actual coin at the current price. Futures let you trade price movements with leverage, which carries a higher risk.' },
  { category: 'trading', q: 'How does Convert work?', a: 'Convert swaps one coin for another in one step at the quoted rate, without using the order book.' },
  { category: 'pay', q: 'What is Africa Pay?', a: 'Africa Pay lets you send crypto to friends, family and businesses on Africa Crypto instantly, at 0% commission.' },
  { category: 'security', q: 'How can I keep my account secure?', a: 'Use a strong, unique password, turn on two-factor authentication, and always check that you are on the official africacrypto.com website before logging in.' },
  { category: 'security', q: 'Will Africa Crypto ever ask for my password?', a: 'No. Our team will never ask for your password, 2FA codes or private keys. Report anyone who does.' },
  { category: 'fees', q: 'What fees do you charge?', a: 'Africa Pay transfers are free. Trading and withdrawal fees are listed on our Fees page.' }
]

export default function Support() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState<number | null>(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqs.filter((f) => (!active || f.category === active) && (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)))
  }, [query, active])

  return (
    <>
      <section className="page-header support-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / Support Center
          </div>
          <h1>How can we help?</h1>
          <p>Search our help topics or browse by category.</p>
          <div className="support-search">
            <HiSearch />
            <input
              className="input"
              placeholder="Search for answers, e.g. deposit, KYC, fees"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setOpen(0)
              }}
            />
          </div>
        </div>
      </section>

      <section className="section support-body">
        <div className="container">
          <div className="support-cats">
            {categories.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`support-cat ${active === c.id ? 'active' : ''}`}
                onClick={() => {
                  setActive(active === c.id ? null : c.id)
                  setOpen(0)
                }}
              >
                <span className="icon-badge">{c.icon}</span>
                <span className="support-cat-text">
                  <strong>{c.title}</strong>
                  <span>{c.text}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="faq-head">
            <h2>{active ? categories.find((c) => c.id === active)?.title : 'Frequently asked questions'}</h2>
            {active && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setActive(null)}>
                Show all
              </button>
            )}
          </div>

          <div className="faq-list">
            {filtered.length === 0 && <div className="faq-empty">No answers found. Try another search or contact our team below.</div>}
            {filtered.map((f, i) => (
              <div className={`faq-item ${open === i ? 'open' : ''}`} key={f.q}>
                <button type="button" className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{f.q}</span>
                  <HiChevronDown />
                </button>
                {open === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Still need help?</span>
            <h2 className="section-title">Talk to our team</h2>
          </div>
          <div className="grid-3">
            <Link to="/contact" className="card contact-card">
              <span className="icon-badge"><HiMail /></span>
              <h3>Send us a message</h3>
              <p>Fill in the contact form and our support team will reply by email.</p>
              <span className="contact-link">Contact form <HiArrowRight /></span>
            </Link>
            <a href={socialLinks.telegram} className="card contact-card" target="_blank" rel="noreferrer">
              <span className="icon-badge"><FaTelegram /></span>
              <h3>Telegram community</h3>
              <p>Ask questions and get tips from the team and other traders.</p>
              <span className="contact-link">Join on Telegram <HiArrowRight /></span>
            </a>
            <SmartLink to={EXCHANGE_URL} className="card contact-card">
              <span className="icon-badge"><HiChartBar /></span>
              <h3>Help inside the exchange</h3>
              <p>Log in to the exchange to check your orders, deposits and account status.</p>
              <span className="contact-link">Open exchange <HiArrowRight /></span>
            </SmartLink>
          </div>
          <p className="support-warning">
            <HiShieldCheck /> Africa Crypto staff will never ask for your password, 2FA codes or private keys.
          </p>
        </div>
      </section>
    </>
  )
}