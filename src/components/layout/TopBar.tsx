import { useState } from 'react'
import { HiArrowRight, HiX } from 'react-icons/hi'
import { EXCHANGE_URL } from '../../data/site'

const KEY = 'ac-topbar-closed'

function isClosed() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function TopBar() {
  const [closed, setClosed] = useState(isClosed)

  if (closed) return null

  const close = () => {
    setClosed(true)
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      return
    }
  }

  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span className="topbar-badge">
          <span className="topbar-dot" /> Live
        </span>
        <span className="topbar-text">
          <strong>Africa Crypto Exchange</strong>
          <span className="topbar-long"> is now live. Buy, sell and trade 100+ coins.</span>
          <span className="topbar-short"> is live</span>
        </span>
        <a className="topbar-cta" href={EXCHANGE_URL} target="_blank" rel="noopener noreferrer">
          Start trading <HiArrowRight />
        </a>
      </div>
      <button className="topbar-close" type="button" aria-label="Close announcement" onClick={close}>
        <HiX />
      </button>
    </div>
  )
}