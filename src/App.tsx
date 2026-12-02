import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ComingSoon from './pages/ComingSoon'
import About from './pages/About'
import Support from './pages/Support'
import Markets from './pages/Markets'
import Fees from './pages/Fees'
import FormPage from './pages/FormPage'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import { legacyRedirects } from './data/site'


function ExternalRedirect({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url)
  }, [url])
  return null
}

function LegacyOrNotFound() {
  const { pathname } = useLocation()
  const key = Object.keys(legacyRedirects).find((k) => k.toLowerCase() === pathname.toLowerCase())
  const target = key ? legacyRedirects[key] : undefined
  if (!target) return <NotFound />
  if (target.startsWith('http')) return <ExternalRedirect url={target} />
  return <Navigate to={target} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="fees" element={<Fees />} />
        <Route path="markets" element={<Markets />} />
        <Route path="about" element={<About />} />
        <Route path="support" element={<Support />} />
        <Route path="x" element={<ComingSoon title="Follow us on X" subtitle="Our official X account is coming soon. Get the latest news, listings and updates from Africa Crypto." />} />
        <Route path="facebook" element={<ComingSoon title="Facebook Community" subtitle="Our official Facebook page is coming soon. Connect with the Africa Crypto community across the continent." />} />
        <Route
          path="contact"
          element={
            <FormPage
              title="Contact us"
              subtitle="Questions about your account, trading or payments? Our team is here to help."
              submitLabel="Send message"
              fields={[
                { name: 'name', label: 'Full name', placeholder: 'Your name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                { name: 'subject', label: 'Subject', placeholder: 'How can we help?', full: true },
                { name: 'message', label: 'Message', placeholder: 'Tell us more…', textarea: true }
              ]}
              aside={[
                { title: 'Support Center', text: 'Most answers are in our help guides, available 24/7.' },
                { title: 'Office', text: '1201 North Orange Street, Suite 502, Wilmington, DE 19801' }
              ]}
            />
          }
        />
        <Route
          path="partner"
          element={
            <FormPage
              title="Become a partner"
              subtitle="Exchanges, fintechs, merchants and projects: let's grow Africa's crypto economy together."
              submitLabel="Submit inquiry"
              fields={[
                { name: 'company', label: 'Company name', placeholder: 'Company Ltd' },
                { name: 'website', label: 'Website', type: 'url', placeholder: 'https://' },
                { name: 'name', label: 'Contact person', placeholder: 'Full name' },
                { name: 'email', label: 'Work email', type: 'email', placeholder: 'you@company.com' },
                { name: 'details', label: 'Partnership proposal', placeholder: 'What would you like to build together?', textarea: true }
              ]}
              aside={[
                { title: 'Payment partners', text: 'Mobile money, banks and on/off-ramp providers.' },
                { title: 'Merchants', text: 'Accept crypto at 0% commission with Africa Pay.' }
              ]}
            />
          }
        />
        <Route
          path="listing"
          element={
            <FormPage
              title="Coin listing request"
              subtitle="Want your token listed on Africa Crypto? Tell us about your project."
              submitLabel="Request listing"
              fields={[
                { name: 'project', label: 'Project name', placeholder: 'Token name' },
                { name: 'symbol', label: 'Ticker symbol', placeholder: 'e.g. ABC' },
                { name: 'contract', label: 'Contract address', placeholder: '0x…', full: true },
                { name: 'email', label: 'Contact email', type: 'email', placeholder: 'team@project.io' },
                { name: 'website', label: 'Website', type: 'url', placeholder: 'https://' },
                { name: 'about', label: 'About the project', placeholder: 'Use case, community, audits…', textarea: true }
              ]}
              aside={[
                { title: 'Review process', text: 'Every listing goes through technical, legal and liquidity review.' },
                { title: 'Timeline', text: 'Our listing team usually responds within 5 business days.' }
              ]}
            />
          }
        />
        <Route path="legal/:slug" element={<Legal />} />
        <Route path="*" element={<LegacyOrNotFound />} />
      </Route>
    </Routes>
  )
}