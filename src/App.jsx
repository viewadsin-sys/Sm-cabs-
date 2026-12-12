import { Suspense, lazy } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingContact from './components/FloatingContact.jsx'
import { resolveRoute } from './routes.js'

// Keep one lazy component for each loader, so the page does not remount.
const lazyCache = new Map()
function lazyFor(loader) {
  if (!lazyCache.has(loader)) lazyCache.set(loader, lazy(loader))
  return lazyCache.get(loader)
}

export default function App({ path = '/' }) {
  const normalized = path.replace(/\/+$/, '') || '/'
  const { loader, props } = resolveRoute(normalized)
  const Page = lazyFor(loader)

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentPath={normalized} />
      <main id="top" className="flex-1">
        <Suspense fallback={null}>
          <Page {...props} />
        </Suspense>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
