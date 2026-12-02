import { HiArrowRight } from 'react-icons/hi'
import SmartLink from '../ui/SmartLink'
import { EXCHANGE_URL } from '../../data/site'

const steps = [
  { n: '01', title: 'Open the exchange', text: 'Go to exchange.africacrypto.com and create your account in under a minute.' },
  { n: '02', title: 'Verify your identity', text: 'Complete a quick KYC check to keep the platform safe for everyone.' },
  { n: '03', title: 'Fund and start trading', text: 'Deposit in local currency and buy your first crypto.' }
]

export default function Steps() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">Get started</span>
          <h2 className="section-title">Up and running in three steps</h2>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-n mono">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="steps-cta">
          <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-lg">
            Start your trading <HiArrowRight />
          </SmartLink>
        </div>
      </div>
    </section>
  )
}