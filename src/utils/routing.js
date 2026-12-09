import {
  attractions,
  destinations,
  routes,
  states,
  attractionPath,
  destinationPath,
  destinationsByState,
  getAttraction,
  getDestination,
  getDestinationBySlug,
  getState,
  statePath,
} from '../data'
import { categories } from '../data/categories'
import { buildSeo } from './seo'

const CTA = 'Enquire about cab travel with SM Cabs and Tours on WhatsApp.'

function shorten(text, max = 150) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : max).trim()}…`
}

const homeCrumb = { label: 'Home', to: '/' }

const staticPages = {
  '/': {
    title: 'Cab Services in South India | SM Cabs and Tours',
    description:
      'Cab services for temple darshan, pilgrimage circuits and outstation travel across Andhra Pradesh, Telangana, Karnataka, Tamil Nadu and Kerala. Enquire on WhatsApp.',
    h1: 'South India travel, planned around your journey',
    breadcrumbs: [homeCrumb],
    focusKeyword: 'South India cab service',
    secondaryKeywords: [
      'temple darshan cabs',
      'pilgrimage tours South India',
      'outstation cabs from Hyderabad',
      'South India travel with driver',
      'cab booking for temple trips',
    ],
  },
  '/about': {
    title: 'About SM Cabs and Tours | Cab Services in South India',
    description:
      'SM Cabs and Tours arranges cabs, pilgrimage tours and outstation travel across South India, with destination guides covering every stop on the route.',
    breadcrumbs: [homeCrumb, { label: 'About', to: '/about' }],
    focusKeyword: 'pilgrimage cab specialists',
    secondaryKeywords: [
      'about SM Cabs and Tours',
      'South India travel planners',
      'temple tour cab operator',
      'outstation cab service Hyderabad',
    ],
  },
  '/destinations': {
    title: 'Destination Guides | Cab Services in South India',
    description:
      'Browse every state, city and sightseeing location covered by SM Cabs and Tours, from Tirumala and Srisailam to Hampi, Madurai and Sabarimala.',
    breadcrumbs: [homeCrumb, { label: 'Destinations', to: '/destinations' }],
    focusKeyword: 'South India destinations',
    secondaryKeywords: [
      'South India travel guide',
      'temples in South India',
      'South India sightseeing places',
      'South India pilgrimage destinations',
      'places to visit in South India',
    ],
  },
  '/routes': {
    title: 'Cab Services in Hyderabad | Outstation Routes',
    description:
      'Outstation routes from Hyderabad and back, including Vijayawada, Warangal, Tirupati, Srisailam, Bangalore, Kurnool, Khammam, Mancherial and Rajahmundry.',
    breadcrumbs: [homeCrumb, { label: 'Outstation Routes', to: '/routes' }],
    focusKeyword: 'outstation cab routes from Hyderabad',
    secondaryKeywords: [
      'Hyderabad outstation cab',
      'one way cab from Hyderabad',
      'round trip cab from Hyderabad',
      'Hyderabad outstation taxi',
      'cab routes from Hyderabad',
    ],
  },
  '/contact': {
    title: 'Contact Us | Cab Services in South India',
    description:
      'Send your travel dates, pickup point and destination on WhatsApp and the SM Cabs and Tours team will reply with available travel options.',
    breadcrumbs: [homeCrumb, { label: 'Contact', to: '/contact' }],
    focusKeyword: 'contact SM Cabs and Tours',
    secondaryKeywords: [
      'cab booking enquiry WhatsApp',
      'book a cab on WhatsApp',
      'SM Cabs and Tours phone number',
      'cab enquiry Hyderabad',
    ],
  },
}

function stateSeo(state) {
  return buildSeo({
    title: `Cab Services in ${state.name} | SM Cabs and Tours`,
    description: shorten(
      `${state.intro} Explore every ${state.name} destination and sightseeing page on SM Cabs and Tours.`,
    ),
    path: statePath(state),
    image: '/images/temple-gopuram.jpg',
    breadcrumbs: [
      homeCrumb,
      { label: 'Destinations', to: '/destinations' },
      { label: state.name, to: statePath(state) },
    ],
    faqs: state.faqs,
    focusKeyword: `Cab services in ${state.name}`,
    secondaryKeywords: [
      `${state.name} travel guide`,
      `${state.name} temples`,
      `${state.name} pilgrimage tours`,
      `${state.name} cab service`,
      `places to visit in ${state.name}`,
      `${state.name} sightseeing`,
    ],
    place: {
      type: 'TouristDestination',
      name: state.name,
      description: state.tagline,
      containedIn: 'India',
    },
  })
}

function destinationSeo(destination) {
  const state = getState(destination.state)
  const path = destinationPath(destination)
  return buildSeo({
    title: `Cab Services in ${destination.name} | SM Cabs and Tours`,
    description: shorten(`${destination.intro} ${CTA}`),
    path,
    image: '/images/temple-gopuram.jpg',
    breadcrumbs: [
      homeCrumb,
      { label: 'Destinations', to: '/destinations' },
      { label: state.name, to: statePath(state) },
      { label: destination.name, to: path },
    ],
    faqs: destination.faqs,
    focusKeyword: `Cab services in ${destination.name}`,
    secondaryKeywords: [
      `${destination.name} travel guide`,
      `${destination.name} temple`,
      `${destination.name} cab service`,
      `how to reach ${destination.name}`,
      `places to see in ${destination.name}`,
      `${destination.name} ${state.name}`,
    ],
    place: {
      type: 'TouristDestination',
      name: destination.name,
      description: destination.intro,
      containedIn: state.name,
      addressLocality: destination.name,
      addressRegion: state.name,
    },
  })
}

function attractionSeo(attraction) {
  const destination = getDestinationBySlug(attraction.parent)
  const state = getState(destination.state)
  const path = attractionPath(attraction)
  const categoryLabel = categories[attraction.category]?.label || 'Sightseeing'
  const sameNameElsewhere = attractions.some(
    (item) =>
      item.slug !== attraction.slug &&
      item.name.toLowerCase() === attraction.name.toLowerCase(),
  )
  const place = sameNameElsewhere ? `${attraction.name}, ${destination.name}` : attraction.name
  const title = `Cab Services in ${place} | SM Cabs and Tours`

  return buildSeo({
    title,
    description: shorten(`${attraction.intro} ${CTA}`),
    path,
    image: '/images/temple-corridor.jpg',
    breadcrumbs: [
      homeCrumb,
      { label: 'Destinations', to: '/destinations' },
      { label: state.name, to: statePath(state) },
      { label: destination.name, to: destinationPath(destination) },
      { label: attraction.name, to: path },
    ],
    faqs: attraction.faqs,
    focusKeyword: `Cab services in ${attraction.name}`,
    secondaryKeywords: [
      `${attraction.name} ${destination.name}`,
      `${attraction.name} sightseeing`,
      `${attraction.name} travel guide`,
      `${categoryLabel} in ${destination.name}`,
      `visit ${attraction.name}`,
      `${destination.name} ${state.name}`,
    ],
    place: {
      type: 'TouristAttraction',
      name: attraction.name,
      description: attraction.intro,
      containedIn: destination.name,
      addressLocality: destination.name,
      addressRegion: state.name,
    },
  })
}

function routeSeo(route) {
  const path = `/routes/${route.slug}`
  return buildSeo({
    title: `Cab Services in ${route.to} from ${route.from} | SM Cabs and Tours`,
    description: shorten(`${route.intro} ${CTA}`),
    path,
    image: '/images/hero-highway.jpg',
    breadcrumbs: [
      homeCrumb,
      { label: 'Outstation Routes', to: '/routes' },
      { label: route.title, to: path },
    ],
    faqs: route.faqs,
    focusKeyword: `Cab services in ${route.to} from ${route.from}`,
    secondaryKeywords: [
      `${route.title} cab`,
      `${route.title} taxi`,
      `${route.title} cab booking`,
      `${route.title} outstation cab`,
      `${route.from} to ${route.to} cab`,
      `${route.title} one way cab`,
    ],
    place: {
      type: 'TouristTrip',
      name: route.title,
      description: route.summary,
      containedIn: 'South India',
    },
  })
}

export function normalizePath(pathname = '/') {
  if (!pathname) return '/'
  const trimmed = pathname.split('?')[0].split('#')[0]
  if (trimmed.length > 1 && trimmed.endsWith('/')) return trimmed.slice(0, -1)
  return trimmed
}

export function seoForPath(pathname) {
  const path = normalizePath(pathname)
  if (staticPages[path]) {
    const page = staticPages[path]
    return buildSeo({
      title: page.title,
      description: page.description,
      path,
      image: '/images/hero-highway.jpg',
      breadcrumbs: page.breadcrumbs,
      focusKeyword: page.focusKeyword,
      secondaryKeywords: page.secondaryKeywords,
    })
  }

  const segments = path.split('/').filter(Boolean)

  if (segments[0] === 'destinations') {
    if (segments.length === 2) {
      const state = getState(segments[1])
      if (state) return stateSeo(state)
    }
    if (segments.length === 3) {
      const destination = getDestination(segments[1], segments[2])
      if (destination) return destinationSeo(destination)
    }
    if (segments.length === 4) {
      const attraction = getAttraction(segments[3])
      if (attraction) {
        const destination = getDestinationBySlug(attraction.parent)
        if (destination && destination.state === segments[1] && destination.slug === segments[2]) {
          return attractionSeo(attraction)
        }
      }
    }
  }

  if (segments[0] === 'routes' && segments.length === 2) {
    const route = routes.find((item) => item.slug === segments[1])
    if (route) return routeSeo(route)
  }

  return buildSeo({
    title: 'Page Not Found | SM Cabs and Tours',
    description:
      'The page you requested is not part of the SM Cabs and Tours destination directory. Browse all destinations and sightseeing guides instead.',
    path,
    image: '/images/hero-highway.jpg',
    breadcrumbs: [homeCrumb],
    focusKeyword: 'South India destinations',
    secondaryKeywords: [
      'South India travel guide',
      'temples in South India',
      'South India sightseeing places',
      'South India pilgrimage destinations',
    ],
  })
}

/** Every public URL the site generates, used for prerendering and the sitemap. */
export function allPaths() {
  const paths = ['/', '/about', '/destinations', '/routes', '/contact']
  states.forEach((state) => paths.push(statePath(state)))
  destinations.forEach((destination) => {
    paths.push(destinationPath(destination))
  })
  attractions.forEach((attraction) => {
    paths.push(attractionPath(attraction))
  })
  routes.forEach((route) => paths.push(`/routes/${route.slug}`))
  return paths
}

export function sitemapEntries() {
  const today = new Date().toISOString().slice(0, 10)
  const priorityFor = (path) => {
    if (path === '/') return '1.0'
    if (path === '/destinations') return '0.9'
    const segments = path.split('/').filter(Boolean)
    if (segments[0] === 'destinations' && segments.length === 2) return '0.8'
    if (segments[0] === 'destinations' && segments.length === 3) return '0.7'
    if (segments[0] === 'destinations' && segments.length === 4) return '0.6'
    if (segments[0] === 'routes') return '0.6'
    return '0.5'
  }

  return allPaths().map((path) => ({
    path,
    lastmod: today,
    changefreq: path.startsWith('/destinations') ? 'monthly' : 'weekly',
    priority: priorityFor(path),
  }))
}

/** Data for the page inventory document, grouped by state. */
export function pageInventory() {
  return states.map((state) => ({
    state,
    destinations: destinationsByState(state.slug).map((destination) => ({
      destination,
      path: destinationPath(destination),
      attractions: attractions
        .filter((attraction) => attraction.parent === destination.slug)
        .map((attraction) => ({ name: attraction.name, path: attractionPath(attraction) })),
    })),
  }))
}

export { getAttraction }
