import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingContact from './components/FloatingContact.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Destinations from './pages/Destinations.jsx'
import TelanganaDestinationsPage from './pages/TelanganaDestinationsPage.jsx'
import AndhraPradeshDestinationsPage from './pages/AndhraPradeshDestinationsPage.jsx'
import KarnatakaDestinationsPage from './pages/KarnatakaDestinationsPage.jsx'
import TamilNaduDestinationsPage from './pages/TamilNaduDestinationsPage.jsx'
import KeralaDestinationsPage from './pages/KeralaDestinationsPage.jsx'
import GoaDestinationsPage from './pages/GoaDestinationsPage.jsx'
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
import JogulambaCab from './pages/JogulambaCab.jsx'
import AnnavaramCab from './pages/AnnavaramCab.jsx'
import MantralayamCab from './pages/MantralayamCab.jsx'
import VemulawadaCab from './pages/VemulawadaCab.jsx'
import MedaramCab from './pages/MedaramCab.jsx'
import UdupiCab from './pages/UdupiCab.jsx'
import MurudeshwaraCab from './pages/MurudeshwaraCab.jsx'
import GokarnaCab from './pages/GokarnaCab.jsx'
import KarkalaCab from './pages/KarkalaCab.jsx'
import KotilingeshwaraCab from './pages/KotilingeshwaraCab.jsx'
import HampiCab from './pages/HampiCab.jsx'
import MaduraiCab from './pages/MaduraiCab.jsx'
import KanyakumariCab from './pages/KanyakumariCab.jsx'
import KanchipuramCab from './pages/KanchipuramCab.jsx'
import TiruvannamalaiCab from './pages/TiruvannamalaiCab.jsx'
import KumbakonamCab from './pages/KumbakonamCab.jsx'
import KottayamCab from './pages/KottayamCab.jsx'
import ThrissurCab from './pages/ThrissurCab.jsx'
import SabarimalaCab from './pages/SabarimalaCab.jsx'
import AnanthapadmanabhaCab from './pages/AnanthapadmanabhaCab.jsx'
import ThanjavurCab from './pages/ThanjavurCab.jsx'
import VijayawadaCab from './pages/VijayawadaCab.jsx'
import VisakhapatnamCab from './pages/VisakhapatnamCab.jsx'
import GoaCab from './pages/GoaCab.jsx'
import OotyCab from './pages/OotyCab.jsx'
import CoorgCab from './pages/CoorgCab.jsx'
import KodaikanalCab from './pages/KodaikanalCab.jsx'
import MunnarCab from './pages/MunnarCab.jsx'
import VijayawadaToHyderabadCab from './pages/VijayawadaToHyderabadCab.jsx'
import TirupatiToHyderabadCab from './pages/TirupatiToHyderabadCab.jsx'
import WarangalToHyderabadCab from './pages/WarangalToHyderabadCab.jsx'
import SrisailamToHyderabadCab from './pages/SrisailamToHyderabadCab.jsx'
import MancherialToHyderabadCab from './pages/MancherialToHyderabadCab.jsx'
import RajahmundryToHyderabadCab from './pages/RajahmundryToHyderabadCab.jsx'
import BangaloreToHyderabadCab from './pages/BangaloreToHyderabadCab.jsx'
import KurnoolToHyderabadCab from './pages/KurnoolToHyderabadCab.jsx'
import KhammamToHyderabadCab from './pages/KhammamToHyderabadCab.jsx'
import HyderabadToWarangalCab from './pages/HyderabadToWarangalCab.jsx'
import HyderabadToRajahmundryCab from './pages/HyderabadToRajahmundryCab.jsx'
import HyderabadToBangaloreCab from './pages/HyderabadToBangaloreCab.jsx'
import HyderabadToKurnoolCab from './pages/HyderabadToKurnoolCab.jsx'
import HyderabadToKhammamCab from './pages/HyderabadToKhammamCab.jsx'
import HyderabadToMancherialCab from './pages/HyderabadToMancherialCab.jsx'
import HyderabadToYagantiCab from './pages/HyderabadToYagantiCab.jsx'
import HyderabadSightseeingCab from './pages/HyderabadSightseeingCab.jsx'
import HyderabadToVikarabadCab from './pages/HyderabadToVikarabadCab.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import {
  oneWayService,
  roundTripService,
  multiDayService,
} from './data/servicePages.js'
import { corporateAreaBySlug } from './data/corporateAreas.js'
import { localCabAreaBySlug } from './data/localCabAreas.js'
import { airportAreaBySlug } from './data/airportAreas.js'

const OneWayCabServicesPage = () => <ServiceDetailPage service={oneWayService} />
const RoundTripCabServicesPage = () => <ServiceDetailPage service={roundTripService} />
const MultiDayTourPage = () => <ServiceDetailPage service={multiDayService} />

const pageForPath = (path) => {
  if (path === '/about') return About
  if (path === '/services') return Services
  if (path === '/destinations') return Destinations
  if (path === '/destinations/telangana') return TelanganaDestinationsPage
  if (path === '/destinations/andhra-pradesh') return AndhraPradeshDestinationsPage
  if (path === '/destinations/karnataka') return KarnatakaDestinationsPage
  if (path === '/destinations/tamil-nadu') return TamilNaduDestinationsPage
  if (path === '/destinations/kerala') return KeralaDestinationsPage
  if (path === '/destinations/goa') return GoaDestinationsPage
  if (path === '/hyderabad-to-srisailam-cab') return SrisailamCab
  if (path === '/hyderabad-to-araku-cab') return ArakuCab
  if (path === '/hyderabad-to-tirupati-cab') return TirupatiCab
  if (path === '/hyderabad-to-srikalahasti-cab') return SrikalahastiCab
  if (path === '/hyderabad-to-yadagirigutta-cab') return YadagiriguttaCab
  if (path === '/hyderabad-to-basara-cab') return BasaraCab
  if (path === '/hyderabad-to-bhadrachalam-cab') return BhadrachalamCab
  if (path === '/hyderabad-to-jogulamba-cab') return JogulambaCab
  if (path === '/hyderabad-to-annavaram-cab') return AnnavaramCab
  if (path === '/hyderabad-to-mantralayam-cab') return MantralayamCab
  if (path === '/hyderabad-to-vemulawada-cab') return VemulawadaCab
  if (path === '/hyderabad-to-medaram-cab') return MedaramCab
  if (path === '/hyderabad-to-udupi-cab') return UdupiCab
  if (path === '/hyderabad-to-murudeshwara-cab') return MurudeshwaraCab
  if (path === '/hyderabad-to-gokarna-cab') return GokarnaCab
  if (path === '/hyderabad-to-karkala-cab') return KarkalaCab
  if (path === '/hyderabad-to-kotilingeshwara-cab') return KotilingeshwaraCab
  if (path === '/hyderabad-to-hampi-cab') return HampiCab
  if (path === '/hyderabad-to-madurai-cab') return MaduraiCab
  if (path === '/hyderabad-to-kanyakumari-cab') return KanyakumariCab
  if (path === '/hyderabad-to-kanchipuram-cab') return KanchipuramCab
  if (path === '/hyderabad-to-tiruvannamalai-cab') return TiruvannamalaiCab
  if (path === '/hyderabad-to-kumbakonam-cab') return KumbakonamCab
  if (path === '/hyderabad-to-kottayam-cab') return KottayamCab
  if (path === '/hyderabad-to-thrissur-cab') return ThrissurCab
  if (path === '/hyderabad-to-sabarimala-cab') return SabarimalaCab
  if (path === '/hyderabad-to-ananthapadmanabha-cab') return AnanthapadmanabhaCab
  if (path === '/hyderabad-to-thanjavur-cab') return ThanjavurCab
  if (path === '/hyderabad-to-vijayawada-cab') return VijayawadaCab
  if (path === '/hyderabad-to-visakhapatnam-cab') return VisakhapatnamCab
  if (path === '/hyderabad-to-goa-cab') return GoaCab
  if (path === '/hyderabad-to-ooty-cab') return OotyCab
  if (path === '/hyderabad-to-coorg-cab') return CoorgCab
  if (path === '/hyderabad-to-kodaikanal-cab') return KodaikanalCab
  if (path === '/hyderabad-to-munnar-cab') return MunnarCab
  if (path === '/vijayawada-to-hyderabad-cab') return VijayawadaToHyderabadCab
  if (path === '/tirupati-to-hyderabad-cab') return TirupatiToHyderabadCab
  if (path === '/warangal-to-hyderabad-cab') return WarangalToHyderabadCab
  if (path === '/srisailam-to-hyderabad-cab') return SrisailamToHyderabadCab
  if (path === '/mancherial-to-hyderabad-cab') return MancherialToHyderabadCab
  if (path === '/rajahmundry-to-hyderabad-cab') return RajahmundryToHyderabadCab
  if (path === '/bangalore-to-hyderabad-cab') return BangaloreToHyderabadCab
  if (path === '/kurnool-to-hyderabad-cab') return KurnoolToHyderabadCab
  if (path === '/khammam-to-hyderabad-cab') return KhammamToHyderabadCab
  if (path === '/hyderabad-to-warangal-cab') return HyderabadToWarangalCab
  if (path === '/hyderabad-to-rajahmundry-cab') return HyderabadToRajahmundryCab
  if (path === '/hyderabad-to-bangalore-cab') return HyderabadToBangaloreCab
  if (path === '/hyderabad-to-kurnool-cab') return HyderabadToKurnoolCab
  if (path === '/hyderabad-to-khammam-cab') return HyderabadToKhammamCab
  if (path === '/hyderabad-to-mancherial-cab') return HyderabadToMancherialCab
  if (path === '/hyderabad-to-yaganti-cab') return HyderabadToYagantiCab
  if (path === '/hyderabad-sightseeing-cab') return HyderabadSightseeingCab
  if (path === '/hyderabad-to-vikarabad-cab') return HyderabadToVikarabadCab
  if (path === '/local-cab-services-hyderabad') return LocalCabServices
  if (path === '/outstation-cabs-hyderabad') return OutstationCabs
  if (path === '/airport-cab-services-hyderabad') return AirportCabs
  if (path === '/pilgrimage-tour-packages-hyderabad') return PilgrimageTours
  if (path === '/holiday-packages-from-hyderabad') return HolidayPackages
  if (path === '/corporate-cab-services-hyderabad') return CorporateCabs
  if (path === '/contact-us') return ContactUs
  if (path === '/one-way-cab-services-hyderabad') return OneWayCabServicesPage
  if (path === '/round-trip-cab-services-hyderabad') return RoundTripCabServicesPage
  if (path === '/multi-day-tour-packages-hyderabad') return MultiDayTourPage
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
