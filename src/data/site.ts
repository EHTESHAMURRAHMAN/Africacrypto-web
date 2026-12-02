export const EXCHANGE_URL = 'https://exchange.africacrypto.com'

export type NavLink = { label: string; to: string; description?: string }
export type NavItem = NavLink & { children?: NavLink[] }

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
    { label: 'Markets', to: '/markets' },
  {
    label: 'Trade',
    to: EXCHANGE_URL,
    children: [
      { label: 'Spot Trading', to: EXCHANGE_URL, description: 'Trade 100+ pairs with deep liquidity' },
      { label: 'Futures Trading', to: EXCHANGE_URL, description: 'Perpetual contracts with leverage' },
      { label: 'Convert', to: EXCHANGE_URL, description: 'Swap coins instantly at the best rate' },
      { label: 'Africa Pay', to: EXCHANGE_URL, description: 'Send and receive crypto at 0% fees' }
    ]
  },
  { label: 'Coin Listing', to: '/listing' },
  { label: 'About', to: '/about' },
  { label: 'Support', to: '/support' }
]

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Become a Partner', to: '/partner' },
      { label: 'Coin Listing', to: '/listing' },
      { label: 'Fees', to: '/fees' },
      { label: 'Contact', to: '/contact' }
    ]
  },
  {
    title: 'Support',
    links: [
      { label: 'Support Center', to: '/support' },
      { label: 'Markets', to: '/markets' },
      { label: 'Telegram', to: 'https://t.me/africacryptoexchange' },
      { label: 'X', to: 'https://x.com/AfricaCryptoLLC' },
      { label: 'facebook', to: 'https://www.facebook.com/africacryptoexchange' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms & Conditions', to: '/legal/terms' },
      { label: 'Privacy Policy', to: '/legal/privacy' },
      { label: 'Cookie Policy', to: '/legal/cookies' },
      { label: 'AML / CFT Policy', to: '/legal/aml-cft' },
      { label: 'Risk Disclosure', to: '/legal/risk-disclosure' },
      { label: 'Account Deletion', to: '/legal/account-deletion' }
    ]
  }
]

export const socialLinks = {
  telegram: 'https://t.me/africacryptoexchange',
  x: 'https://x.com/AfricaCryptoLLC',
  facebook: 'https://www.facebook.com/africacryptoexchange',
  playStore: 'https://play.google.com/store/apps/details?id=com.app.afcrypto',
  appStore: '#'
}

export const companyAddress = '1201 North Orange Street, Suite 502, Wilmington, DE 19801'

export const legalPages: Record<string, { title: string; updated?: string }> = {
  terms: { title: 'Terms of Use' },
  privacy: { title: 'Privacy Policy', updated: 'April 2026' },
  cookies: { title: 'Cookie Policy' },
  'aml-cft': { title: 'AML & CFT Policy' },
  'risk-disclosure': { title: 'Risk Disclosure' },
  'account-deletion': { title: 'Account Deletion Policy', updated: 'April 2026' }
}

export const legacyRedirects: Record<string, string> = {
  '/Home': '/',
  '/About.aspx': '/about',
  '/about.aspx': '/about',
  '/Product.aspx': '/about',
  '/FiatDeposit.aspx': EXCHANGE_URL,
  '/CoinsMarkets': '/markets',
  '/CoinsMarkets.aspx': '/markets',
  '/MarketDetail': EXCHANGE_URL,
  '/FutureTrade': EXCHANGE_URL,
  '/Convert.aspx': EXCHANGE_URL,
  '/Africa_Pay.aspx': EXCHANGE_URL,
  '/login': EXCHANGE_URL,
  '/register': EXCHANGE_URL,
  '/RequestaQuot': '/listing',
  '/RequestaQuot.aspx': '/listing',
  '/Support': '/support',
  '/Contact.aspx': '/contact',
  '/Become_Partner': '/partner',
  '/Fees.aspx': '/fees',
  '/telegram.aspx': 'https://t.me/africacryptoexchange',
  '/X.aspx': 'https://x.com/AfricaCryptoLLC',
  '/Facebook.aspx': 'https://www.facebook.com/africacryptoexchange',
  '/TermsandConditions.aspx': '/legal/terms',
  '/privacy.aspx': '/legal/privacy',
  '/cookies.aspx': '/legal/cookies',
  '/AML_CFT_Policy.aspx': '/legal/aml-cft',
  '/Risk_Discloser.aspx': '/legal/risk-disclosure',
  '/DeletationPolicy.aspx': '/legal/account-deletion'
}
export type Country = { name: string; code: string }

export const liveCountries: Country[] = [{ name: 'Kenya', code: 'ke' }]

export const targetedCountries: Country[] = [
  { name: 'Algeria', code: 'dz' },
  { name: 'Angola', code: 'ao' },
  { name: 'Benin', code: 'bj' },
  { name: 'Botswana', code: 'bw' },
  { name: 'Burkina Faso', code: 'bf' },
  { name: 'Cameroon', code: 'cm' },
  { name: 'Cape Verde', code: 'cv' },
  { name: 'Chad', code: 'td' },
  { name: 'Comoros', code: 'km' },
  { name: 'Djibouti', code: 'dj' },
  { name: 'Egypt', code: 'eg' },
  { name: 'Eritrea', code: 'er' },
  { name: 'Gabon', code: 'ga' },
  { name: 'Gambia', code: 'gm' },
  { name: 'Ghana', code: 'gh' },
  { name: 'Guinea', code: 'gn' },
  { name: 'Guinea-Bissau', code: 'gw' },
  { name: 'Liberia', code: 'lr' },
  { name: 'Mali', code: 'ml' },
  { name: 'Mauritius', code: 'mu' },
  { name: 'Morocco', code: 'ma' },
  { name: 'Mozambique', code: 'mz' },
  { name: 'Namibia', code: 'na' },
  { name: 'Niger', code: 'ne' },
  { name: 'Nigeria', code: 'ng' },
  { name: 'Rwanda', code: 'rw' },
  { name: 'Senegal', code: 'sn' },
  { name: 'Seychelles', code: 'sc' },
  { name: 'Sierra Leone', code: 'sl' },
  { name: 'Tanzania', code: 'tz' },
  { name: 'Togo', code: 'tg' },
  { name: 'Tunisia', code: 'tn' },
  { name: 'Uganda', code: 'ug' },
  { name: 'Zambia', code: 'zm' },
  { name: 'Zimbabwe', code: 'zw' }
]