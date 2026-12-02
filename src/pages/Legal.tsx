import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { HiArrowUp } from 'react-icons/hi'
import { legalPages } from '../data/site'
import './pages.css'

type Block =
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function parse(source: string): Block[] {
  const blocks: Block[] = []
  let para: string[] = []
  let list: string[] = []

  const flushPara = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ') })
    para = []
  }
  const flushList = () => {
    if (list.length) blocks.push({ type: 'ul', items: list })
    list = []
  }

  for (const raw of source.replace(/\r/g, '').split('\n')) {
    const line = raw.trim()
    if (!line) {
      flushPara()
      flushList()
    } else if (line.startsWith('## ')) {
      flushPara()
      flushList()
      const text = line.slice(3).trim()
      blocks.push({ type: 'h2', text, id: slugify(text) })
    } else if (line.startsWith('### ')) {
      flushPara()
      flushList()
      blocks.push({ type: 'h3', text: line.slice(4).trim() })
    } else if (/^[-•*]\s+/.test(line)) {
      flushPara()
      list.push(line.replace(/^[-•*]\s+/, ''))
    } else {
      flushList()
      para.push(line)
    }
  }
  flushPara()
  flushList()
  return blocks
}

type State = { status: 'loading' | 'ready' | 'missing'; blocks: Block[] }

export default function Legal() {
  const { slug = '' } = useParams()
  const page = legalPages[slug]
  const [state, setState] = useState<State>({ status: 'loading', blocks: [] })
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    if (!page) return
    let active = true
    setState({ status: 'loading', blocks: [] })
    fetch(`/legal/${slug}.txt`)
      .then((res) => {
        const type = res.headers.get('content-type') ?? ''
        if (!res.ok || type.includes('text/html')) throw new Error('missing')
        return res.text()
      })
      .then((text) => {
        if (active) setState({ status: 'ready', blocks: parse(text) })
      })
      .catch(() => {
        if (active) setState({ status: 'missing', blocks: [] })
      })
    return () => {
      active = false
    }
  }, [slug, page])

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 800)
    }
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (!page) return <Navigate to="/legal/terms" replace />

  const headings = state.blocks.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')
  const firstPara = state.blocks.findIndex((b) => b.type === 'p')

  return (
    <section className="book-wrap">
      <div className="book-top">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / Legal
        </div>
      </div>

      <article className="book">
        <header className="book-head">
          <span className="book-publisher">Africa Crypto</span>
          <h1>{page.title}</h1>
          {page.updated && <span className="book-date">Effective {page.updated}</span>}
          <span className="book-ornament" aria-hidden="true">
            <i /> ❖ <i />
          </span>
        </header>

        {state.status === 'loading' && (
          <div className="legal-loading">
            <span />
            <span />
            <span />
          </div>
        )}

        {state.status === 'missing' && <p className="book-missing">This document is being updated. Please check back soon or contact our support team.</p>}

        {state.status === 'ready' && headings.length > 2 && (
          <nav className="book-contents">
            <h2>Contents</h2>
            <ol>
              {headings.map((h, i) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>
                    <span className="toc-text">{h.text}</span>
                    <span className="toc-dots" />
                    <span className="toc-num">{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {state.status === 'ready' && (
          <div className="book-body">
            {state.blocks.map((b, i) => {
              if (b.type === 'h2')
                return (
                  <h2 id={b.id} key={i}>
                    {b.text}
                  </h2>
                )
              if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>
              if (b.type === 'ul')
                return (
                  <ul key={i}>
                    {b.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                )
              return (
                <p key={i} className={i === firstPara ? 'drop-cap' : undefined}>
                  {b.text}
                </p>
              )
            })}
          </div>
        )}

        {state.status === 'ready' && (
          <footer className="book-end">
            <span className="book-ornament" aria-hidden="true">
              <i /> ❦ <i />
            </span>
            <span>End of {page.title}</span>
            <span className="book-contact">
              Questions? Contact <a href="mailto:support@africacrypto.com">support@africacrypto.com</a>
            </span>
          </footer>
        )}
      </article>

      <button
        type="button"
        className={`book-totop ${showTop ? 'show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <HiArrowUp />
      </button>
    </section>
  )
}