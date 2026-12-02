import SmartLink from '../ui/SmartLink'
import { HiArrowRight, HiShieldCheck, HiLightningBolt, HiCurrencyDollar } from 'react-icons/hi'
import CoinIcon from '../ui/CoinIcon'
import Sparkline from '../ui/Sparkline'
import { formatPrice, type Ticker } from '../../hooks/useTickers'
import { EXCHANGE_URL } from '../../data/site'

export default function Hero({ tickers, live }: { tickers: Ticker[]; live: boolean }) {
  const featured = tickers.filter((t) => ['BTC', 'ETH', 'SOL', 'USDT'].includes(t.symbol))
  const btc = tickers[0]
  return (
    <section className="hero">
      <div className="glow" style={{ width: 520, height: 520, background: '#F5B841', top: -200, left: -160 }} />
      <div className="glow" style={{ width: 460, height: 460, background: '#10B981', top: 80, right: -180, opacity: 0.22 }} />
      <div className="hero-grid-bg" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="pill hero-pill">
            <span className="dot" /> Now live in Kenya · Nigeria & South Africa next
          </span>
          <h1>
            Crypto made simple for <span className="text-gradient">every African home</span>
          </h1>
          <p className="hero-sub">
                        Buy, sell and trade crypto, pay anyone instantly, and deposit or withdraw in your local currency. All from one secure app.
          </p>
          <div className="hero-ctas">
            <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-lg">
              Start trading <HiArrowRight />
            </SmartLink>
            <a href="#services" className="btn btn-ghost btn-lg">
              Learn more
            </a>
          </div>
          <div className="hero-trust">
            <span><HiShieldCheck /> Proof of reserves</span>
            <span><HiLightningBolt /> Instant transfers</span>
            <span><HiCurrencyDollar /> Local currency</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="market-card">
            <div className="market-card-head">
              <div>
                <span className="mc-label">BTC / USDT</span>
                <div className="mc-price mono">${formatPrice(btc.price)}</div>
                <span className={`mc-change mono ${btc.change >= 0 ? 'up' : 'down'}`}>
                  {btc.change >= 0 ? '+' : ''}
                  {btc.change.toFixed(2)}% today
                </span>
              </div>
              <span className={`live-badge ${live ? 'on' : ''}`}>
                <span className="dot" /> {live ? 'Live' : 'Market'}
              </span>
            </div>
            <div className="mc-chart">
              <Sparkline data={btc.spark} positive={btc.change >= 0} width={420} height={120} />
            </div>
            <div className="mc-list">
              {featured.map((t) => (
                <div className="mc-row" key={t.symbol}>
                  <div className="mc-coin">
                    <CoinIcon symbol={t.symbol} size={32} />
                    <div>
                      <strong>{t.symbol}</strong>
                      <span>{t.name}</span>
                    </div>
                  </div>
                  <div className="mc-right">
                    <strong className="mono">${formatPrice(t.price)}</strong>
                    <span className={`mono ${t.change >= 0 ? 'up' : 'down'}`}>
                      {t.change >= 0 ? '+' : ''}
                      {t.change.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-block">
              Trade now on the exchange
            </SmartLink>
          </div>
          <div className="float-card float-a">
            <span className="icon-badge green"><HiLightningBolt /></span>
            <div>
              <strong>KES 25,000 sent</strong>
              <span>0% fee · 2 seconds</span>
            </div>
          </div>
          <div className="float-card float-b">
            <span className="icon-badge"><HiShieldCheck /></span>
            <div>
              <strong>Assets 1:1 backed</strong>
              <span>Proof of reserves</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}