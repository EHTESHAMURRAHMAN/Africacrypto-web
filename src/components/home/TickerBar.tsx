import CoinIcon from '../ui/CoinIcon'
import { formatPrice, type Ticker } from '../../hooks/useTickers'

export default function TickerBar({ tickers }: { tickers: Ticker[] }) {
  const items = [...tickers, ...tickers]
  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {items.map((t, i) => (
          <div className="ticker-item" key={`${t.symbol}-${i}`}>
            <CoinIcon symbol={t.symbol} size={22} />
            <strong>{t.symbol}</strong>
            <span className="mono">${formatPrice(t.price)}</span>
            <span className={`mono ${t.change >= 0 ? 'up' : 'down'}`}>
              {t.change >= 0 ? '▲' : '▼'} {Math.abs(t.change).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
