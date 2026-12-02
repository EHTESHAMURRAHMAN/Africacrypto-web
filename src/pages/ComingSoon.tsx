import SmartLink from '../components/ui/SmartLink'
import { EXCHANGE_URL } from '../data/site'
import { HiClock } from 'react-icons/hi'
import PageHeader from '../components/ui/PageHeader'
import './pages.css'

export default function ComingSoon({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="container soon">
        <div>
          <span className="icon-badge"><HiClock /></span>
          <h2>This page is being rebuilt</h2>
          <p>We're updating the {title} page. In the meantime you can trade directly on Africa Crypto Exchange.</p>
          <SmartLink to={EXCHANGE_URL} className="btn btn-primary">Start trading</SmartLink>
        </div>
      </div>
    </>
  )
}