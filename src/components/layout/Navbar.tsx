import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { HiChevronDown, HiMenuAlt3, HiX, HiArrowRight, HiMoon, HiSun } from 'react-icons/hi'
import Logo from '../ui/Logo'
import SmartLink from '../ui/SmartLink'
import { EXCHANGE_URL, navItems } from '../../data/site'
import { useTheme } from '../../hooks/useTheme'
import './layout.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {navItems.map((item) =>
            item.children ? (
              <div className="nav-dropdown" key={item.label}>
                <button className="nav-link" type="button">
                  {item.label} <HiChevronDown />
                </button>
                <div className="dropdown-panel">
                  {item.children.map((child) => (
                    <SmartLink to={child.to} key={child.label} className="dropdown-item">
                      <span className="dropdown-title">{child.label}</span>
                      <span className="dropdown-desc">{child.description}</span>
                    </SmartLink>
                  ))}
                </div>
              </div>
            ) : item.to.startsWith('http') ? (
              <SmartLink to={item.to} key={item.label} className="nav-link">
                {item.label}
              </SmartLink>
            ) : (
              <NavLink to={item.to} key={item.label} className="nav-link">
                {item.label}
              </NavLink>
            )
          )}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" type="button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
            {theme === 'dark' ? <HiSun /> : <HiMoon />}
          </button>
          <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-sm nav-cta">
            Start trading <HiArrowRight />
          </SmartLink>
          <button className="menu-toggle" type="button" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {navItems
            .flatMap((item) => (item.children ? item.children : [item]))
            .map((link) => (
              <SmartLink to={link.to} key={link.label} className="mobile-link">
                {link.label}
              </SmartLink>
            ))}
          <div className="mobile-actions">
            <SmartLink to={EXCHANGE_URL} className="btn btn-primary btn-block">
              Start trading <HiArrowRight />
            </SmartLink>
          </div>
        </div>
      )}
    </header>
  )
}