import { useEffect, useState } from 'react'

export type Ticker = {
  symbol: string
  name: string
  price: number
  change: number
  volume: number
  spark: number[]
}

const COINS: { symbol: string; name: string; seed: number; change: number; volume: number }[] = [
  { symbol: 'BTC', name: 'Bitcoin', seed: 96420.5, change: 2.41, volume: 28.4e9 },
  { symbol: 'ETH', name: 'Ethereum', seed: 3612.18, change: 3.12, volume: 14.1e9 },
  { symbol: 'USDT', name: 'Tether', seed: 1.0001, change: 0.01, volume: 62.3e9 },
  { symbol: 'BNB', name: 'BNB', seed: 712.44, change: -0.84, volume: 1.9e9 },
  { symbol: 'SOL', name: 'Solana', seed: 228.71, change: 5.36, volume: 4.2e9 },
  { symbol: 'XRP', name: 'XRP', seed: 2.31, change: -1.27, volume: 6.8e9 },
  { symbol: 'TRX', name: 'TRON', seed: 0.2412, change: 1.05, volume: 0.9e9 },
  { symbol: 'DOGE', name: 'Dogecoin', seed: 0.3921, change: -2.18, volume: 3.1e9 }
]

const STREAM_URL: string | undefined = import.meta.env?.VITE_PRICE_STREAM

function makeSpark(seed: number, trend: number): number[] {
  const points: number[] = []
  let v = seed * (1 - trend / 100)
  for (let i = 0; i < 24; i++) {
    v = v * (1 + (Math.sin(i * 1.7 + seed) * 0.004 + trend / 2400))
    points.push(v)
  }
  points.push(seed)
  return points
}

function initial(): Ticker[] {
  return COINS.map((c) => ({
    symbol: c.symbol,
    name: c.name,
    price: c.seed,
    change: c.change,
    volume: c.volume,
    spark: makeSpark(c.seed, c.change)
  }))
}

type MiniTicker = { s: string; c: string; o: string; q: string }

export function useTickers() {
  const [tickers, setTickers] = useState<Ticker[]>(initial)
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!STREAM_URL) return

    let active = true
    const ws = new WebSocket(STREAM_URL)

    ws.onopen = () => {
      if (active) setLive(true)
    }
    ws.onclose = () => {
      if (active) setLive(false)
    }
    ws.onerror = () => {
      if (active) setLive(false)
    }
    ws.onmessage = (event) => {
      if (!active) return
      const data: MiniTicker[] = JSON.parse(event.data)
      const map = new Map(data.map((d) => [d.s, d]))
      setTickers((prev) =>
        prev.map((t) => {
          const pair = t.symbol === 'USDT' ? 'USDCUSDT' : `${t.symbol}USDT`
          const m = map.get(pair)
          if (!m) return t
          const price = t.symbol === 'USDT' ? 1 / parseFloat(m.c) : parseFloat(m.c)
          const open = parseFloat(m.o)
          const change = t.symbol === 'USDT' ? t.change : ((price - open) / open) * 100
          return {
            ...t,
            price,
            change,
            volume: parseFloat(m.q),
            spark: [...t.spark.slice(1), price]
          }
        })
      )
    }

    return () => {
      active = false
      if (ws.readyState === WebSocket.CONNECTING) {
        ws.onopen = () => ws.close()
      } else {
        ws.close()
      }
    }
  }, [])

  return { tickers, live }
}

export function formatPrice(value: number): string {
  if (value >= 1000) return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  if (value >= 1) return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })
  return value.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 6 })
}

export function formatCompact(value: number): string {
  return Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 }).format(value)
}
