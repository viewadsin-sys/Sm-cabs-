const base = '/local-cab-services-hyderabad'

const areaFaqs = (name) => [
  {
    q: `Do you provide local cab services in ${name}?`,
    a: `SM Cabs & Tours accepts local cab enquiries in ${name} and nearby areas. Share your pickup and drop locations to confirm whether your journey can be accommodated.`,
  },
  {
    q: `Can I book a point-to-point cab in ${name}?`,
    a: `Yes. Share your pickup and drop locations in ${name}, your travel date and preferred vehicle to enquire about a point-to-point ride.`,
  },
  {
    q: `Do you offer hourly cab rentals in ${name}?`,
    a: `You can enquire about hourly cab rentals by sharing your expected booking duration, stops and travel requirements.`,
  },
  {
    q: `Can I book a full-day cab in ${name}?`,
    a: `Yes. Share your preferred date, pickup location and travel plan in ${name} to discuss a full-day cab requirement.`,
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability is subject to confirmation by our team.',
  },
  {
    q: 'How can I check the local cab fare?',
    a: 'Send your booking type, pickup location, drop location, travel date and vehicle preference on WhatsApp to enquire about the applicable fare.',
  },
]

const areas = [
  {
    slug: 'gachibowli',
    name: 'Gachibowli',
    descriptor: 'business and residential area in west Hyderabad',
    sentence:
      'Gachibowli has offices, campuses and residential colonies, so local travel enquiries here often include daily commutes and meetings.',
  },
  {
    slug: 'madhapur',
    name: 'Madhapur',
    descriptor: 'IT and commercial area near HITEC City',
    sentence:
      'Madhapur is a busy commercial area, and short city rides, hourly bookings and office travel enquiries are common here.',
  },
  {
    slug: 'hitec-city',
    name: 'HITEC City',
    descriptor: 'business and technology area in west Hyderabad',
    sentence:
      'HITEC City is a business and technology area, where office travel, guest pickup and full-day bookings are often required.',
  },
  {
    slug: 'kukatpally',
    name: 'Kukatpally',
    descriptor: 'commercial and residential area in north-west Hyderabad',
    sentence:
      'Kukatpally is a busy commercial and residential area, and local cab enquiries often include shopping trips and appointments.',
  },
  {
    slug: 'miyapur',
    name: 'Miyapur',
    descriptor: 'residential and commercial area in north-west Hyderabad',
    sentence:
      'Miyapur is a residential area with shops and local businesses, so short city rides and hourly bookings are common.',
  },
  {
    slug: 'kondapur',
    name: 'Kondapur',
    descriptor: 'commercial and residential area close to HITEC City',
    sentence:
      'Kondapur is close to HITEC City and Gachibowli, and many local enquiries start from residential colonies here.',
  },
  {
    slug: 'manikonda',
    name: 'Manikonda',
    descriptor: 'residential area in west Hyderabad',
    sentence:
      'Manikonda is a residential area near Gachibowli, and local travel enquiries here often include family outings and appointments.',
  },
  {
    slug: 'ameerpet',
    name: 'Ameerpet',
    descriptor: 'commercial area in central Hyderabad',
    sentence:
      'Ameerpet is a central commercial area, and short point-to-point rides are a common local requirement here.',
  },
  {
    slug: 'secunderabad',
    name: 'Secunderabad',
    descriptor: 'commercial area in the twin city, north of Hyderabad',
    sentence:
      'Secunderabad is the twin city of Hyderabad, and local cab enquiries here often involve travel between the two cities.',
  },
  {
    slug: 'lb-nagar',
    name: 'LB Nagar',
    descriptor: 'commercial area in east Hyderabad',
    sentence:
      'LB Nagar is a commercial area in east Hyderabad, and local enquiries here include city rides and full-day bookings.',
  },
  {
    slug: 'uppal',
    name: 'Uppal',
    descriptor: 'commercial and residential area in east Hyderabad',
    sentence:
      'Uppal is a commercial and residential area, and local travel enquiries often include multiple stops in a day.',
  },
  {
    slug: 'shamshabad',
    name: 'Shamshabad',
    descriptor: 'area near Rajiv Gandhi International Airport',
    sentence:
      'Shamshabad is near Rajiv Gandhi International Airport, so airport transfers and city-to-airport rides are common here.',
  },
  {
    slug: 'dammaiguda',
    name: 'Dammaiguda',
    descriptor: 'residential area in north-east Hyderabad',
    sentence:
      'Dammaiguda is a residential area in north-east Hyderabad, near Sainikpuri and the Secunderabad side of the city.',
  },
  {
    slug: 'yapral',
    name: 'Yapral',
    descriptor: 'residential area in north-east Hyderabad',
    sentence:
      'Yapral is a residential area near Sainikpuri and Bolarum, in the north-east part of Hyderabad.',
  },
  {
    slug: 'sainikpuri',
    name: 'Sainikpuri',
    descriptor: 'residential area in Secunderabad',
    sentence:
      'Sainikpuri is a residential area in Secunderabad, and local travel enquiries here often include shopping trips and appointments.',
  },
  {
    slug: 'alwal',
    name: 'Alwal',
    descriptor: 'residential and commercial area in north Hyderabad',
    sentence:
      'Alwal is a residential and commercial area in north Hyderabad, close to Secunderabad.',
  },
  {
    slug: 'tellapur',
    name: 'Tellapur',
    descriptor: 'residential area in west Hyderabad',
    sentence:
      'Tellapur is a residential area on the west side of Hyderabad, near Gachibowli and Nallagandla.',
  },
  {
    slug: 'bachupally',
    name: 'Bachupally',
    descriptor: 'residential area in north-west Hyderabad',
    sentence:
      'Bachupally is a residential area in north-west Hyderabad, near Miyapur and Nizampet.',
  },
  {
    slug: 'chandanagar',
    name: 'Chandanagar',
    descriptor: 'residential and commercial area in north-west Hyderabad',
    sentence:
      'Chandanagar is a residential and commercial area in north-west Hyderabad, close to Miyapur.',
  },
  {
    slug: 'nallagandla',
    name: 'Nallagandla',
    descriptor: 'residential area in west Hyderabad',
    sentence:
      'Nallagandla is a residential area in west Hyderabad, near Tellapur and Gachibowli.',
  },
  {
    slug: 'as-rao-nagar',
    name: 'AS Rao Nagar',
    descriptor: 'residential and commercial area in north-east Hyderabad',
    sentence:
      'AS Rao Nagar is a residential and commercial area in north-east Hyderabad, close to Sainikpuri and Secunderabad.',
  },
]

export const localCabAreas = areas.map((area) => ({
  ...area,
  href: `${base}/${area.slug}`,
  path: `${base}/${area.slug}`,
  image: '/images/local-cab-hero-hyderabad-city.webp',
  imageAlt: 'White sedan cab on a Hyderabad city road at dusk with office towers behind',
  title: `Local Cab Services in ${area.name} | SM Cabs & Tours`,
  description: `Local cab services in ${area.name}, Hyderabad with SM Cabs & Tours. Enquire about point-to-point rides, hourly rentals, full-day cabs and city travel arrangements.`,
  keywords: [
    `Local Cab Services in ${area.name}`,
    `Cab Service ${area.name}`,
    `Taxi Service ${area.name}`,
    `Local Taxi ${area.name} Hyderabad`,
    `Cab Booking ${area.name}`,
    `Hourly Cab Rental ${area.name}`,
    `Full Day Cab ${area.name}`,
    `City Cab ${area.name}`,
    `Point to Point Cab ${area.name}`,
    `Car Rental ${area.name}`,
  ],
  intro: `SM Cabs & Tours accepts local cab enquiries in ${area.name}. ${area.sentence}`,
  second: `Share your pickup location, drop location, travel date and preferred vehicle category. Our team will discuss the booking type, vehicle availability and applicable fare with you.`,
  faqs: areaFaqs(area.name),
}))

export const localCabAreaBySlug = Object.fromEntries(
  localCabAreas.map((area) => [area.slug, area]),
)
