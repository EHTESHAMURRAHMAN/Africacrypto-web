const COLORS: Record<string, string> = {
  BTC: '#F7931A',
  ETH: '#627EEA',
  USDT: '#26A17B',
  BNB: '#F3BA2F',
  SOL: '#9945FF',
  XRP: '#3E5BA9',
  TRX: '#EB0029',
  DOGE: '#C2A633'
}

export default function CoinIcon({ symbol, size = 36 }: { symbol: string; size?: number }) {
  const color = COLORS[symbol] ?? '#64748B'
  return (
    <span
      className="coin-icon"
      style={{ width: size, height: size, background: `${color}22`, color, borderColor: `${color}55`, fontSize: size * 0.36 }}
    >
      {symbol.slice(0, symbol.length > 3 ? 1 : 3)}
    </span>
  )
}
