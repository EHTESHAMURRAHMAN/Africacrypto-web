# Africa Crypto Web (React)

React + Vite + TypeScript rebuild of africacrypto.com.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173

## Build for the server

```bash
npm run build
```

Upload the contents of `dist/` to the IIS site. `public/web.config` is copied into `dist/` and rewrites every route to `index.html` so React Router works, while `/api` requests still reach the .NET API. It needs the IIS URL Rewrite module.

## Structure

```
src/
  components/
    layout/   Navbar, Footer, Layout
    home/     Landing page sections
    ui/       Logo, CoinIcon, Sparkline, PageHeader
  pages/      Home, Login, Register, FormPage, Legal, ComingSoon, NotFound
  hooks/      useTickers (live prices)
  data/       Navigation, footer links, legacy .aspx redirects
  styles/     Design tokens and global styles
```

## Live prices

`useTickers` reads `VITE_PRICE_STREAM`. It defaults to the public Binance mini-ticker stream. Point it at your own SignalR/WebSocket feed when it is ready, or leave it empty to show static prices.

## Old URLs

Every old `.aspx` URL (About.aspx, Convert.aspx, MarketDetail?market=BTCUSDT, etc.) redirects to its new route, so existing links and Google results keep working.
