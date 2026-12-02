import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HiSearch, HiInformationCircle, HiArrowRight } from 'react-icons/hi'
import CoinIcon from '../components/ui/CoinIcon'
import SmartLink from '../components/ui/SmartLink'
import { EXCHANGE_URL } from '../data/site'
import { futuresTiers, spotTiers, withdrawalFees, type FeeTier } from '../data/fees'
import './pages.css'

type Tab = 'spot' | 'futures' | 'withdrawal'

const tabs: { id: Tab; label: string }[] = [
  { id: 'spot', label: 'Spot trading' },
  { id: 'futures', label: 'Futures trading' },
  { id: 'withdrawal', label: 'Withdrawal fees' }
]

function Rate({ value }: { value: string }) {
  const negative = value.trim().startsWith('-')
  return <span className={`fee-rate ${negative ? 'rebate' : ''}`}>{value}</span>
}

function TierTable({ tiers, showKcs }: { tiers: FeeTier[]; showKcs: boolean }) {
  return (
    <div className="fee-table-wrap">
      <table className="fee-table">
        <thead>
          <tr>
            <th>Level</th>
            <th className="r">Min KCS holding (30d)</th>
            <th className="or" />
            <th className="r">Spot volume BTC (30d)</th>
            <th className="or" />
            <th className="r">Futures volume BTC (30d)</th>
            <th className="r">Maker / Taker</th>
            {showKcs && <th className="r">Pay with KCS (20% off)</th>}
            <th className="r">24h withdrawal limit</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.level}>
              <td>
                <span className="fee-level">{t.level}</span>
              </td>
              <td className="r mono">{t.holding}</td>
              <td className="or">or</td>
              <td className="r mono">{t.spotVolume}</td>
              <td className="or">or</td>
              <td className="r mono">{t.futuresVolume}</td>
              <td className="r mono">
                <Rate value={t.maker} /> <span className="fee-slash">/</span> <Rate value={t.taker} />
              </td>
              {showKcs && (
                <td className="r mono">
                  <Rate value={t.kcsMaker ?? '-'} /> <span className="fee-slash">/</span> <Rate value={t.kcsTaker ?? '-'} />
                </td>
              )}
              <td className="r mono">{t.withdrawLimit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Fees() {
  const [tab, setTab] = useState<Tab>('spot')
  const [query, setQuery] = useState('')

  const coins = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return withdrawalFees
    return withdrawalFees.filter((c) => `${c.symbol} ${c.name} ${c.network}`.toLowerCase().includes(q))
  }, [query])

  return (
    <>
      <section className="page-header fees-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / Fees
          </div>
          <h1>Fees</h1>
          <p>Trading and withdrawal fees on Africa Crypto Exchange. The more you trade, the lower your fees.</p>
        </div>
      </section>

      <section className="section fees-body">
        <div className="container">
          <div className="fees-tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'spot' && (
            <div className="fees-panel">
              <div className="fees-panel-head">
                <h2>Spot trading fees</h2>
                <p>Your level is based on your KCS holding, spot volume or futures volume over the last 30 days.</p>
              </div>
              <TierTable tiers={spotTiers} showKcs />
            </div>
          )}

          {tab === 'futures' && (
            <div className="fees-panel">
              <div className="fees-panel-head">
                <h2>Futures trading fees</h2>
                <p>Your level is based on your KCS holding, spot volume or futures volume over the last 30 days.</p>
              </div>
              <TierTable tiers={futuresTiers} showKcs={false} />
            </div>
          )}

          {tab === 'withdrawal' && (
            <div className="fees-panel">
              <div className="fees-panel-head row">
                <div>
                  <h2>Withdrawal fees</h2>
                  <p>Fees and minimum amounts for withdrawing each coin.</p>
                </div>
                <div className="fees-search">
                  <HiSearch />
                  <input className="input" placeholder="Search coin or network" value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
              </div>
              <div className="fee-table-wrap">
                <table className="fee-table">
                  <thead>
                    <tr>
                      <th>Coin</th>
                      <th>Network</th>
                      <th className="r">Withdrawal fee</th>
                      <th className="r">Min withdrawal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coins.map((c) => (
                      <tr key={`${c.symbol}-${c.network}`}>
                        <td>
                          <div className="fee-coin">
                            <CoinIcon symbol={c.symbol} size={34} />
                            <div>
                              <strong>{c.symbol}</strong>
                              <span>{c.name}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="fee-network">{c.network}</span>
                        </td>
                        <td className="r mono">{c.fee}</td>
                        <td className="r mono">{c.min}</td>
                      </tr>
                    ))}
                    {coins.length === 0 && (
                      <tr>
                        <td colSpan={4} className="fee-empty">
                          No coins match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="fees-note">
            <HiInformationCircle />
            <p>Actual fees may vary for certain coins. Refer to transaction results for actual fees charged. Negative maker fees are shown in green and are paid to you as a rebate.</p>
          </div>

          <div className="fees-cta">
            <div>
              <h3>Ready to trade?</h3>
              <p>See live fees for your account on Africa Crypto Exchange.</p>
            </div>
            <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-lg">
              Start trading <HiArrowRight />
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  )
}