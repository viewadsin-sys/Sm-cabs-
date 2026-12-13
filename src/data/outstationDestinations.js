// One flat list of every outstation destination page, built from the state pages.
// The list has no state headings, so the outstation page can show all places together.
import { statePages } from './statePages.js'
import { routeFares } from './routeFares.js'

const seen = new Set()

// Pages outside the state destination lists.
const extraDestinations = [
  {
    name: 'Goa',
    text: 'Beach holidays, old churches and the coastal sights of Goa.',
    image: '/images/goa-cab-hero-beach-sunset.webp',
    alt: 'Palm-lined beach and the Arabian Sea at sunset in Goa',
    href: '/hyderabad-to-goa-cab',
    linkLabel: 'Hyderabad to Goa cab service',
  },
]

// A city sightseeing page is not an outstation destination.
const skipHrefs = new Set(['/hyderabad-sightseeing-cab'])

export const outstationDestinations = [
  ...Object.values(statePages).flatMap((state) => state.destinations || []),
  ...extraDestinations,
]
  .filter((item) => {
    if (!item.href || skipHrefs.has(item.href) || seen.has(item.href)) return false
    seen.add(item.href)
    return true
  })
  .map((item) => ({
    name: item.name,
    text: item.text,
    image: item.image,
    alt: item.alt,
    href: item.href,
    linkLabel: `Hyderabad to ${item.name} cab service`,
    price: routeFares[item.href],
  }))
  .sort((a, b) => a.name.localeCompare(b.name))
