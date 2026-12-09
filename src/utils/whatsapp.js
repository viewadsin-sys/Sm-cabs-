import { company } from '../config/company'

const ENQUIRY_TEMPLATE = (destination) =>
  [
    'Hello SM Cabs and Tours,',
    '',
    `I am interested in travelling to ${destination}.`,
    '',
    'My enquiry details:',
    '',
    `Destination: ${destination}`,
    'Pickup Location:',
    'Travel Date:',
    'Passengers:',
    'Trip Type:',
    'Vehicle Preference:',
    '',
    'Please share the available travel options.',
    '',
    'Thank you.',
  ].join('\n')

/** Plain-text enquiry message prefilled for a destination, route or general trip. */
export function buildMessage({ destination = 'South India', pickup, date, passengers, tripType, vehicle, notes }) {
  if (!pickup && !date && !passengers && !tripType && !vehicle && !notes) {
    return ENQUIRY_TEMPLATE(destination)
  }

  const lines = [
    'Hello SM Cabs and Tours,',
    '',
    `I am interested in travelling to ${destination}.`,
    '',
    'My enquiry details:',
    '',
    `Destination: ${destination}`,
  ]
  if (pickup) lines.push(`Pickup Location: ${pickup}`)
  if (date) lines.push(`Travel Date: ${date}`)
  if (passengers) lines.push(`Passengers: ${passengers}`)
  if (tripType) lines.push(`Trip Type: ${tripType}`)
  if (vehicle) lines.push(`Vehicle Preference: ${vehicle}`)
  if (notes) lines.push(`Notes: ${notes}`)
  lines.push('', 'Please share the available travel options.', '', 'Thank you.')

  return lines.join('\n')
}

/** Builds a wa.me link with the message safely URL encoded. */
export function whatsappLink(message) {
  return `${company.whatsappBase}?text=${encodeURIComponent(message)}`
}

/** Short, page-specific enquiry link. */
export function enquiryLink(destination) {
  return whatsappLink(buildMessage({ destination }))
}

/** Link built from a booking form submission. */
export function formEnquiryLink(values) {
  return whatsappLink(buildMessage(values))
}

export function telLink() {
  return `tel:+${company.phoneRaw}`
}
