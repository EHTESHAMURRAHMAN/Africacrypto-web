import { HiSwitchHorizontal, HiChartPie, HiPaperAirplane, HiCash, HiDatabase, HiNewspaper } from 'react-icons/hi'

const services = [
  { icon: <HiSwitchHorizontal />, title: 'Buy, sell and trade', text: 'Spot, futures and instant convert in one app, designed so first-time buyers feel at home.' },
  { icon: <HiChartPie />, title: 'Manage your portfolio', text: 'Track every asset, your P&L and your history from your phone. No extra tools needed.' },
  { icon: <HiPaperAirplane />, title: 'Pay at 0% commission', text: 'Send crypto to friends, family and businesses instantly with Africa Pay, with zero transfer fees.' },
  { icon: <HiCash />, title: 'Local currency in and out', text: 'Deposit and withdraw in your local currency through the payment methods you already use.' },
  { icon: <HiDatabase />, title: 'Market data bank', text: 'Historic prices, trends and on-chain data to help you make better-informed decisions.' },
  { icon: <HiNewspaper />, title: 'Real-time insights', text: 'Live prices, news, analysis and tips from the community, so you never miss a move.' }
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head center">
          <span className="eyebrow">What you can do</span>
          <h2 className="section-title">Everything you need to grow with crypto</h2>
          <p className="section-sub">One account for trading, payments and local cash. No juggling between apps.</p>
        </div>
        <div className="grid-3">
          {services.map((s) => (
            <div className="card service-card" key={s.title}>
              <span className="icon-badge">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
