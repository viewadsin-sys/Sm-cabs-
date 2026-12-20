export const company = {
  name: 'SM Travels',
  tagline: 'One Stop Solution for Your Destinations',
  phoneDisplay: '+91 80082 38450',
  phoneHref: 'tel:+918008238450',
  whatsappNumber: '918008238450',
  baseUrl: 'https://smtravels.org',
  serviceArea: 'Hyderabad, Telangana, Andhra Pradesh and South India',
}

export const waLink = (message) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`

export const defaultEnquiry =
  'Hello SM Travels, I would like to enquire about a cab booking.'
