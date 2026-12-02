import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb?: string }) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / {crumb ?? title}
        </div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  )
}
