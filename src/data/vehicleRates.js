// Starting price per kilometre for each vehicle. The rates come from the owner.
// The page text says "starting rate", so a visitor knows the final fare is discussed.
export const vehicleRates = [
  { name: 'Mini', rate: 12, href: '/hatchback-cab-hyderabad' },
  { name: 'Sedan', rate: 14, href: '/sedan-cab-hyderabad' },
  { name: 'SUV Ertiga', rate: 18, href: '/suv-cab-hyderabad' },
  { name: 'Innova Crysta', rate: 20, href: '/innova-cab-hyderabad' },
  { name: 'Tempo Traveller', rate: 28, href: '/tempo-traveller-cab-hyderabad' },
  { name: '22 Seater Bus', rate: 38, href: '/bus-hire-hyderabad' },
  { name: '40 Seater Bus', rate: 60, href: '/bus-hire-hyderabad' },
  { name: '45-50 Seater Bus', rate: 65, href: '/bus-hire-hyderabad' },
]

export const rateNote =
  'These are starting rates for each kilometre. The final fare depends on the route, the dates and the trip type. Ask our team on WhatsApp for the fare of your journey.'

// One starting rate for the vehicle cards, which show one card per category.
export const rateByName = {
  Mini: 12,
  Sedan: 14,
  'SUV Ertiga': 18,
  'Innova Crysta': 20,
  'Tempo Traveller': 28,
  Bus: 38,
}
