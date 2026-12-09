import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingContact from './components/FloatingContact.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Destinations from './pages/Destinations.jsx'
import LocalCabServices from './pages/LocalCabServices.jsx'
import OutstationCabs from './pages/OutstationCabs.jsx'
import AirportCabs from './pages/AirportCabs.jsx'
import PilgrimageTours from './pages/PilgrimageTours.jsx'
import HolidayPackages from './pages/HolidayPackages.jsx'
import CorporateCabs from './pages/CorporateCabs.jsx'
import ContactUs from './pages/ContactUs.jsx'
import CorporateArea from './pages/CorporateArea.jsx'
import LocalCabArea from './pages/LocalCabArea.jsx'
import AirportArea from './pages/AirportArea.jsx'
import SrisailamCab from './pages/SrisailamCab.jsx'
import ArakuCab from './pages/ArakuCab.jsx'
import TirupatiCab from './pages/TirupatiCab.jsx'
import SrikalahastiCab from './pages/SrikalahastiCab.jsx'
import YadagiriguttaCab from './pages/YadagiriguttaCab.jsx'
import BasaraCab from './pages/BasaraCab.jsx'
import BhadrachalamCab from './pages/BhadrachalamCab.jsx'
import AnnavaramCab from './pages/AnnavaramCab.jsx'
import MantralayamCab from './pages/MantralayamCab.jsx'
import VemulawadaCab from './pages/VemulawadaCab.jsx'
import MedaramCab from './pages/MedaramCab.jsx'
import VijayawadaCab from './pages/VijayawadaCab.jsx'
import VisakhapatnamCab from './pages/VisakhapatnamCab.jsx'
import GoaCab from './pages/GoaCab.jsx'
import { corporateAreaBySlug } from './data/corporateAreas.js'
import { localCabAreaBySlug } from './data/localCabAreas.js'
import { airportAreaBySlug } from './data/airportAreas.js'

const pageForPath = (path) => {
  if (path === '/about') return About
  if (path === '/services') return Services
  if (path === '/destinations') return Destinations
  if (path === '/hyderabad-to-srisailam-cab') return SrisailamCab
  if (path === '/hyderabad-to-araku-cab') return ArakuCab
  if (path === '/hyderabad-to-tirupati-cab') return TirupatiCab
  if (path === '/hyderabad-to-srikalahasti-cab') return SrikalahastiCab
  if (path === '/hyderabad-to-yadagirigutta-cab') return YadagiriguttaCab
  if (path === '/hyderabad-to-basara-cab') return BasaraCab
  if (path === '/hyderabad-to-bhadrachalam-cab') return BhadrachalamCab
  if (path === '/hyderabad-to-annavaram-cab') return AnnavaramCab
  if (path === '/hyderabad-to-mantralayam-cab') return MantralayamCab
  if (path === '/hyderabad-to-vemulawada-cab') return VemulawadaCab
  if (path === '/hyderabad-to-medaram-cab') return MedaramCab
  if (path === '/hyderabad-to-vijayawada-cab') return VijayawadaCab
  if (path === '/hyderabad-to-visakhapatnam-cab') return VisakhapatnamCab
  if (path === '/hyderabad-to-goa-cab') return GoaCab
  if (path === '/local-cab-services-hyderabad') return LocalCabServices
  if (path === '/outstation-cabs-hyderabad') return OutstationCabs
  if (path === '/airport-cab-services-hyderabad') return AirportCabs
  if (path === '/pilgrimage-tour-packages-hyderabad') return PilgrimageTours
  if (path === '/holiday-packages-from-hyderabad') return HolidayPackages
  if (path === '/corporate-cab-services-hyderabad') return CorporateCabs
  if (path === '/contact-us') return ContactUs
  return Home
}

export default function App({ path = '/' }) {
  const normalized = path.replace(/\/+$/, '') || '/'
  const corporatePrefix = '/corporate-cab-services-hyderabad/'
  const localPrefix = '/local-cab-services-hyderabad/'
  const airportPrefix = '/airport-cab-services-hyderabad/'
  const corporateArea = normalized.startsWith(corporatePrefix)
    ? corporateAreaBySlug[normalized.slice(corporatePrefix.length)]
    : null
  const localArea = normalized.startsWith(localPrefix)
    ? localCabAreaBySlug[normalized.slice(localPrefix.length)]
    : null
  const airportArea = normalized.startsWith(airportPrefix)
    ? airportAreaBySlug[normalized.slice(airportPrefix.length)]
    : null
  const Page = pageForPath(normalized)

  return (
    <div className="flex min-h-screen flex-col">
      <Header currentPath={normalized} />
      <main id="top" className="flex-1">
        {corporateArea ? (
          <CorporateArea area={corporateArea} />
        ) : localArea ? (
          <LocalCabArea area={localArea} />
        ) : airportArea ? (
          <AirportArea area={airportArea} />
        ) : (
          <Page />
        )}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}
