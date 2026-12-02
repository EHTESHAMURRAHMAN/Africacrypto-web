import Hero from '../components/home/Hero'
import TickerBar from '../components/home/TickerBar'
import Services from '../components/home/Services'
import Mission from '../components/home/Mission'
import MarketTable from '../components/home/MarketTable'
import Benefits from '../components/home/Benefits'
import Security from '../components/home/Security'
import Stats from '../components/home/Stats'
import Steps from '../components/home/Steps'
import CTA from '../components/home/CTA'
import { useTickers } from '../hooks/useTickers'
import '../components/home/home.css'

export default function Home() {
  const { tickers, live } = useTickers()
  return (
    <>
      <Hero tickers={tickers} live={live} />
      <TickerBar tickers={tickers} />
      <Services />
      <Mission />
      <MarketTable tickers={tickers} />
      <Benefits />
      <Security />
      <Stats />
      <Steps />
      <CTA />
    </>
  )
}
