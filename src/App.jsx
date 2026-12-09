import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingContact from './components/FloatingContact'
import SeoManager from './components/SeoManager'
import Home from './pages/Home'
import About from './pages/About'
import Destinations from './pages/Destinations'
import StatePage from './pages/StatePage'
import DestinationPage from './pages/DestinationPage'
import AttractionPage from './pages/AttractionPage'
import RoutesIndex from './pages/RoutesIndex'
import RoutePage from './pages/RoutePage'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <SeoManager />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:stateSlug" element={<StatePage />} />
          <Route path="/destinations/:stateSlug/:destinationSlug" element={<DestinationPage />} />
          <Route path="/destinations/:stateSlug/:destinationSlug/:attractionSlug" element={<AttractionPage />} />
          <Route path="/routes" element={<RoutesIndex />} />
          <Route path="/routes/:routeSlug" element={<RoutePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
