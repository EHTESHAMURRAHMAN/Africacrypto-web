import MarketTable from '../components/home/MarketTable'
import { useTickers } from '../hooks/useTickers'
import '../components/home/home.css'

export default function Markets() {
  const { tickers } = useTickers()
  return (
    <div className="markets-page">
      <MarketTable tickers={tickers} />
    </div>
  )
}