import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HiSearch, HiUserCircle, HiSwitchVertical, HiChartBar, HiShieldCheck, HiLockClosed, HiReceiptTax, HiChevronDown, HiMail, HiArrowRight, HiDocumentText } from 'react-icons/hi'
import { FaTelegram } from 'react-icons/fa6'
import SmartLink from '../components/ui/SmartLink'
import { socialLinks } from '../data/site'
import './pages.css'

const SUPPORT_EMAIL = 'support@africacrypto.com'
const DPO_EMAIL = 'akirolaw@gmail.com'

type Faq = { category: string; q: string; a: string; link?: { to: string; label: string } }

const categories = [
  { id: 'account', icon: <HiUserCircle />, title: 'Account & verification', text: 'Eligibility, KYC and account deletion' },
  { id: 'funds', icon: <HiSwitchVertical />, title: 'Deposits & withdrawals', text: 'Moving assets in and out' },
  { id: 'trading', icon: <HiChartBar />, title: 'Trading', text: 'Orders, corrections and risk' },
  { id: 'security', icon: <HiShieldCheck />, title: 'Security', text: 'Protect your account' },
  { id: 'privacy', icon: <HiLockClosed />, title: 'Privacy & data', text: 'Your data and your rights' },
  { id: 'fees', icon: <HiReceiptTax />, title: 'Fees & limits', text: 'Trading fees and withdrawal limits' }
]

const faqs: Faq[] = [
  {
    category: 'account',
    q: 'Who can open an Africa Crypto account?',
    a: 'Individuals must be at least 18 years old and have full legal capacity under the laws where they live. Companies and organisations can register as institutional users through a representative who is at least 18.',
    link: { to: '/legal/terms', label: 'Terms of Use, Chapter 3' }
  },
  {
    category: 'account',
    q: 'Are there countries where I cannot use Africa Crypto?',
    a: 'Yes. Residents of, or entities registered in, Restricted Locations cannot use the platform. These include the United States, Singapore, mainland China, Hong Kong and sanctioned countries. The list may be updated from time to time.',
    link: { to: '/legal/terms', label: 'Terms of Use, Article 17' }
  },
  {
    category: 'account',
    q: 'What information do I need to register?',
    a: 'Your name, email address, mobile phone number, nationality and ID card number. We may ask for additional information before or after registration where the law requires it.',
    link: { to: '/legal/terms', label: 'Terms of Use, Articles 15–16' }
  },
  {
    category: 'account',
    q: 'Which documents are needed for identity verification (KYC)?',
    a: 'Individuals provide their name, home address, date of birth, nationality, phone number and email, a photo taken within the last six months, and a copy of a valid ID card or passport. You will also complete a photo verification holding your ID. Documents must be in English or Chinese, or come with a notarised translation.',
    link: { to: '/legal/aml-cft', label: 'AML & CFT Policy, Articles 9–13' }
  },
  {
    category: 'account',
    q: 'How do I delete my account?',
    a: 'In the app, go to Profile → Settings, tap "Delete Account" and follow the steps. You can also email support@africacrypto.com with the subject "Account Deletion Request" from your registered email address. Requests are processed within 30 days. Before deleting, withdraw all funds and close any open trades or disputes. Deletion is permanent and your username and email cannot be reused.',
    link: { to: '/legal/account-deletion', label: 'Account Deletion Policy' }
  },
  {
    category: 'funds',
    q: 'How do deposits and withdrawals work?',
    a: 'You deposit and withdraw digital assets by transferring them to and from the designated addresses in your account. Buying crypto with fiat currency is provided by authorised payment service providers, depending on your country and the currency you choose.',
    link: { to: '/legal/terms', label: 'Terms of Use, Articles 26 & 32' }
  },
  {
    category: 'funds',
    q: 'Is there a daily withdrawal limit?',
    a: 'Yes. Your 24-hour withdrawal limit depends on your trading fee level, and it increases as your level goes up. Withdrawal fees and minimum amounts are set per coin and network.',
    link: { to: '/fees', label: 'See fees and limits' }
  },
  {
    category: 'funds',
    q: 'What happens if I send crypto to the wrong address?',
    a: 'Digital tokens sent to the wrong address, an incorrectly formatted address or an address on a different network may be lost permanently. Always double-check the address and the network before you confirm a withdrawal.',
    link: { to: '/legal/risk-disclosure', label: 'Risk Disclosure, section 4' }
  },
  {
    category: 'trading',
    q: 'Can a trade be corrected or reversed?',
    a: 'If an order, trade or transfer is based on a manifest error or a system failure, Africa Crypto may correct, reverse or cancel it. If you receive more assets than you should because of such an error, you must return the excess.',
    link: { to: '/legal/risk-disclosure', label: 'Risk Disclosure, section 2' }
  },
  {
    category: 'trading',
    q: 'Does Africa Crypto give investment advice?',
    a: 'No. Information, analysis and prices on the platform are general comments and are not investment, legal or tax advice. Make your own decisions and consult a qualified professional if you need advice.',
    link: { to: '/legal/terms', label: 'Terms of Use, Article 27' }
  },
  {
    category: 'trading',
    q: 'What are the risks of trading crypto?',
    a: 'Prices can change sharply in a short time and you may lose all the funds in your account. Some tokens can become hard to buy or sell, and support for a token can be suspended. Only trade with money you can afford to lose.',
    link: { to: '/legal/risk-disclosure', label: 'Read the Risk Disclosure' }
  },
  {
    category: 'security',
    q: 'How can I keep my account secure?',
    a: 'Create strong passwords and avoid names, nicknames or birthdays. Keep your login password, fund password, verification codes and Google verification private. Never share, lend or transfer your account to anyone else.',
    link: { to: '/legal/terms', label: 'Terms of Use, Article 33' }
  },
  {
    category: 'security',
    q: 'What should I do if someone else accessed my account?',
    a: 'Contact support@africacrypto.com immediately and ask us to suspend services on your account. Report it as soon as you notice, because losses that happen before we can act may not be recoverable.',
    link: { to: '/legal/terms', label: 'Terms of Use, Article 34' }
  },
  {
    category: 'security',
    q: 'How do I know a message is really from Africa Crypto?',
    a: 'Official announcements are posted only on the platform or sent to your registered email. If you receive a suspicious message claiming to be from Africa Crypto, report it to support@africacrypto.com.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Contact and Communication' }
  },
  {
    category: 'security',
    q: 'I found a security vulnerability. Where do I report it?',
    a: 'Please report it immediately to support@africacrypto.com.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Security of Personal Data' }
  },
  {
    category: 'privacy',
    q: 'Does Africa Crypto sell my personal data?',
    a: 'No. We do not sell your personal data. We share it only where necessary, for example with identity verification partners, regulators when the law requires it, and infrastructure providers, all under confidentiality obligations.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Disclosure to Third Parties' }
  },
  {
    category: 'privacy',
    q: 'How long do you keep my data?',
    a: 'KYC documents are kept for 7 years after account closure and transaction records for 7 years, as required by AML and financial regulations. Support logs are kept for 3 years and device and usage data for 12 months. Other data is deleted when no longer needed.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Data Retention' }
  },
  {
    category: 'privacy',
    q: 'How can I access, correct or delete my personal data?',
    a: 'Contact our Data Protection Officer, Silas Akiro, at akirolaw@gmail.com or email support@africacrypto.com. We respond within 30 days. Some data must be kept for legal reasons, such as KYC and transaction records.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Your Data Subject Rights' }
  },
  {
    category: 'privacy',
    q: 'Is my fingerprint or face data stored?',
    a: 'No. Biometric login is processed entirely on your device by its operating system. Africa Crypto never stores, accesses or transmits your biometric data.',
    link: { to: '/legal/privacy', label: 'Privacy Policy, Biometric Data' }
  },
  {
    category: 'fees',
    q: 'How are trading fees calculated?',
    a: 'Fees depend on your trading fee level, which is based on your trading volume over the last 30 days. Each level has its own maker and taker rate, and higher levels pay less.',
    link: { to: '/fees', label: 'View the fee schedule' }
  },
  {
    category: 'fees',
    q: 'Can the fees I am charged differ from the schedule?',
    a: 'Actual fees may vary for certain coins. Your transaction results always show the actual fee charged.',
    link: { to: '/fees', label: 'View the fee schedule' }
  }
]

const documents = [
  { to: '/legal/terms', label: 'Terms of Use' },
  { to: '/legal/privacy', label: 'Privacy Policy' },
  { to: '/legal/account-deletion', label: 'Account Deletion' },
  { to: '/legal/aml-cft', label: 'AML & CFT Policy' },
  { to: '/legal/risk-disclosure', label: 'Risk Disclosure' },
  { to: '/fees', label: 'Fees' }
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
          <h1>How can we help?</h1>
          <p>Answers from our official policies, plus direct ways to reach our team.</p>
          <div className="support-search">
            <HiSearch />
            <input
              className="input"
              placeholder="Search e.g. KYC, withdrawal limit, delete account"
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
                {open === i && (
                  <div className="faq-a">
                    <p>{f.a}</p>
                    {f.link && (
                      <Link to={f.link.to} className="faq-source">
                        <HiDocumentText /> {f.link.label}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Still need help?</span>
            <h2 className="section-title">Contact our team</h2>
          </div>
          <div className="grid-3">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="card contact-card">
              <span className="icon-badge"><HiMail /></span>
              <h3>Email support</h3>
              <p>For account, trading, deposit and withdrawal questions. Include your registered email so we can find your account.</p>
              <span className="contact-link">{SUPPORT_EMAIL} <HiArrowRight /></span>
            </a>
            <SmartLink to={socialLinks.telegram} className="card contact-card">
              <span className="icon-badge"><FaTelegram /></span>
              <h3>Telegram community</h3>
              <p>Join the official Africa Crypto Exchange channel for news, updates and community help.</p>
              <span className="contact-link">t.me/africacryptoexchange <HiArrowRight /></span>
            </SmartLink>
            <a href={`mailto:${DPO_EMAIL}`} className="card contact-card">
              <span className="icon-badge"><HiLockClosed /></span>
              <h3>Data protection officer</h3>
              <p>For privacy requests and data rights. Silas Akiro, based in Kenya, responds within 30 days.</p>
              <span className="contact-link">{DPO_EMAIL} <HiArrowRight /></span>
            </a>
          </div>

          <div className="support-docs">
            <span>Official documents</span>
            <div>
              {documents.map((d) => (
                <Link to={d.to} key={d.to}>
                  <HiDocumentText /> {d.label}
                </Link>
              ))}
            </div>
          </div>

          <p className="support-warning">
            <HiShieldCheck /> Official announcements are only posted on the platform or sent to your registered email. Report anything suspicious to {SUPPORT_EMAIL}.
          </p>
        </div>
      </section>
    </>
  )
}