import SmartLink from '../ui/SmartLink'
import { EXCHANGE_URL } from '../../data/site'
import CoinIcon from '../ui/CoinIcon'
import Sparkline from '../ui/Sparkline'
import { formatCompact, formatPrice, type Ticker } from '../../hooks/useTickers'

export default function MarketTable({ tickers }: { tickers: Ticker[] }) {
  return (
    <section className="section" id="markets">
      <div className="container">
        <div className="section-row">
          <div className="section-head">
            <span className="eyebrow">Markets</span>
            <h2 className="section-title">Today's crypto prices</h2>
            <p className="section-sub">Live prices for the most traded coins on Africa Crypto.</p>
          </div>
          <SmartLink to={EXCHANGE_URL} className="btn btn-ghost">View all markets</SmartLink>
        </div>
        <div className="table-wrap">
          <table className="market-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th className="r">Price</th>
                <th className="r">24h change</th>
                <th className="r hide-sm">24h volume</th>
                <th className="r hide-sm">Last 24h</th>
                <th className="r" />
              </tr>
            </thead>
            <tbody>
              {tickers.map((t) => (
                <tr key={t.symbol}>
                  <td>
                    <div className="asset-cell">
                      <CoinIcon symbol={t.symbol} />
                      <div>
                        <strong>{t.name}</strong>
                        <span>{t.symbol}</span>
                      </div>
                    </div>
                  </td>
                  <td className="r mono">${formatPrice(t.price)}</td>
                  <td className={`r mono ${t.change >= 0 ? 'up' : 'down'}`}>
                    {t.change >= 0 ? '+' : ''}
                    {t.change.toFixed(2)}%
                  </td>
                  <td className="r mono hide-sm">${formatCompact(t.volume)}</td>
                  <td className="r hide-sm">
                    <div className="spark-cell">
                      <Sparkline data={t.spark} positive={t.change >= 0} />
                    </div>
                  </td>
                  <td className="r">
                    <SmartLink to={EXCHANGE_URL} className="btn btn-ghost btn-sm">
                      Trade
                    </SmartLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}