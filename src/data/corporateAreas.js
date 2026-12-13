const base = '/corporate-cab-services-hyderabad'

const areaImage = '/images/corporate-office-campus-cab.webp'
const areaImageAlt = 'White cab waiting outside a modern glass office campus'

const areaFaqs = (name) => [
  {
    q: `Do you accept corporate cab enquiries in ${name}?`,
    a: `SM Cabs & Tours accepts corporate transportation enquiries for offices in ${name}. Share your office location, staff travel pattern and timings to discuss the requirement.`,
  },
  {
    q: `Can we arrange employee pickup and drop in ${name}?`,
    a: `Yes. Send the home areas of your employees, the office location in ${name} and shift timings. Our team will discuss suitable vehicle categories with you.`,
  },
  {
    q: 'Which vehicle categories can we enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your requirement must be confirmed by our team.',
  },
  {
    q: 'Do you accept monthly corporate arrangements?',
    a: 'Yes. Share your travel pattern, number of employees and preferred vehicle. Our team will confirm what can be arranged for your office.',
  },
  {
    q: 'How can we know the corporate cab fare?',
    a: 'Fares depend on the route, duration, vehicle category and travel pattern. Share your details on WhatsApp to receive the applicable fare.',
  },
  {
    q: 'How do we start a corporate enquiry?',
    a: 'Send your company details and requirement on WhatsApp. Discuss availability and fares with our team, then confirm the arrangement after receiving the details.',
  },
]

const areas = [
  {
    slug: 'hitec-city',
    name: 'HITEC City',
    descriptor: 'IT and business hub in Madhapur, west Hyderabad',
    sentence:
      'HITEC City is one of the main business and technology areas in Hyderabad, and companies here often need daily employee travel.',
  },
  {
    slug: 'madhapur',
    name: 'Madhapur',
    descriptor: 'IT and commercial area near HITEC City',
    sentence:
      'Madhapur has a mix of offices and commercial spaces, so staff travel and guest transportation enquiries are common here.',
  },
  {
    slug: 'gachibowli',
    name: 'Gachibowli',
    descriptor: 'business area near the Financial District',
    sentence:
      'Gachibowli is a growing business area in west Hyderabad with offices, campuses and commercial spaces.',
  },
  {
    slug: 'financial-district',
    name: 'Financial District',
    descriptor: 'business area with offices and banks in west Hyderabad',
    sentence:
      'The Financial District has corporate offices and business establishments, and companies here ask about daily and monthly travel.',
  },
  {
    slug: 'kondapur',
    name: 'Kondapur',
    descriptor: 'commercial and residential area close to HITEC City',
    sentence:
      'Kondapur is close to several business areas, so it is a common starting point for employee pickup and drop enquiries.',
  },
  {
    slug: 'nanakramguda',
    name: 'Nanakramguda',
    descriptor: 'business area near the Financial District',
    sentence:
      'Nanakramguda is part of the Financial District belt, where offices and corporate offices are located.',
  },
  {
    slug: 'raidurg',
    name: 'Raidurg',
    descriptor: 'business area near HITEC City',
    sentence:
      'Raidurg is close to HITEC City and Madhapur, and offices here often share travel routes with nearby business areas.',
  },
  {
    slug: 'kukatpally',
    name: 'Kukatpally',
    descriptor: 'commercial and residential area in north-west Hyderabad',
    sentence:
      'Kukatpally has offices, shops and residential colonies, and staff often travel to other business areas from here.',
  },
  {
    slug: 'begumpet',
    name: 'Begumpet',
    descriptor: 'central Hyderabad area with offices and commercial spaces',
    sentence:
      'Begumpet is a central area of Hyderabad, which makes it useful for office travel and guest pickup enquiries.',
  },
  {
    slug: 'banjara-hills',
    name: 'Banjara Hills',
    descriptor: 'commercial and residential area in central Hyderabad',
    sentence:
      'Banjara Hills has offices, showrooms and residential areas, and companies here ask about business travel arrangements.',
  },
  {
    slug: 'jubilee-hills',
    name: 'Jubilee Hills',
    descriptor: 'commercial and residential area in west Hyderabad',
    sentence:
      'Jubilee Hills has offices and commercial spaces, and is often used for business meetings and guest travel.',
  },
  {
    slug: 'secunderabad',
    name: 'Secunderabad',
    descriptor: 'commercial area in the twin city, north of Hyderabad',
    sentence:
      'Secunderabad is the twin city of Hyderabad, and offices here often need travel between the two cities.',
  },
]

export const corporateAreas = areas.map((area) => ({
  ...area,
  href: `${base}/${area.slug}`,
  path: `${base}/${area.slug}`,
  image: areaImage,
  imageAlt: areaImageAlt,
  title: `Corporate Cab Services in ${area.name} | SM Cabs & Tours`,
  description: `Corporate cab services in ${area.name}, Hyderabad with SM Cabs & Tours. Enquire about employee pickup and drop, office transportation and business travel arrangements.`,
  keywords: [
    `Corporate Cab Services in ${area.name}`,
    `Employee Transportation ${area.name}`,
    `Office Cab Services ${area.name}`,
    `Corporate Taxi ${area.name} Hyderabad`,
    `Employee Pickup and Drop ${area.name}`,
    `Company Cab Services ${area.name}`,
    `Corporate Car Rental ${area.name}`,
    `Business Travel Cab ${area.name}`,
    `Staff Transportation ${area.name}`,
    `Monthly Cab Service ${area.name}`,
  ],
  intro: `SM Cabs & Tours accepts corporate cab enquiries for offices in ${area.name}. ${area.sentence}`,
  second: `Share your office location in ${area.name}, the areas your staff travel from and your shift timings. Our team will discuss suitable vehicle categories and the arrangement for your company.`,
  faqs: areaFaqs(area.name),
}))

export const corporateAreaBySlug = Object.fromEntries(
  corporateAreas.map((area) => [area.slug, area]),
)

export const corporateAreaHref = (name) =>
  corporateAreas.find((area) => area.name === name)?.href || base
