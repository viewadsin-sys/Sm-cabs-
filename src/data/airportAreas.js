const base = '/airport-cab-services-hyderabad'

const areaFaqs = (name) => [
  {
    q: `Do you provide airport cab services in ${name}?`,
    a: `SM Cabs & Tours accepts airport transfer enquiries for ${name}. Share your pickup point, travel date and flight time to confirm whether your journey can be accommodated.`,
  },
  {
    q: `Can I book an airport pickup cab to ${name}?`,
    a: `Yes. Send your arrival date, arrival time, flight number and the full address in ${name} to enquire about a pickup cab from Rajiv Gandhi International Airport.`,
  },
  {
    q: `Can I book an airport drop cab from ${name}?`,
    a: `Yes. Share your pickup address in ${name}, your departure date and the time you want to reach the airport to enquire about a drop cab.`,
  },
  {
    q: `How long does the airport transfer from ${name} take?`,
    a: 'Travel time depends on traffic, the route and your pickup point. Our team will discuss the pickup time you need and the details of the journey with you.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability is subject to confirmation by our team.',
  },
  {
    q: 'How can I check the airport cab fare?',
    a: 'Send your pickup location, drop location, travel date, time and preferred vehicle on WhatsApp to enquire about the applicable fare.',
  },
]

const areas = [
  {
    slug: 'gachibowli',
    name: 'Gachibowli',
    descriptor: 'business and residential area in west Hyderabad',
    sentence:
      'Gachibowli has offices, campuses and residential colonies, so airport transfers here often start early in the morning or late at night.',
    image: '/images/airport-city-transfer-road.webp',
    imageAlt: 'White cab on a wide city road with palm trees and office buildings beside it',
  },
  {
    slug: 'hitec-city',
    name: 'HITEC City',
    descriptor: 'business and technology area in west Hyderabad',
    sentence:
      'HITEC City is a business and technology area, and airport enquiries here often involve guest pickups and business travel.',
    image: '/images/corporate-cab-business-travel.webp',
    imageAlt: 'Business traveller stepping into a sedan cab outside a modern office building',
  },
  {
    slug: 'madhapur',
    name: 'Madhapur',
    descriptor: 'IT and commercial area near HITEC City',
    sentence:
      'Madhapur is a busy commercial area, and airport drop enquiries here often need a pickup time before the morning rush.',
    image: '/images/point-to-point-city-cab.webp',
    imageAlt: 'White sedan cab waiting beside a city street with modern buildings behind it',
  },
  {
    slug: 'kondapur',
    name: 'Kondapur',
    descriptor: 'commercial and residential area close to HITEC City',
    sentence:
      'Kondapur is close to HITEC City and Gachibowli, and many airport enquiries start from residential colonies here.',
    image: '/images/local-cab-service-hyderabad-city.webp',
    imageAlt: 'White city cab on a road with office buildings and trees in Hyderabad',
  },
  {
    slug: 'kukatpally',
    name: 'Kukatpally',
    descriptor: 'commercial and residential area in north-west Hyderabad',
    sentence:
      'Kukatpally is a busy commercial and residential area, and airport rides from here need extra time for the city route.',
    image: '/images/full-day-cab-family-city.webp',
    imageAlt: 'White SUV cab waiting on a tree-lined avenue with a family and bags beside it',
  },
  {
    slug: 'miyapur',
    name: 'Miyapur',
    descriptor: 'residential and commercial area in north-west Hyderabad',
    sentence:
      'Miyapur is a residential area with shops and local businesses, and families here often enquire about airport transfers with luggage.',
    image: '/images/hourly-cab-rental-city-stops.webp',
    imageAlt: 'Silver sedan cab parked outside a shopping mall entrance in the city',
  },
  {
    slug: 'secunderabad',
    name: 'Secunderabad',
    descriptor: 'commercial area in the twin city, north of Hyderabad',
    sentence:
      'Secunderabad is the twin city of Hyderabad, and airport transfers from here cover a longer city route.',
    image: '/images/hyderabad-sightseeing-tour.webp',
    imageAlt: 'Historic monument with four tall minarets and large arches in Hyderabad',
  },
  {
    slug: 'banjara-hills',
    name: 'Banjara Hills',
    descriptor: 'residential and commercial area in central Hyderabad',
    sentence:
      'Banjara Hills has homes, hotels and offices, and airport enquiries here often include hotel pickups and guest arrivals.',
    image: '/images/local-cab-hero-hyderabad-city.webp',
    imageAlt: 'White sedan cab on a city road at dusk with modern office towers behind',
  },
  {
    slug: 'jubilee-hills',
    name: 'Jubilee Hills',
    descriptor: 'residential and commercial area in west Hyderabad',
    sentence:
      'Jubilee Hills is a residential and commercial area, and airport rides from here are often booked in advance.',
    image: '/images/local-cab-driver-ready.webp',
    imageAlt: 'Driver standing beside a clean white cab on a quiet city street',
  },
  {
    slug: 'lb-nagar',
    name: 'LB Nagar',
    descriptor: 'commercial area in east Hyderabad',
    sentence:
      'LB Nagar is a commercial area in east Hyderabad, and airport transfers from here need a longer travel window.',
    image: '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp',
    imageAlt: 'White SUV cab on a highway through green hills at sunrise',
  },
]

export const airportAreas = areas.map((area) => ({
  ...area,
  href: `${base}/${area.slug}`,
  path: `${base}/${area.slug}`,
  title: `Airport Cab Services in ${area.name} | SM Cabs & Tours`,
  description: `Airport cab services in ${area.name}, Hyderabad with SM Cabs & Tours. Enquire about airport pickup, airport drop and city-to-airport transfers with flight details.`,
  keywords: [
    `Airport Cab Services in ${area.name}`,
    `Airport Taxi ${area.name}`,
    `Cab to Hyderabad Airport from ${area.name}`,
    `Airport Pickup ${area.name}`,
    `Airport Drop ${area.name}`,
    `Airport Transfer ${area.name} Hyderabad`,
    `Taxi to RGIA from ${area.name}`,
    `Airport Car Rental ${area.name}`,
    `Shamshabad Airport Cab ${area.name}`,
    `Cab Booking ${area.name} Airport`,
  ],
  intro: `SM Cabs & Tours accepts airport cab enquiries for ${area.name}. ${area.sentence}`,
  second: `Share your pickup point in ${area.name}, the date, your flight time and your preferred vehicle category. Our team will discuss the transfer type, vehicle availability and applicable fare with you.`,
  faqs: areaFaqs(area.name),
}))

export const airportAreaBySlug = Object.fromEntries(
  airportAreas.map((area) => [area.slug, area]),
)
