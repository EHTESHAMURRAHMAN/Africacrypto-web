import { useEffect, useRef, useState, type ReactNode, type FormEvent, type KeyboardEvent, type ChangeEvent } from 'react'
import { Link } from 'react-router-dom'
import { HiChatAlt2, HiX, HiPaperAirplane, HiRefresh } from 'react-icons/hi'
import './chat.css'

type Msg = { role: 'user' | 'assistant'; content: string }
type Entry = { keys: string[]; answer: string; follow?: string[] }

const EXCHANGE = 'https://exchange.africacrypto.com'
const PLAY = 'https://play.google.com/store/apps/details?id=com.app.afcrypto'
const TELEGRAM = 'https://t.me/africacryptoexchange'
const STORE = 'ac-chat'

const LIVE = ['kenya']
const TARGETED = ['algeria', 'angola', 'benin', 'botswana', 'burkina faso', 'cameroon', 'cape verde', 'chad', 'comoros', 'djibouti', 'egypt', 'eritrea', 'gabon', 'gambia', 'ghana', 'guinea-bissau', 'guinea', 'liberia', 'mali', 'mauritius', 'morocco', 'mozambique', 'namibia', 'niger', 'nigeria', 'rwanda', 'senegal', 'seychelles', 'sierra leone', 'tanzania', 'togo', 'tunisia', 'uganda', 'zambia', 'zimbabwe']
const RESTRICTED = ['united states', 'usa', 'america', 'singapore', 'china', 'hong kong']

const WELCOME: Msg = { role: 'assistant', content: "Hi! I'm the **Africa Crypto assistant**. Ask me about our products, accounts, security, fees or where we operate." }
const STARTERS = ['How do I get started?', 'What products do you offer?', 'Which countries are supported?', 'How do I keep my account secure?']

const KB: Entry[] = [
  { keys: ['hi', 'hello', 'hey', 'hii', 'jambo', 'habari', 'mambo', 'sasa', 'good morning', 'good afternoon', 'good evening'], answer: 'Hello! 👋 How can I help you today? You can ask me about trading, your account, security, fees or our app.', follow: STARTERS },
  { keys: ['thank', 'thanks', 'thank you', 'asante', 'great', 'awesome', 'nice', 'perfect', 'ok thanks'], answer: "You're welcome! Is there anything else I can help you with?", follow: ['How do I get started?', 'Contact support'] },
  { keys: ['bye', 'goodbye', 'see you', 'kwaheri'], answer: 'Thanks for visiting Africa Crypto! Come back any time. [Start trading](' + EXCHANGE + ')' },

  { keys: ['who are you', 'what is africa crypto', 'about africa crypto', 'about you', 'company', 'founded', 'mission', 'who owns', 'tell me about'], answer: 'Africa Crypto is a cryptocurrency exchange founded in **2022** to widen access to digital finance across Africa. Our mission is to make crypto simple for every African home. We are live in **Kenya** and expanding across the continent. [Read our story](/about)', follow: ['What products do you offer?', 'Which countries are supported?'] },
  { keys: ['product', 'products', 'services', 'offer', 'features', 'what can i do', 'what do you do'], answer: 'Everything is in one secure app:\n- **Spot**: buy and sell crypto at live market prices\n- **Futures**: trade long or short with leverage\n- **Convert**: swap one coin for another in one step\n\n[Start trading](' + EXCHANGE + ')', follow: ['What is spot trading?', 'What are futures?', 'How does Convert work?'] },
  { keys: ['spot', 'spot trading', 'buy crypto', 'sell crypto', 'buy bitcoin', 'buy usdt', 'how to buy', 'how to sell', 'buy', 'sell'], answer: 'With **Spot** trading you buy and sell crypto at live market prices, and the coins go straight to your account. Check current prices on [Markets](/markets), then [start trading](' + EXCHANGE + ').', follow: ['What order types are there?', 'How are fees calculated?'] },
  { keys: ['futures', 'futures trading', 'leverage', 'go long', 'go short', 'perpetual', 'margin', 'liquidation', 'derivatives'], answer: '**Futures** let you trade perpetual contracts with leverage, going long when you expect prices to rise or short when you expect them to fall. Leverage increases both gains **and losses**, and positions can be liquidated. Please read the [Risk Disclosure](/legal/risk-disclosure) before trading.', follow: ['What are the risks?', 'How are fees calculated?'] },
  { keys: ['convert', 'swap', 'exchange coin', 'change coin', 'convert coin'], answer: '**Convert** lets you swap one coin for another in a single step, with no order book needed. Use it in the app or at [exchange.africacrypto.com](' + EXCHANGE + ').', follow: ['What coins can I trade?', 'How are fees calculated?'] },
  { keys: ['order type', 'order types', 'limit order', 'market order', 'maker', 'taker'], answer: 'A **market order** fills straight away at the best available price. A **limit order** waits until the price reaches the level you set. Orders that add liquidity to the order book are **maker** orders; orders that fill instantly are **taker** orders, and each has its own fee rate. [Fees](/fees)', follow: ['How are fees calculated?'] },
  { keys: ['coins', 'which coins', 'what coins', 'tokens', 'pairs', 'supported coins', 'cryptocurrencies', 'altcoins'], answer: 'You can trade major cryptocurrencies such as **Bitcoin (BTC)**, **Ethereum (ETH)** and **USDT**, along with many other coins. See the full list with live prices on [Markets](/markets).', follow: ['What is USDT?', 'How do I get started?'] },
  { keys: ['usdt', 'stablecoin', 'stable coin', 'tether', 'usdc'], answer: '**USDT** is a stablecoin designed to keep a value close to 1 US dollar. Many people use it to hold value and as the base currency for trading other coins. [See prices](/markets)', follow: ['What coins can I trade?'] },
  { keys: ['what is crypto', 'what is cryptocurrency', 'what is bitcoin', 'blockchain', 'new to crypto', 'beginner', 'explain crypto'], answer: '**Cryptocurrency** is digital money that runs on a blockchain, a shared public record of transactions that no single bank controls. **Bitcoin** was the first; there are now thousands of coins. Start small, learn as you go, and only invest what you can afford to lose.', follow: ['How do I get started?', 'What are the risks?'] },

  { keys: ['start', 'get started', 'getting started', 'register', 'registration', 'sign up', 'signup', 'open account', 'create account', 'new account', 'join', 'how to use'], answer: 'Getting started is simple:\n1. Download the [Android app](' + PLAY + ') or open the [web exchange](' + EXCHANGE + ')\n2. Create your account with your email and phone number\n3. Complete identity verification (KYC)\n4. Deposit crypto and start trading', follow: ['What do I need for KYC?', 'Who can open an account?', 'How do I deposit?'] },
  { keys: ['app', 'mobile app', 'android', 'download', 'play store', 'google play', 'apk', 'ios', 'iphone', 'apple', 'app store'], answer: 'Our app is available on [Google Play](' + PLAY + ') in Kenya. The **iOS app is coming soon**. You can also trade from any browser at [exchange.africacrypto.com](' + EXCHANGE + ').', follow: ['How do I get started?'] },
  { keys: ['who can', 'eligible', 'eligibility', 'age', '18', 'minimum age', 'under 18', 'institutional', 'business account', 'company account'], answer: 'Individuals must be at least **18 years old** with full legal capacity. Companies can register as institutional users through a representative aged 18 or over. [Terms of Use](/legal/terms)', follow: ['What do I need for KYC?'] },
  { keys: ['kyc', 'verify', 'verification', 'identity', 'documents', 'id card', 'national id', 'passport', 'selfie', 'photo verification'], answer: 'For verification you provide:\n- Name, home address, date of birth and nationality\n- Phone number and email\n- A recent photo, taken within the last 6 months\n- A valid **national ID card or passport**\n\nYou also complete a photo verification holding your ID. [AML & CFT Policy](/legal/aml-cft)', follow: ['How long does verification take?', 'What information is needed to register?'] },
  { keys: ['how long verification', 'verification time', 'kyc pending', 'kyc time', 'approved', 'kyc rejected', 'verification failed'], answer: 'Verification time can vary. If your KYC is pending for a long time or was rejected, email **support@africacrypto.com** with your registered email address and our team will check it for you.', follow: ['What do I need for KYC?'] },
  { keys: ['register information', 'information needed', 'details needed', 'what information', 'what details'], answer: 'To register you need your name, email address, mobile number, nationality and ID number. Extra information may be requested where the law requires it. [Terms of Use](/legal/terms)', follow: ['What do I need for KYC?'] },
  { keys: ['forgot password', 'reset password', 'change password', 'lost password', 'cant login', 'cannot login', 'login problem', 'sign in problem'], answer: 'Use the **Forgot password** option on the login screen to reset it. If you still cannot get in, email **support@africacrypto.com** from your registered email address. We will never ask for your password.', follow: ['How do I keep my account secure?'] },
  { keys: ['account locked', 'account blocked', 'account suspended', 'account frozen', 'restricted account'], answer: 'If your account is locked or suspended, email **support@africacrypto.com** from your registered email address and our team will help you.', follow: ['Contact support'] },
  { keys: ['delete account', 'close account', 'remove account', 'deactivate', 'delete my account'], answer: 'In the app go to **Profile → Settings → Delete Account**, or email support@africacrypto.com with the subject "Account Deletion Request" from your registered email. Requests are processed within **30 days**. Withdraw all funds and close open trades first. Deletion is permanent. [Account Deletion Policy](/legal/account-deletion)' },

  { keys: ['deposit', 'how to deposit', 'add funds', 'fund account', 'top up', 'receive crypto', 'deposit address'], answer: 'To deposit:\n1. Open **Wallets → Deposit** in the app\n2. Choose the coin and the **network**\n3. Copy your deposit address and send crypto to it\n\nAlways send on the same network you selected, or your funds may be lost.', follow: ['How do I withdraw?', 'I sent crypto to the wrong address'] },
  { keys: ['withdraw', 'withdrawal', 'how to withdraw', 'send crypto', 'transfer', 'move funds', 'send to wallet', 'cash out'], answer: 'To withdraw:\n1. Open **Wallets → Withdraw** in the app\n2. Choose the coin and the **network**\n3. Paste the receiving address and enter the amount\n4. Confirm with your security verification\n\nDouble-check the address and network: crypto sent to the wrong place may not be recoverable.', follow: ['Is there a withdrawal limit?', 'What are withdrawal fees?'] },
  { keys: ['limit', 'daily limit', 'withdrawal limit', 'maximum withdrawal', 'minimum withdrawal'], answer: 'Your **24-hour withdrawal limit** depends on your trading fee level and increases as your level goes up. Withdrawal fees and minimum amounts are set per coin and network. [Fees & limits](/fees)' },
  { keys: ['withdrawal fee', 'withdrawal fees', 'network fee', 'gas fee', 'gas'], answer: 'Each coin and network has its own withdrawal fee and minimum amount, shown in the app before you confirm. See the full list on the [Fees page](/fees).' },
  { keys: ['wrong address', 'wrong network', 'sent wrong', 'lost funds', 'mistake', 'not received', 'deposit not received', 'missing deposit'], answer: 'If a deposit has not arrived, check that it was sent on the right network and has enough blockchain confirmations. Crypto sent to a wrong address or network **may be lost permanently**. Email **support@africacrypto.com** with the transaction ID (TXID) and our team will investigate.', follow: ['Contact support'] },

  { keys: ['fee', 'fees', 'commission', 'charges', 'cost', 'trading fee', 'how much'], answer: 'Trading fees depend on your **fee level**, which is based on your trading volume over the last 30 days. Each level has its own maker and taker rate, and higher levels pay less. Your actual fee is always shown in your transaction results. [Fees page](/fees)', follow: ['What order types are there?', 'Is there a withdrawal limit?'] },
  { keys: ['price', 'prices', 'rate', 'bitcoin price', 'btc price', 'eth price', 'market', 'markets', 'live price'], answer: 'See live crypto prices, 24-hour changes and trends on our [Markets page](/markets).' },
  { keys: ['open', 'hours', 'working hours', '24/7', 'weekend', 'holiday', 'time'], answer: 'Crypto markets run **24/7**, so you can trade any time, including weekends and holidays. Our support team is reachable at **support@africacrypto.com**.' },
  { keys: ['advice', 'should i buy', 'invest', 'investment', 'profit', 'will it go up', 'predict', 'best coin', 'signal', 'signals'], answer: "I can't give investment advice or predict prices. Information on the platform is general and is not investment, legal or tax advice. Please make your own decisions and only trade what you can afford to lose. [Risk Disclosure](/legal/risk-disclosure)", follow: ['What are the risks?'] },
  { keys: ['risk', 'risks', 'risky', 'safe to trade', 'lose money', 'loss'], answer: 'Crypto prices can change sharply in a short time, and you could lose all the funds in your account. Some tokens can become hard to trade or be suspended. Only trade with money you can afford to lose. [Risk Disclosure](/legal/risk-disclosure)' },

  { keys: ['secure', 'security', 'protect', 'safe', 'is it safe', 'password', '2fa', 'two factor', 'google authenticator'], answer: 'Keep your account safe:\n- Use strong passwords, not names or birthdays\n- Turn on Google Authenticator\n- Never share your login password, fund password or verification codes\n- Never share or lend your account\n\nAfrica Crypto will **never** ask for your password or codes.', follow: ['How do I spot a scam?', 'My account was hacked'] },
  { keys: ['hacked', 'stolen', 'unauthorized', 'someone accessed', 'compromised', 'account was hacked'], answer: 'Email **support@africacrypto.com immediately** and ask us to suspend your account. Report it as soon as you notice, because losses before we can act may not be recoverable. Change your passwords right away.' },
  { keys: ['scam', 'fake', 'phishing', 'official', 'real message', 'suspicious', 'spot a scam', 'fraud', 'impersonation'], answer: 'Official announcements are posted **only on the platform or sent to your registered email**. We will never ask for your password, codes or seed phrase, and never promise guaranteed profits. Report anything suspicious to support@africacrypto.com.' },
  { keys: ['vulnerability', 'bug', 'security issue', 'bug bounty'], answer: 'Thank you for helping keep Africa Crypto safe! Please report it straight away to **support@africacrypto.com**.' },

  { keys: ['privacy', 'personal data', 'my data', 'sell my data', 'share my data'], answer: 'We **do not sell your personal data**. It is shared only where necessary, such as with identity verification partners, regulators when the law requires it, and infrastructure providers. [Privacy Policy](/legal/privacy)', follow: ['How long do you keep my data?'] },
  { keys: ['keep data', 'retention', 'how long do you keep', 'data retention', 'how long keep'], answer: 'KYC documents and transaction records are kept for **7 years**, support logs for 3 years and device data for 12 months, as required by AML and financial rules. [Privacy Policy](/legal/privacy)' },
  { keys: ['dpo', 'data protection', 'correct my data', 'access my data', 'delete my data', 'gdpr'], answer: 'Contact our Data Protection Officer, **Silas Akiro**, at akirolaw@gmail.com, or email support@africacrypto.com. We respond within **30 days**.' },
  { keys: ['fingerprint', 'face id', 'biometric', 'face unlock'], answer: 'Biometric login is processed entirely on your device. Africa Crypto **never stores or receives** your fingerprint or face data.' },

  { keys: ['listing', 'list my token', 'list coin', 'list my coin', 'new coin', 'token listing'], answer: 'Projects can apply to list their token through our [Coin Listing page](/listing).' },
  { keys: ['partner', 'partnership', 'collaborate', 'affiliate', 'business'], answer: 'Interested in partnering with Africa Crypto? Get in touch through our [Partner page](/partner).' },
  { keys: ['support', 'contact', 'contact support', 'help', 'email', 'customer care', 'customer service', 'agent', 'human', 'talk to someone', 'telegram'], answer: 'Our team is here to help:\n- Email: **support@africacrypto.com**\n- Telegram: [Join our channel](' + TELEGRAM + ')\n\nYou can also browse answers on the [Support page](/support).' },
  { keys: ['country', 'countries', 'available', 'where', 'location', 'region', 'supported', 'operate'], answer: 'Africa Crypto is **live in Kenya** and expanding to 35 more African countries, including Nigeria, Ghana, Egypt, Morocco, Tanzania, Uganda and Rwanda. Ask me about any country!', follow: ['Is it available in Nigeria?', 'Which countries are restricted?'] },
  { keys: ['restricted', 'not allowed', 'banned', 'blocked countries', 'restricted countries'], answer: 'Residents of restricted locations cannot use the platform. These include the **United States, Singapore, mainland China, Hong Kong** and sanctioned countries. [Terms of Use](/legal/terms)' },
  { keys: ['legal', 'terms', 'terms of use', 'policy', 'policies', 'aml', 'cookies', 'documents'], answer: 'Our legal documents:\n- [Terms of Use](/legal/terms)\n- [Privacy Policy](/legal/privacy)\n- [AML & CFT Policy](/legal/aml-cft)\n- [Risk Disclosure](/legal/risk-disclosure)\n- [Cookie Policy](/legal/cookies)\n- [Account Deletion Policy](/legal/account-deletion)' }
]

const FALLBACK = "I'm not sure about that one. You can contact our team at **support@africacrypto.com** or on [Telegram](" + TELEGRAM + ')'

const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'i', 'my', 'me', 'to', 'do', 'does', 'can', 'how', 'what', 'of', 'in', 'on', 'for', 'it', 'you', 'your', 'and', 'or', 'with', 'be', 'there', 'this', 'that', 'please', 'tell', 'about'])

function norm(s: string) {
  return ' ' + s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim() + ' '
}

function countryAnswer(q: string): Msg | null {
  const live = LIVE.find(c => q.includes(' ' + c + ' '))
  if (live) return { role: 'assistant', content: 'Yes! Africa Crypto is **live in Kenya**. Download the [Android app](' + PLAY + ') or use the [web exchange](' + EXCHANGE + ').' }
  const restricted = RESTRICTED.find(c => q.includes(' ' + c + ' '))
  if (restricted) return { role: 'assistant', content: 'Sorry, residents of the United States, Singapore, mainland China, Hong Kong and sanctioned countries cannot use Africa Crypto. [Terms of Use](/legal/terms)' }
  const target = TARGETED.find(c => q.includes(' ' + c + ' '))
  if (target) {
    const name = target.replace(/\b\w/g, l => l.toUpperCase())
    return { role: 'assistant', content: `${name} is on our expansion list, but we're not live there yet. We're **live in Kenya** today and expanding across Africa. Follow our [Telegram](${TELEGRAM}) for launch news.` }
  }
  return null
}

function reply(input: string): { msg: Msg; follow?: string[] } {
  const q = norm(input)
  const country = countryAnswer(q)
  if (country) return { msg: country }
  const words = q.trim().split(' ').filter(w => w && !STOP.has(w))
  let best: Entry | null = null
  let bestScore = 0
  for (const e of KB) {
    let score = 0
    for (const k of e.keys) {
      if (k.includes(' ')) { if (q.includes(' ' + k + ' ')) score += 4 }
      else if (q.includes(' ' + k + ' ')) score += STOP.has(k) ? 0 : 3
      else if (k.length > 4 && words.some(w => w.length > 3 && (w.startsWith(k.slice(0, 5)) || k.startsWith(w)))) score += 1
    }
    if (score > bestScore) { bestScore = score; best = e }
  }
  if (best && bestScore >= 2) return { msg: { role: 'assistant', content: best.answer }, follow: best.follow }
  return { msg: { role: 'assistant', content: FALLBACK }, follow: STARTERS }
}

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|[\w.+-]+@[\w-]+\.[\w.]+)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    const k = `${key}-${i++}`
    if (t.startsWith('**')) out.push(<strong key={k}>{t.slice(2, -2)}</strong>)
    else if (t.startsWith('[')) {
      const label = t.slice(1, t.indexOf(']'))
      const href = t.slice(t.indexOf('(') + 1, -1)
      out.push(href.startsWith('/') ? <Link key={k} to={href}>{label}</Link> : <a key={k} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)
    } else out.push(<a key={k} href={`mailto:${t}`}>{t}</a>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function render(text: string) {
  const blocks: ReactNode[] = []
  let list: string[] = []
  let ordered = false
  const flush = (k: number) => {
    if (!list.length) return
    const items = list.map((l, i) => <li key={i}>{inline(l, `l${k}-${i}`)}</li>)
    blocks.push(ordered ? <ol key={`o${k}`}>{items}</ol> : <ul key={`u${k}`}>{items}</ul>)
    list = []
  }
  text.split('\n').forEach((line, idx) => {
    const t = line.trim()
    if (/^[-•]\s+/.test(t)) { if (ordered) flush(idx); ordered = false; list.push(t.replace(/^[-•]\s+/, '')) }
    else if (/^\d+\.\s+/.test(t)) { if (!ordered) flush(idx); ordered = true; list.push(t.replace(/^\d+\.\s+/, '')) }
    else { flush(idx); if (t) blocks.push(<p key={`p${idx}`}>{inline(t, `p${idx}`)}</p>) }
  })
  flush(9999)
  return blocks
}

function load(): Msg[] {
  try {
    const s = sessionStorage.getItem(STORE)
    return s ? JSON.parse(s) : [WELCOME]
  } catch {
    return [WELCOME]
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>(load)
  const [chips, setChips] = useState<string[]>(STARTERS)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify(messages)) } catch { }
  }, [messages])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(timer.current)
    }
  }, [])

  function send(text: string) {
    const content = text.trim().slice(0, 500)
    if (!content || typing) return
    setMessages(prev => [...prev, { role: 'user', content }])
    setInput('')
    setChips([])
    setTyping(true)
    if (inputRef.current) inputRef.current.style.height = 'auto'
    const r = reply(content)
    timer.current = window.setTimeout(() => {
      setMessages(prev => [...prev, r.msg])
      setChips(r.follow ?? [])
      setTyping(false)
    }, 500 + Math.min(r.msg.content.length * 4, 900))
  }

  function reset() {
    window.clearTimeout(timer.current)
    setTyping(false)
    setMessages([WELCOME])
    setChips(STARTERS)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    send(input)
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  function onChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value)
    e.target.style.height = 'auto'
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
  }

  return (
    <>
      <button className={`chat-launcher${open ? ' open' : ''}`} onClick={() => setOpen(o => !o)} aria-label={open ? 'Close chat' : 'Chat with us'} aria-expanded={open}>
        {open ? <HiX /> : <HiChatAlt2 />}
      </button>

      <section className={`chat-panel${open ? ' open' : ''}`} role="dialog" aria-label="Africa Crypto assistant" inert={!open}>
        <header className="chat-head">
          <img src="/logo.png" alt="" />
          <div className="chat-title">
            <strong>Africa Crypto Assistant</strong>
            <span><i className="chat-dot" />Online · replies instantly</span>
          </div>
          <button className="chat-icon-btn" onClick={reset} aria-label="New chat" title="New chat"><HiRefresh /></button>
          <button className="chat-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat"><HiX /></button>
        </header>

        <div className="chat-body" ref={bodyRef} aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role}`}>{render(m.content)}</div>
          ))}
          {typing && <div className="chat-msg assistant"><span className="chat-typing"><i /><i /><i /></span></div>}
          {!typing && chips.length > 0 && (
            <div className="chat-chips">
              {chips.map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}
            </div>
          )}
        </div>

        <form className="chat-input" onSubmit={onSubmit}>
          <textarea ref={inputRef} rows={1} value={input} onChange={onChange} onKeyDown={onKeyDown} placeholder="Type your question…" maxLength={500} />
          <button type="submit" disabled={typing || !input.trim()} aria-label="Send"><HiPaperAirplane /></button>
        </form>
        <p className="chat-foot">Automated assistant · not financial advice</p>
      </section>
    </>
  )
}