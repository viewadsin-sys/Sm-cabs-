import { states, getState } from './states'
import { andhraPradeshDestinations } from './destinations/andhra-pradesh'
import { telanganaDestinations } from './destinations/telangana'
import { karnatakaDestinations } from './destinations/karnataka'
import { tamilNaduDestinations } from './destinations/tamil-nadu'
import { keralaDestinations } from './destinations/kerala'
import { routes } from './routes'

import { tirupatiAttractions } from './attractions/tirupati'
import { srikalahastiAttractions } from './attractions/srikalahasti'
import { srisailamAttractions } from './attractions/srisailam'
import { srisailamForestAttractions } from './attractions/srisailam-forest'
import { yagantiAttractions } from './attractions/yaganti'
import { arakuValleyAttractions } from './attractions/araku-valley'
import { arakuValleyForestAttractions } from './attractions/araku-valley-forest'
import { mantralayamAttractions } from './attractions/mantralayam'
import { vijayawadaAttractions } from './attractions/vijayawada'
import { annavaramAttractions } from './attractions/annavaram'
import { draksharamamAttractions } from './attractions/draksharamam'
import { dwarakaTirumalaAttractions } from './attractions/dwaraka-tirumala'
import { antarvediAttractions } from './attractions/antarvedi'
import { warangalAttractions } from './attractions/warangal'
import { hyderabadAttractions } from './attractions/hyderabad'
import { hyderabadCityAttractions } from './attractions/hyderabad-city'
import { vikarabadAttractions } from './attractions/vikarabad'
import { basaraAttractions } from './attractions/basara'
import { bhadrachalamAttractions } from './attractions/bhadrachalam'
import { alampurAttractions } from './attractions/alampur'
import { vemulawadaAttractions } from './attractions/vemulawada'
import { medaramAttractions } from './attractions/medaram'
import { medaramForestAttractions } from './attractions/medaram-forest'
import { udupiAttractions } from './attractions/udupi'
import { murudeshwarAttractions } from './attractions/murudeshwar'
import { gokarnaAttractions } from './attractions/gokarna'
import { karkalaAttractions } from './attractions/karkala'
import { kotilingeshwaraAttractions } from './attractions/kotilingeshwara'
import { hampiAttractions } from './attractions/hampi'
import { maduraiAttractions } from './attractions/madurai'
import { kanyakumariAttractions } from './attractions/kanyakumari'
import { kanchipuramAttractions } from './attractions/kanchipuram'
import { tiruvannamalaiAttractions } from './attractions/tiruvannamalai'
import { kumbakonamAttractions } from './attractions/kumbakonam'
import { thanjavurAttractions } from './attractions/thanjavur'
import { kottayamAttractions } from './attractions/kottayam'
import { thrissurAttractions } from './attractions/thrissur'
import { sabarimalaAttractions } from './attractions/sabarimala'
import { thiruvananthapuramAttractions } from './attractions/thiruvananthapuram'

export { states, getState, routes }

export const destinations = [
  ...andhraPradeshDestinations,
  ...telanganaDestinations,
  ...karnatakaDestinations,
  ...tamilNaduDestinations,
  ...keralaDestinations,
]

export const attractions = [
  ...tirupatiAttractions,
  ...srikalahastiAttractions,
  ...srisailamAttractions,
  ...srisailamForestAttractions,
  ...yagantiAttractions,
  ...arakuValleyAttractions,
  ...arakuValleyForestAttractions,
  ...mantralayamAttractions,
  ...vijayawadaAttractions,
  ...annavaramAttractions,
  ...draksharamamAttractions,
  ...dwarakaTirumalaAttractions,
  ...antarvediAttractions,
  ...warangalAttractions,
  ...hyderabadAttractions,
  ...hyderabadCityAttractions,
  ...vikarabadAttractions,
  ...basaraAttractions,
  ...bhadrachalamAttractions,
  ...alampurAttractions,
  ...vemulawadaAttractions,
  ...medaramAttractions,
  ...medaramForestAttractions,
  ...udupiAttractions,
  ...murudeshwarAttractions,
  ...gokarnaAttractions,
  ...karkalaAttractions,
  ...kotilingeshwaraAttractions,
  ...hampiAttractions,
  ...maduraiAttractions,
  ...kanyakumariAttractions,
  ...kanchipuramAttractions,
  ...tiruvannamalaiAttractions,
  ...kumbakonamAttractions,
  ...thanjavurAttractions,
  ...kottayamAttractions,
  ...thrissurAttractions,
  ...sabarimalaAttractions,
  ...thiruvananthapuramAttractions,
]

export const statePath = (state) => `/destinations/${state.slug}`
export const destinationPath = (destination) => `/destinations/${destination.state}/${destination.slug}`
export const attractionPath = (attraction) => {
  const destination = destinations.find((item) => item.slug === attraction.parent)
  if (!destination) return '/destinations'
  return `${destinationPath(destination)}/${attraction.slug}`
}

export function destinationsByState(stateSlug) {
  return destinations.filter((destination) => destination.state === stateSlug)
}

export function getDestinationBySlug(slug) {
  return destinations.find((destination) => destination.slug === slug)
}

export function getDestination(stateSlug, slug) {
  return destinations.find((destination) => destination.state === stateSlug && destination.slug === slug)
}

export function getAttraction(slug) {
  return attractions.find((attraction) => attraction.slug === slug)
}

export function getAttractionInState(stateSlug, parentSlug, slug) {
  const attraction = attractions.find((item) => item.slug === slug)
  if (!attraction) return undefined
  const destination = getDestinationBySlug(attraction.parent)
  if (!destination || destination.state !== stateSlug) return undefined
  if (attraction.parent !== parentSlug) return undefined
  return attraction
}

/** Attractions listed under a destination, including cross-listed ones. */
export function attractionsForDestination(destinationSlug) {
  return attractions.filter(
    (attraction) =>
      attraction.parent === destinationSlug || (attraction.alsoUnder || []).includes(destinationSlug),
  )
}

export function relatedAttractions(attraction, limit = 4) {
  const siblings = attractions.filter((item) => item.parent === attraction.parent && item.slug !== attraction.slug)
  const byName = new Map(siblings.map((item) => [item.slug, item]))
  const picked = []
  ;(attraction.nearby || []).forEach((slug) => {
    const match = byName.get(slug)
    if (match && !picked.includes(match)) picked.push(match)
  })
  siblings.forEach((item) => {
    if (picked.length < limit && !picked.includes(item)) picked.push(item)
  })
  return picked.slice(0, limit)
}

export function relatedDestinations(destination, limit = 3) {
  const picked = []
  ;(destination.related || []).forEach((slug) => {
    const match = destinations.find((item) => item.slug === slug)
    if (match && match.slug !== destination.slug && !picked.includes(match)) picked.push(match)
  })
  destinationsByState(destination.state).forEach((item) => {
    if (picked.length < limit && item.slug !== destination.slug && !picked.includes(item)) picked.push(item)
  })
  return picked.slice(0, limit)
}

/** Resolves any place slug (attraction first, then destination) to a link. */
export function resolvePlaceLink(slug) {
  const attraction = getAttraction(slug)
  if (attraction) {
    return { name: attraction.name, to: attractionPath(attraction), kind: 'attraction', category: attraction.category }
  }
  const destination = destinations.find((item) => item.slug === slug)
  if (destination) {
    return { name: destination.name, to: destinationPath(destination), kind: 'destination', category: destination.category }
  }
  return null
}

export function resolvePlaceLinks(slugs = []) {
  return slugs.map(resolvePlaceLink).filter(Boolean)
}

/** Flat search index across states, destinations and sightseeing pages. */
export const searchIndex = [
  ...states.map((state) => ({
    name: state.name,
    to: statePath(state),
    kind: 'State',
    category: state.category,
    stateName: state.name,
    context: 'State travel directory',
  })),
  ...destinations.map((destination) => {
    const state = getState(destination.state)
    return {
      name: destination.name,
      to: destinationPath(destination),
      kind: 'Destination',
      category: destination.category,
      stateName: state ? state.name : '',
      context: `${state ? state.name : ''} destination guide`,
    }
  }),
  ...attractions.map((attraction) => {
    const destination = getDestinationBySlug(attraction.parent)
    const state = destination ? getState(destination.state) : undefined
    return {
      name: attraction.name,
      to: attractionPath(attraction),
      kind: 'Sightseeing',
      category: attraction.category,
      stateName: state ? state.name : '',
      context: destination ? `${destination.name}, ${state ? state.name : ''}` : '',
    }
  }),
]

export function searchPlaces(query, { stateSlug, category } = {}) {
  const term = query.trim().toLowerCase()
  return searchIndex
    .filter((entry) => {
      if (stateSlug && entry.stateName) {
        const state = states.find((item) => item.slug === stateSlug)
        if (!state || entry.stateName !== state.name) return false
      }
      if (category && entry.category !== category) return false
      if (!term) return true
      return (
        entry.name.toLowerCase().includes(term) ||
        entry.context.toLowerCase().includes(term) ||
        entry.category.toLowerCase().includes(term) ||
        entry.kind.toLowerCase().includes(term)
      )
    })
    .slice(0, 40)
}
