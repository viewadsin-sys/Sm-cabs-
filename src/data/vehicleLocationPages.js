// One landing page per vehicle and pickup location. All page text, titles, keywords
// and metadata for these pages come from this file.
import { vehiclePages } from './vehiclePages.js'
import { localCabAreas } from './localCabAreas.js'

// A short phrase for each vehicle, used in descriptions and service schema.
const useText = {
  'hatchback-cab-hyderabad': 'city rides, airport drops and short trips with light luggage',
  'sedan-cab-hyderabad': 'city travel, airport transfers and outstation journeys for a couple or a small family',
  'suv-cab-hyderabad': 'family journeys, hill routes and transfers with extra luggage',
  'innova-cab-hyderabad': 'family outstation trips, temple visits and transfers with luggage',
  'tempo-traveller-cab-hyderabad': 'group outstation trips, pilgrimage journeys and multi-day tours',
  'bus-hire-hyderabad': 'group travel for functions, events and company outings',
}

const labelFor = (vehicle) => (vehicle.name === 'Bus' ? 'Bus Hire' : `${vehicle.name} Cab`)

// A short label for the title tag, which must stay inside 65 characters.
const titleLabelFor = (vehicle) =>
  vehicle.name.length > 12 ? vehicle.name : labelFor(vehicle)

const nearbyFor = (vehicle, index) =>
  [1, 2, 3, 4].map((step) => localCabAreas[(index + step) % localCabAreas.length]).map((area) => ({
    name: area.name,
    href: `/${vehicle.slug}/${area.slug}`,
  }))

const buildPage = (vehicle, area, areaIndex) => {
  const label = labelFor(vehicle)
  const lowerLabel = label.toLowerCase()
  const path = `/${vehicle.slug}/${area.slug}`
  const use = useText[vehicle.slug] || 'journeys from Hyderabad'

  const faqs = [
    {
      q: `Do you take ${lowerLabel} enquiries in ${area.name}?`,
      a: `Yes. SM Cabs & Tours accepts ${lowerLabel} enquiries for pickups in ${area.name} and nearby areas. Share your pickup point and travel date to confirm the arrangement with the team.`,
    },
    {
      q: `Can I get the ${vehicle.name} pickup at my address in ${area.name}?`,
      a: `Share your full address in ${area.name}, the drop point and the pickup time. The team will confirm whether the pickup can be arranged at that address.`,
    },
    vehicle.faqs[0],
    vehicle.faqs[1],
    {
      q: `How do I check the ${vehicle.name} fare from ${area.name}?`,
      a: `Send your pickup point in ${area.name}, the drop point, the travel date and the trip type on WhatsApp. The team replies with the fare for that journey.`,
    },
    {
      q: `Does the ${vehicle.name} enquiry in ${area.name} confirm my booking?`,
      a: 'No. An enquiry is not a confirmed booking. The team confirms the vehicle, the pickup time and the fare with you before the journey is booked.',
    },
  ]

  return {
    ...vehicle,
    path,
    href: path,
    parentPath: `/${vehicle.slug}`,
    parentName: vehicle.name,
    locality: area.name,
    areaSlug: area.slug,
    nearby: nearbyFor(vehicle, areaIndex),
    eyebrow: `${label} in ${area.name}`,
    h1: vehicle.h1.replace('Hyderabad', area.name),
    title: `${titleLabelFor(vehicle)} in ${area.name}, Hyderabad | SM Cabs & Tours`,
    description: `${label} enquiries in ${area.name}, Hyderabad. Ask about ${use} on WhatsApp.`,
    keywords: [
      `${label} ${area.name}`,
      `${vehicle.name} Cab ${area.name}`,
      `${vehicle.name} Taxi ${area.name} Hyderabad`,
      `${vehicle.name} Cab Booking ${area.name}`,
      `${vehicle.name} in ${area.name}`,
      `Cab from ${area.name}`,
      `${vehicle.name} for Outstation ${area.name}`,
      `Airport Transfer ${vehicle.name} ${area.name}`,
      `${vehicle.name} Rental ${area.name}`,
      `${label} Hyderabad`,
    ],
    intro: [
      `${label} enquiries for journeys that start or end in ${area.name}. Share the pickup point, the date and the number of passengers.`,
      `${area.sentence} ${vehicle.intro[0]}`,
    ],
    suitedFor: [
      {
        title: `Pickups in ${area.name}`,
        text: `Journeys that start at an address in ${area.name}, with the pickup point shared in the enquiry.`,
      },
      {
        title: `Drop-Offs in ${area.name}`,
        text: `Journeys that end at an address in ${area.name}, with the drop point and the time agreed with the team.`,
      },
      {
        title: vehicle.suitedFor[0].title,
        text: `${vehicle.suitedFor[0].text} Ask about this for a journey from ${area.name}.`,
      },
    ],
    faqs,
    service: {
      name: `${label} in ${area.name}`,
      type: vehicle.service.type,
      description: `${label} enquiries for pickups in ${area.name}, Hyderabad, for ${use}.`,
    },
    related: vehiclePages
      .filter((item) => item.slug !== vehicle.slug)
      .map((item) => ({
        name: item.name,
        href: `/${item.slug}/${area.slug}`,
        text: item.suitedFor[0].text,
        image: item.image,
        imageAlt: item.imageAlt,
      })),
  }
}

export const vehicleLocationPages = vehiclePages.flatMap((vehicle) =>
  localCabAreas.map((area, areaIndex) => buildPage(vehicle, area, areaIndex)),
)

export const vehicleLocationByPath = Object.fromEntries(
  vehicleLocationPages.map((page) => [page.path, page]),
)

// Location pages that belong to one vehicle page.
export const vehicleLocationPagesByVehicle = vehiclePages.reduce((map, vehicle) => {
  map[vehicle.slug] = vehicleLocationPages.filter((page) => page.parentPath === `/${vehicle.slug}`)
  return map
}, {})

// Vehicle pages that belong to one local cab area page.
export const vehicleLocationPagesByArea = localCabAreas.reduce((map, area) => {
  map[area.slug] = vehicleLocationPages.filter((page) => page.areaSlug === area.slug)
  return map
}, {})
