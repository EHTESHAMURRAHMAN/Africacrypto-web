import { Link } from 'react-router-dom'
import './pages.css'

export default function NotFound() {
  return (
    <div className="container notfound">
      <h1 className="text-gradient">404</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  )
}
