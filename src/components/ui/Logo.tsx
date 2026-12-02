import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Africa Crypto home">
      <img src="/full_logo.png" alt="Africa Crypto" className="logo-img logo-light" />
      <img src="/logo.png" alt="Africa Crypto" className="logo-img logo-dark" />
   
    </Link>
  )
}