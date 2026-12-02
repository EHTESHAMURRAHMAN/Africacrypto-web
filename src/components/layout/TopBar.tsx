import { useState } from 'react'
import { HiArrowRight, HiX } from 'react-icons/hi'
import { EXCHANGE_URL } from '../../data/site'
import { formatPrice, useTickers } from '../../hooks/useTickers'

const KEY = 'ac-topbar-closed'
const SHOW = ['BTC', 'ETH', 'SOL']

function isClosed() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function TopBar() {
  const [closed, setClosed] = useState(isClosed)
  const { tickers } = useTickers()

  if (closed) return null

  const close = () => {
    setClosed(true)
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      return
    }
  }

  const prices = tickers.filter((t) => SHOW.includes(t.symbol))

  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-left">
          <span className="topbar-live">
            <span className="topbar-dot" /> Live
          </span>
          <span className="topbar-text">
            <strong>Africa Crypto Exchange</strong>
            <span className="topbar-long"> is now live in Kenya</span>
          </span>
        </div>

        <div className="topbar-right">
          <div className="topbar-prices">
            {prices.map((t) => (
              <span className="topbar-price" key={t.symbol}>
                <b>{t.symbol}</b>
                <span className="mono">${formatPrice(t.price)}</span>
                <span className={`mono ${t.change >= 0 ? 'up' : 'down'}`}>
                  {t.change >= 0 ? '+' : ''}
                  {t.change.toFixed(2)}%
                </span>
              </span>
            ))}
          </div>
          <span className="topbar-sep" />
          <a className="topbar-cta" href={EXCHANGE_URL} target="_blank" rel="noopener noreferrer">
            <span className="topbar-cta-long">Start your trading</span>
            <span className="topbar-cta-short">Trade now</span>
            <HiArrowRight />
          </a>
          <button className="topbar-close" type="button" aria-label="Close announcement" onClick={close}>
            <HiX />
          </button>
        </div>
      </div>
    </div>
  )
}