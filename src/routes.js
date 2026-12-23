import { corporateAreaBySlug } from './data/corporateAreas.js'
import { localCabAreaBySlug } from './data/localCabAreas.js'
import { airportAreaBySlug } from './data/airportAreas.js'
import { vehiclePageByPath } from './data/vehiclePages.js'
import { vehicleLocationByPath } from './data/vehicleLocationPages.js'
import { blogPostBySlug } from './data/blogPosts.js'

// Each page loads only when its route opens, so the first load stays small.
const pageLoaders = {
  '/about': () => import('./pages/About.jsx'),
  '/services': () => import('./pages/Services.jsx'),
  '/destinations': () => import('./pages/Destinations.jsx'),
  '/destinations/telangana': () => import('./pages/TelanganaDestinationsPage.jsx'),
  '/destinations/andhra-pradesh': () => import('./pages/AndhraPradeshDestinationsPage.jsx'),
  '/destinations/karnataka': () => import('./pages/KarnatakaDestinationsPage.jsx'),
  '/destinations/tamil-nadu': () => import('./pages/TamilNaduDestinationsPage.jsx'),
  '/destinations/kerala': () => import('./pages/KeralaDestinationsPage.jsx'),
  '/destinations/goa': () => import('./pages/GoaDestinationsPage.jsx'),
  '/local-cab-services-hyderabad': () => import('./pages/LocalCabServices.jsx'),
  '/outstation-cabs-hyderabad': () => import('./pages/OutstationCabs.jsx'),
  '/cabs-to-hyderabad': () => import('./pages/CabsToHyderabad.jsx'),
  '/airport-cab-services-hyderabad': () => import('./pages/AirportCabs.jsx'),
  '/pilgrimage-tour-packages-hyderabad': () => import('./pages/PilgrimageTours.jsx'),
  '/holiday-packages-from-hyderabad': () => import('./pages/HolidayPackages.jsx'),
  '/corporate-cab-services-hyderabad': () => import('./pages/CorporateCabs.jsx'),
  '/contact-us': () => import('./pages/ContactUs.jsx'),
  '/blogs': () => import('./pages/BlogsPage.jsx'),
  '/one-way-cab-services-hyderabad': () => import('./pages/OneWayCabServicesPage.jsx'),
  '/round-trip-cab-services-hyderabad': () => import('./pages/RoundTripCabServicesPage.jsx'),
  '/multi-day-tour-packages-hyderabad': () => import('./pages/MultiDayTourPage.jsx'),
  '/hyderabad-to-srisailam-cab': () => import('./pages/SrisailamCab.jsx'),
  '/hyderabad-to-araku-cab': () => import('./pages/ArakuCab.jsx'),
  '/hyderabad-to-tirupati-cab': () => import('./pages/TirupatiCab.jsx'),
  '/hyderabad-to-srikalahasti-cab': () => import('./pages/SrikalahastiCab.jsx'),
  '/hyderabad-to-yadagirigutta-cab': () => import('./pages/YadagiriguttaCab.jsx'),
  '/hyderabad-to-basara-cab': () => import('./pages/BasaraCab.jsx'),
  '/hyderabad-to-bhadrachalam-cab': () => import('./pages/BhadrachalamCab.jsx'),
  '/hyderabad-to-jogulamba-cab': () => import('./pages/JogulambaCab.jsx'),
  '/hyderabad-to-annavaram-cab': () => import('./pages/AnnavaramCab.jsx'),
  '/hyderabad-to-mantralayam-cab': () => import('./pages/MantralayamCab.jsx'),
  '/hyderabad-to-vemulawada-cab': () => import('./pages/VemulawadaCab.jsx'),
  '/hyderabad-to-medaram-cab': () => import('./pages/MedaramCab.jsx'),
  '/hyderabad-to-udupi-cab': () => import('./pages/UdupiCab.jsx'),
  '/hyderabad-to-murudeshwara-cab': () => import('./pages/MurudeshwaraCab.jsx'),
  '/hyderabad-to-gokarna-cab': () => import('./pages/GokarnaCab.jsx'),
  '/hyderabad-to-karkala-cab': () => import('./pages/KarkalaCab.jsx'),
  '/hyderabad-to-kotilingeshwara-cab': () => import('./pages/KotilingeshwaraCab.jsx'),
  '/hyderabad-to-hampi-cab': () => import('./pages/HampiCab.jsx'),
  '/hyderabad-to-madurai-cab': () => import('./pages/MaduraiCab.jsx'),
  '/hyderabad-to-kanyakumari-cab': () => import('./pages/KanyakumariCab.jsx'),
  '/hyderabad-to-kanchipuram-cab': () => import('./pages/KanchipuramCab.jsx'),
  '/hyderabad-to-tiruvannamalai-cab': () => import('./pages/TiruvannamalaiCab.jsx'),
  '/hyderabad-to-kumbakonam-cab': () => import('./pages/KumbakonamCab.jsx'),
  '/hyderabad-to-kottayam-cab': () => import('./pages/KottayamCab.jsx'),
  '/hyderabad-to-thrissur-cab': () => import('./pages/ThrissurCab.jsx'),
  '/hyderabad-to-sabarimala-cab': () => import('./pages/SabarimalaCab.jsx'),
  '/hyderabad-to-ananthapadmanabha-cab': () => import('./pages/AnanthapadmanabhaCab.jsx'),
  '/hyderabad-to-thanjavur-cab': () => import('./pages/ThanjavurCab.jsx'),
  '/hyderabad-to-vijayawada-cab': () => import('./pages/VijayawadaCab.jsx'),
  '/hyderabad-to-visakhapatnam-cab': () => import('./pages/VisakhapatnamCab.jsx'),
  '/hyderabad-to-goa-cab': () => import('./pages/GoaCab.jsx'),
  '/hyderabad-to-ooty-cab': () => import('./pages/OotyCab.jsx'),
  '/hyderabad-to-coorg-cab': () => import('./pages/CoorgCab.jsx'),
  '/hyderabad-to-kodaikanal-cab': () => import('./pages/KodaikanalCab.jsx'),
  '/hyderabad-to-munnar-cab': () => import('./pages/MunnarCab.jsx'),
  '/vijayawada-to-hyderabad-cab': () => import('./pages/VijayawadaToHyderabadCab.jsx'),
  '/tirupati-to-hyderabad-cab': () => import('./pages/TirupatiToHyderabadCab.jsx'),
  '/warangal-to-hyderabad-cab': () => import('./pages/WarangalToHyderabadCab.jsx'),
  '/srisailam-to-hyderabad-cab': () => import('./pages/SrisailamToHyderabadCab.jsx'),
  '/mancherial-to-hyderabad-cab': () => import('./pages/MancherialToHyderabadCab.jsx'),
  '/rajahmundry-to-hyderabad-cab': () => import('./pages/RajahmundryToHyderabadCab.jsx'),
  '/bangalore-to-hyderabad-cab': () => import('./pages/BangaloreToHyderabadCab.jsx'),
  '/kurnool-to-hyderabad-cab': () => import('./pages/KurnoolToHyderabadCab.jsx'),
  '/khammam-to-hyderabad-cab': () => import('./pages/KhammamToHyderabadCab.jsx'),
  '/hyderabad-to-warangal-cab': () => import('./pages/HyderabadToWarangalCab.jsx'),
  '/hyderabad-to-rajahmundry-cab': () => import('./pages/HyderabadToRajahmundryCab.jsx'),
  '/hyderabad-to-bangalore-cab': () => import('./pages/HyderabadToBangaloreCab.jsx'),
  '/hyderabad-to-kurnool-cab': () => import('./pages/HyderabadToKurnoolCab.jsx'),
  '/hyderabad-to-khammam-cab': () => import('./pages/HyderabadToKhammamCab.jsx'),
  '/hyderabad-to-mancherial-cab': () => import('./pages/HyderabadToMancherialCab.jsx'),
  '/hyderabad-to-yaganti-cab': () => import('./pages/HyderabadToYagantiCab.jsx'),
  '/hyderabad-sightseeing-cab': () => import('./pages/HyderabadSightseeingCab.jsx'),
  '/hyderabad-to-vikarabad-cab': () => import('./pages/HyderabadToVikarabadCab.jsx'),
}

const blogPostLoader = () => import('./pages/BlogPostPage.jsx')

const areaLoaders = {
  corporate: () => import('./pages/CorporateArea.jsx'),
  local: () => import('./pages/LocalCabArea.jsx'),
  airport: () => import('./pages/AirportArea.jsx'),
  vehicle: () => import('./pages/VehiclePage.jsx'),
}

// The home page is part of the first load, so it keeps a direct import.
export const homeLoader = () => import('./pages/Home.jsx')

// Any address that is not in the list above opens the 404 page.
const notFoundLoader = () => import('./pages/NotFound.jsx')

export function resolveRoute(path = '/') {
  const normalized = path.replace(/\/+$/, '') || '/'
  const corporatePrefix = '/corporate-cab-services-hyderabad/'
  const localPrefix = '/local-cab-services-hyderabad/'
  const airportPrefix = '/airport-cab-services-hyderabad/'

  if (normalized.startsWith(corporatePrefix)) {
    const area = corporateAreaBySlug[normalized.slice(corporatePrefix.length)]
    if (area) return { loader: areaLoaders.corporate, props: { area } }
  }
  if (normalized.startsWith(localPrefix)) {
    const area = localCabAreaBySlug[normalized.slice(localPrefix.length)]
    if (area) return { loader: areaLoaders.local, props: { area } }
  }
  if (normalized.startsWith(airportPrefix)) {
    const area = airportAreaBySlug[normalized.slice(airportPrefix.length)]
    if (area) return { loader: areaLoaders.airport, props: { area } }
  }

  const vehicleLocation = vehicleLocationByPath[normalized]
  if (vehicleLocation) return { loader: areaLoaders.vehicle, props: { vehicle: vehicleLocation } }

  const vehicle = vehiclePageByPath[normalized]
  if (vehicle) return { loader: areaLoaders.vehicle, props: { vehicle } }

  const blogPrefix = '/blogs/'
  if (normalized.startsWith(blogPrefix)) {
    const post = blogPostBySlug[normalized.slice(blogPrefix.length)]
    if (post) return { loader: blogPostLoader, props: { post } }
  }

  const loader = normalized === '/' ? homeLoader : pageLoaders[normalized] || notFoundLoader
  return { loader, props: {} }
}

// The prerender step renders every page in one process, so load all page code first.
export function preloadRoutes() {
  const loaders = new Set([
    homeLoader,
    notFoundLoader,
    blogPostLoader,
    ...Object.values(pageLoaders),
    ...Object.values(areaLoaders),
  ])
  return Promise.all([...loaders].map((load) => load()))
}
