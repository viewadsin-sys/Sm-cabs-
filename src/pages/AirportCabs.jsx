import { useState } from 'react'
import {
  ArrowRight,
  Car,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { airportAreas } from '../data/airportAreas.js'

const heroImage = '/images/airport-cab-terminal-dusk.webp'
const ctaImage = '/images/airport-transfer-premium-car.webp'

const heroHighlights = [
  'Airport Pickup',
  'Airport Drop',
  'City-to-Airport Transfers',
  'Multiple Vehicle Options',
]

const airportServices = [
  {
    id: 'airport-pickup-service',
    tag: 'Service A',
    title: 'Airport Pickup Cabs in Hyderabad',
    image: '/images/airport-pickup-arrivals-cab.webp',
    alt: 'Traveller with suitcases beside a white cab at an airport arrivals kerb',
    paragraphs: [
      'Arriving at Rajiv Gandhi International Airport? Enquire about a cab to travel from the airport to your home, hotel, office or another destination.',
      'Share your arrival date, flight details, passenger count and destination to discuss your pickup requirements.',
    ],
    highlights: [
      'Airport-to-city travel enquiries.',
      'Pickup destination selection.',
      'Optional flight number.',
      'Multiple vehicle categories.',
    ],
    cta: 'Enquire About Airport Pickup',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about an airport pickup cab in Hyderabad.',
  },
  {
    id: 'airport-drop-service',
    tag: 'Service B',
    title: 'Cab Services to Hyderabad Airport',
    image: '/images/airport-drop-departures-cab.webp',
    alt: 'White sedan cab at an airport departures drop-off area at dusk',
    paragraphs: [
      'Need transportation from your home, office or hotel to Rajiv Gandhi International Airport?',
      'Enquire about an airport drop cab by sharing your pickup address, departure date, preferred pickup time and flight details.',
    ],
    highlights: [
      'City-to-airport transportation enquiries.',
      'Pickup location selection.',
      'Travel schedule preferences.',
      'Multiple vehicle categories.',
    ],
    cta: 'Book an Airport Drop Cab',
    message: 'Hello SM Cabs and Tours, I would like to book an airport drop cab in Hyderabad.',
  },
  {
    id: 'city-transfers',
    tag: 'Service C',
    title: 'Travel Between Hyderabad City and the Airport',
    image: '/images/airport-city-transfer-road.webp',
    alt: 'White cab on a wide city road with palm trees and office buildings beside it',
    paragraphs: [
      'Whether you are travelling from a residential area, business location, hotel or another part of Hyderabad, share your airport transfer requirements with our team.',
      'Discuss your pickup location, drop location, travel date and preferred vehicle.',
    ],
    highlights: [],
    cta: 'Enquire About Airport Transfers',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a city airport transfer in Hyderabad.',
  },
  {
    id: 'family-group',
    tag: 'Service D',
    title: 'Airport Travel for Families and Groups',
    image: '/images/airport-family-group-transfer.webp',
    alt: 'Family with suitcases standing beside a white SUV cab outside an airport terminal',
    paragraphs: [
      'Travelling with family members or a group? Enquire about suitable vehicle categories for your airport transportation requirements.',
      'Share your passenger count and luggage requirements to discuss an appropriate option.',
    ],
    highlights: [
      'Family airport travel enquiries.',
      'Group transportation options.',
      'Multiple vehicle categories.',
      'Custom booking requirements.',
    ],
    cta: 'Enquire About Group Airport Cabs',
    message: 'Hello SM Cabs and Tours, I would like to enquire about an airport cab for a family or group.',
  },
]

const transferRoutesBase = [
  {
    name: 'Hyderabad Airport to Gachibowli',
    text: 'Airport transfer enquiries for the Gachibowli area.',
    image: '/images/airport-city-transfer-road.webp',
    alt: 'White cab on a wide city road with palm trees and office buildings beside it',
  },
  {
    name: 'Hyderabad Airport to HITEC City',
    text: 'Airport transfer enquiries for the HITEC City business area.',
    image: '/images/corporate-cab-business-travel.webp',
    alt: 'Business traveller stepping into a sedan cab outside a modern office building',
  },
  {
    name: 'Hyderabad Airport to Madhapur',
    text: 'Airport transfer enquiries for Madhapur and nearby offices.',
    image: '/images/point-to-point-city-cab.webp',
    alt: 'White sedan cab waiting beside a city street with modern buildings behind it',
  },
  {
    name: 'Hyderabad Airport to Kondapur',
    text: 'Airport transfer enquiries for the Kondapur residential area.',
    image: '/images/local-cab-service-hyderabad-city.webp',
    alt: 'White city cab on a road with office buildings and trees in Hyderabad',
  },
  {
    name: 'Hyderabad Airport to Kukatpally',
    text: 'Airport transfer enquiries for Kukatpally and nearby areas.',
    image: '/images/full-day-cab-family-city.webp',
    alt: 'White SUV cab waiting on a tree-lined avenue with a family and bags beside it',
  },
  {
    name: 'Hyderabad Airport to Miyapur',
    text: 'Airport transfer enquiries for the Miyapur area.',
    image: '/images/hourly-cab-rental-city-stops.webp',
    alt: 'Silver sedan cab parked outside a shopping mall entrance in the city',
  },
  {
    name: 'Hyderabad Airport to Secunderabad',
    text: 'Airport transfer enquiries for Secunderabad and nearby locations.',
    image: '/images/hyderabad-sightseeing-tour.webp',
    alt: 'Historic monument with four tall minarets and large arches in Hyderabad',
  },
  {
    name: 'Hyderabad Airport to Banjara Hills',
    text: 'Airport transfer enquiries for Banjara Hills and nearby hotels.',
    image: '/images/local-cab-hero-hyderabad-city.webp',
    alt: 'White sedan cab on a city road at dusk with modern office towers behind',
  },
  {
    name: 'Hyderabad Airport to Jubilee Hills',
    text: 'Airport transfer enquiries for the Jubilee Hills area.',
    image: '/images/local-cab-driver-ready.webp',
    alt: 'Driver standing beside a clean white cab on a quiet city street',
  },
  {
    name: 'Hyderabad Airport to LB Nagar',
    text: 'Airport transfer enquiries for LB Nagar and nearby areas.',
    image: '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp',
    alt: 'White SUV cab on a highway through green hills at sunrise',
  },
  {
    name: 'Hyderabad Airport to Dammaiguda',
    text: 'Airport transfer enquiries for Dammaiguda and nearby areas.',
    image: '/images/point-to-point-city-cab.webp',
    alt: 'White sedan cab waiting beside a city street with modern buildings behind it',
  },
  {
    name: 'Hyderabad Airport to Yapral',
    text: 'Airport transfer enquiries for the Yapral area.',
    image: '/images/local-cab-service-hyderabad-city.webp',
    alt: 'White city cab on a road with office buildings and trees in Hyderabad',
  },
  {
    name: 'Hyderabad Airport to Sainikpuri',
    text: 'Airport transfer enquiries for Sainikpuri and nearby areas.',
    image: '/images/local-cab-hero-hyderabad-city.webp',
    alt: 'White sedan cab on a city road at dusk with modern office towers behind',
  },
  {
    name: 'Hyderabad Airport to Alwal',
    text: 'Airport transfer enquiries for Alwal and nearby locations.',
    image: '/images/hourly-cab-rental-city-stops.webp',
    alt: 'Silver sedan cab parked outside a shopping mall entrance in the city',
  },
  {
    name: 'Hyderabad Airport to Tellapur',
    text: 'Airport transfer enquiries for the Tellapur area.',
    image: '/images/airport-city-transfer-road.webp',
    alt: 'White cab on a wide city road with palm trees and office buildings beside it',
  },
  {
    name: 'Hyderabad Airport to Bachupally',
    text: 'Airport transfer enquiries for Bachupally and nearby areas.',
    image: '/images/full-day-cab-family-city.webp',
    alt: 'White SUV cab waiting on a tree-lined avenue with a family and bags beside it',
  },
  {
    name: 'Hyderabad Airport to Chandanagar',
    text: 'Airport transfer enquiries for the Chandanagar area.',
    image: '/images/local-cab-driver-ready.webp',
    alt: 'Driver standing beside a clean white cab on a quiet city street',
  },
  {
    name: 'Hyderabad Airport to Nallagandla',
    text: 'Airport transfer enquiries for Nallagandla and nearby areas.',
    image: '/images/corporate-cab-business-travel.webp',
    alt: 'Business traveller stepping into a sedan cab outside a modern office building',
  },
  {
    name: 'Hyderabad Airport to AS Rao Nagar',
    text: 'Airport transfer enquiries for AS Rao Nagar and nearby areas.',
    image: '/images/hyderabad-sightseeing-tour.webp',
    alt: 'Historic monument with four tall minarets and large arches in Hyderabad',
  },
]

const transferRoutes = transferRoutesBase.map((route) => ({
  ...route,
  href: airportAreas.find((area) => route.name.endsWith(area.name))?.href,
  areaName: airportAreas.find((area) => route.name.endsWith(area.name))?.name,
}))

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for light airport luggage.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for a city-to-airport ride.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for suitcases and travel bags.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family airport travel.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle for group airport transfers.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
  },
  {
    name: 'Bus',
    text: 'A larger option for group travel, functions and events.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const benefits = [
  {
    icon: Plane,
    title: 'Airport Pickup Enquiries',
    text: 'Discuss transportation after arriving in Hyderabad.',
  },
  {
    icon: MapPin,
    title: 'Airport Drop Enquiries',
    text: 'Plan your journey to Rajiv Gandhi International Airport.',
  },
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Booking',
    text: 'Communicate your travel requirements directly.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Enquire about suitable vehicle options.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel',
    text: 'Share your passenger and luggage requirements.',
  },
  {
    icon: RouteIcon,
    title: 'Hyderabad-Wide Travel Enquiries',
    text: 'Submit your exact pickup and drop locations for coverage confirmation.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Choose Your Transfer Type',
    text: 'Select airport pickup, airport drop or another transfer requirement.',
  },
  {
    number: '02',
    title: 'Enter Your Travel Details',
    text: 'Provide pickup, destination, date, time and optional flight details.',
  },
  {
    number: '03',
    title: 'Select Your Vehicle',
    text: 'Choose your preferred vehicle category.',
  },
  {
    number: '04',
    title: 'Confirm Through WhatsApp',
    text: 'Discuss availability and applicable fares with the SM Cabs & Tours team before confirming.',
  },
]

const faqs = [
  {
    q: 'Do you provide airport cab services in Hyderabad?',
    a: 'SM Cabs & Tours accepts enquiries for airport pickup and drop transportation between Hyderabad city and Rajiv Gandhi International Airport.',
  },
  {
    q: 'Can I book a cab for Hyderabad airport pickup?',
    a: 'Yes. Share your arrival date, destination, passenger count and optional flight details through WhatsApp to enquire about pickup arrangements.',
  },
  {
    q: 'Can I book a cab to Hyderabad airport?',
    a: 'Yes. You can enquire about airport drop services by sharing your pickup address, departure date and preferred pickup time.',
  },
  {
    q: 'What is the airport pickup location?',
    a: 'Airport pickup enquiries are for Rajiv Gandhi International Airport at Shamshabad. Specific pickup arrangements should be confirmed with the team.',
  },
  {
    q: 'Can I provide my flight number while booking?',
    a: 'Yes. You can optionally share your flight number and arrival or departure details in the enquiry.',
  },
  {
    q: 'Which vehicles can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
  },
  {
    q: 'Can families book airport transfers?',
    a: 'Yes. Share your passenger count and luggage requirements so the team can discuss suitable vehicle options.',
  },
  {
    q: 'How can I check airport cab fares?',
    a: 'Share your pickup location, destination, travel date and preferred vehicle through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'Can I book an airport cab in advance?',
    a: 'You can share your preferred date and time with our team to enquire about advance booking availability.',
  },
  {
    q: 'How do I confirm my airport cab booking?',
    a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and applicable fares, and confirm your booking after receiving the details.',
  },
]

const transferTypes = [
  'Airport Pickup',
  'Airport Drop',
  'City-to-City Airport Transfer',
  'Other Airport Travel Requirement',
]

const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']

function SectionHeading({ label, title, intro }) {
  return (
    <div className="max-w-2xl">
      <p className="section-label">{label}</p>
      <h2 className="mt-3 display-title">{title}</h2>
      {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p>}
    </div>
  )
}

function AirportForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    transferType: '',
    pickup: '',
    drop: '',
    date: '',
    time: '',
    flight: '',
    passengers: '',
    vehicle: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const isPickup = form.transferType === 'Airport Pickup'
  const isDrop = form.transferType === 'Airport Drop'

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (!form.transferType) next.transferType = 'Please choose a transfer type.'
    if (!isPickup && !form.pickup.trim())
      next.pickup = isDrop ? 'Please enter your pickup address.' : 'Please enter your pickup location.'
    if (!isDrop && !form.drop.trim())
      next.drop = isPickup ? 'Please enter your destination.' : 'Please enter your drop location.'
    if (!form.date) next.date = 'Please select your travel date.'
    if (!form.time) next.time = isPickup ? 'Please select your arrival time.' : 'Please select your pickup time.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`airport-${firstError}`)?.focus()
      return
    }

    const pickupValue = isPickup ? 'Rajiv Gandhi International Airport, Shamshabad' : form.pickup
    const dropValue = isDrop ? 'Rajiv Gandhi International Airport, Shamshabad' : form.drop

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about an airport cab in Hyderabad.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Transfer type: ${form.transferType}`,
      `Pickup: ${pickupValue}`,
      `Drop: ${dropValue}`,
      `Travel date: ${form.date}`,
      `${isPickup ? 'Arrival time' : 'Pickup time'}: ${form.time}`,
      form.flight && `Flight number: ${form.flight}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
      form.requirements && `Additional requirements: ${form.requirements}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  const errorText = (field) =>
    errors[field] ? (
      <p id={`airport-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="airport-name">
          Full Name
        </label>
        <input
          id="airport-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'airport-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="airport-mobile">
          Mobile Number
        </label>
        <input
          id="airport-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'airport-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="airport-transferType">
          Transfer Type
        </label>
        <select
          id="airport-transferType"
          value={form.transferType}
          onChange={update('transferType')}
          className={inputClass('transferType')}
          aria-invalid={errors.transferType ? 'true' : undefined}
          aria-describedby={errors.transferType ? 'airport-transferType-error' : undefined}
        >
          <option value="">Select transfer type</option>
          {transferTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('transferType')}
      </div>

      <div>
        <label className="label" htmlFor="airport-pickup">
          {isDrop ? 'Pickup Address' : isPickup ? 'Pickup' : 'Pickup Location'}
        </label>
        {isPickup ? (
          <p className="field flex items-center gap-2 bg-mist text-slate">
            <Plane className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
            Rajiv Gandhi International Airport, Shamshabad
          </p>
        ) : (
          <input
            id="airport-pickup"
            type="text"
            value={form.pickup}
            onChange={update('pickup')}
            placeholder={isDrop ? 'For example, Kondapur' : 'For example, Hyderabad city'}
            className={inputClass('pickup')}
            aria-invalid={errors.pickup ? 'true' : undefined}
            aria-describedby={errors.pickup ? 'airport-pickup-error' : undefined}
          />
        )}
        {errorText('pickup')}
      </div>

      <div>
        <label className="label" htmlFor="airport-drop">
          {isPickup ? 'Destination in Hyderabad' : isDrop ? 'Drop' : 'Drop Location'}
        </label>
        {isDrop ? (
          <p className="field flex items-center gap-2 bg-mist text-slate">
            <Plane className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
            Rajiv Gandhi International Airport, Shamshabad
          </p>
        ) : (
          <input
            id="airport-drop"
            type="text"
            value={form.drop}
            onChange={update('drop')}
            placeholder={isPickup ? 'For example, Gachibowli' : 'For example, Airport or city area'}
            className={inputClass('drop')}
            aria-invalid={errors.drop ? 'true' : undefined}
            aria-describedby={errors.drop ? 'airport-drop-error' : undefined}
          />
        )}
        {errorText('drop')}
      </div>

      <div>
        <label className="label" htmlFor="airport-date">
          Travel Date
        </label>
        <input
          id="airport-date"
          type="date"
          value={form.date}
          onChange={update('date')}
          className={inputClass('date')}
          aria-invalid={errors.date ? 'true' : undefined}
          aria-describedby={errors.date ? 'airport-date-error' : undefined}
        />
        {errorText('date')}
      </div>

      <div>
        <label className="label" htmlFor="airport-time">
          {isPickup ? 'Arrival Time' : 'Pickup Time'}
        </label>
        <input
          id="airport-time"
          type="time"
          value={form.time}
          onChange={update('time')}
          className={inputClass('time')}
          aria-invalid={errors.time ? 'true' : undefined}
          aria-describedby={errors.time ? 'airport-time-error' : undefined}
        />
        {errorText('time')}
      </div>

      <div>
        <label className="label" htmlFor="airport-flight">
          Flight Number <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="airport-flight"
          type="text"
          value={form.flight}
          onChange={update('flight')}
          placeholder={isPickup ? 'Arrival flight number' : 'Departure flight number'}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="airport-passengers">
          Number of Passengers
        </label>
        <select
          id="airport-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className="field"
        >
          <option value="">Select passengers</option>
          <option>1 passenger</option>
          <option>2 passengers</option>
          <option>3 to 4 passengers</option>
          <option>5 to 6 passengers</option>
          <option>7 to 12 passengers</option>
          <option>More than 12 passengers</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="airport-vehicle">
          Preferred Vehicle
        </label>
        <select id="airport-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((vehicle) => (
            <option key={vehicle}>{vehicle}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="airport-requirements">
          Additional Requirements
        </label>
        <textarea
          id="airport-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="Tell us about luggage, terminal preference or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Airport Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. No information is stored on this website.
          Vehicle availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function AirportCabs() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="White sedan cab waiting outside a modern airport terminal at dusk"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/45" />

        <div className="container-x pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/60">
              <li>
                <a href="/" className="transition hover:text-orange">
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Airport Cabs</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Airport Cab Services in Hyderabad
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]"
              style={{ animationDelay: '130ms' }}
            >
              Reliable Airport Cab Services in Hyderabad for Easy Airport Transfers
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Planning a trip or arriving in Hyderabad? SM Cabs &amp; Tours accepts enquiries for airport
              pickup and drop services, connecting Hyderabad city and Rajiv Gandhi International Airport.
              Share your travel details and preferred vehicle to discuss your airport transfer
              requirements.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book an airport cab in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book an Airport Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about an airport cab booking in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                WhatsApp Us
              </a>
            </div>

            <p className="animate-fade-up mt-4 text-[13px] text-white/60" style={{ animationDelay: '360ms' }}>
              Prefer to share details in one step?{' '}
              <a href="#airport-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the booking form
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {heroHighlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry form */}
      <section id="airport-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Airport Booking Enquiry</p>
            <h2 className="mt-3 display-title">Book Your Hyderabad Airport Transfer</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your airport travel details and enquire about a suitable cab option.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <Plane className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your flight number if you have it.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your city address or your destination.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your date and pickup or arrival time.
              </li>
            </ul>

            <a
              href={company.phoneHref}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-blue"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-45px_rgba(2,34,90,0.6)] sm:p-8">
              <AirportForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about-airport" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Our Airport Transfers</p>
            <h2 className="mt-3 display-title">Convenient Airport Transfers with SM Cabs &amp; Tours</h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Getting to the airport on time and arranging transportation after landing are important
                parts of any journey.
              </p>
              <p>
                SM Cabs &amp; Tours accepts enquiries for airport cab services connecting Hyderabad city
                and Rajiv Gandhi International Airport at Shamshabad.
              </p>
              <p>
                Whether you need a cab to reach the airport before departure or transportation after
                arriving in Hyderabad, share your pickup location, destination, travel date and preferred
                vehicle with our team.
              </p>
              <p>
                Our WhatsApp enquiry process makes it easier to communicate your airport transportation
                requirements and discuss suitable booking options. You can also read about our{' '}
                <a
                  href="/services"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  cab services
                </a>
                ,{' '}
                <a
                  href="/local-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  local cabs in Hyderabad
                </a>
                ,{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation journeys
                </a>
                ,{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations
                </a>{' '}
                or{' '}
                <a
                  href="/about"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  about our company
                </a>
                .
              </p>
            </div>

            <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About an Airport Cab
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/airport-terminal-palm-road.webp"
                alt="Palm-lined road leading towards a modern airport terminal at golden hour"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="airport-services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Our Airport Cab Services"
              title="Airport Transfers for Pickup, Drop and City Travel"
              intro="Tell us which side of the journey you need and we will discuss the details with you on WhatsApp."
            />
          </Reveal>

          <div className="mt-10 space-y-6 lg:space-y-8">
            {airportServices.map((service, index) => {
              const reversed = index % 2 === 1
              return (
                <Reveal key={service.id}>
                  <article
                    id={service.id}
                    className="grid scroll-mt-28 gap-6 overflow-hidden rounded-[28px] border border-navy/10 bg-white lg:grid-cols-2 lg:items-center"
                  >
                    <figure className={`zoom-parent group overflow-hidden ${reversed ? 'lg:order-2' : ''}`}>
                      <img
                        src={service.image}
                        alt={service.alt}
                        width="1184"
                        height="880"
                        loading="lazy"
                        className="h-56 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-72 lg:h-[360px]"
                      />
                    </figure>

                    <div className="p-6 sm:p-8 lg:py-10 lg:pr-10">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                        {service.tag}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-navy sm:text-2xl">
                        {service.title}
                      </h3>

                      <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate">
                        {service.paragraphs.map((text) => (
                          <p key={text.slice(0, 24)}>{text}</p>
                        ))}
                      </div>

                      {service.highlights.length > 0 && (
                        <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-[13px] text-slate">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      <a
                        href={waLink(service.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-6"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        {service.cta}
                      </a>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Airport Transfer Routes"
              title="Airport Cab Transfers Across Hyderabad"
              intro="Enquire about airport transfers between Rajiv Gandhi International Airport and different parts of Hyderabad. Share your exact pickup and drop locations to confirm service coverage."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transferRoutes.map((route, index) => (
              <Reveal key={route.name} delay={index * 40}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={route.image}
                      alt={route.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold leading-snug text-navy">
                      {route.href ? (
                        <a href={route.href} className="transition hover:text-blue">
                          {route.name}
                        </a>
                      ) : (
                        route.name
                      )}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate">{route.text}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {route.href && (
                        <a
                          href={route.href}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                        >
                          {route.areaName} airport cabs
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <p className="mt-8 text-[13px] leading-relaxed text-slate">
              These areas are common airport transfer enquiries and do not confirm guaranteed availability
              in every locality. Our team confirms each journey.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Vehicle Options"
              title="Choose a Suitable Vehicle for Your Airport Journey"
              intro="Select your preferred vehicle category while sending your enquiry. Availability will be confirmed by our team."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 50}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-navy">{vehicle.name}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for an airport transfer in Hyderabad.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={250}>
              <div className="flex h-full flex-col justify-center rounded-2xl bg-navy p-6">
                <Plane className="h-6 w-6 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Travelling with extra luggage?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Tell us your bag count and passenger number so the team can discuss a suitable vehicle
                  category with you.
                </p>
                <a
                  href={waLink(defaultEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 self-start"
                >
                  Ask Our Team
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Why Choose SM Cabs & Tours"
              title="Make Your Airport Travel Enquiry Simple"
              intro="Share your flight details and destination once, then continue the conversation on WhatsApp."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Reveal key={benefit.title} delay={index * 50}>
                  <div className="card card-hover group h-full">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange transition group-hover:bg-navy/95">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{benefit.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* How to book */}
      <section id="how-to-book" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="How to Book"
              title="Four Steps to Your Airport Cab"
              intro="A short enquiry is enough to start the conversation."
            />
          </Reveal>

          <div className="relative mt-10">
            <div className="absolute left-0 top-[27px] hidden h-px w-full bg-navy/20 md:block" aria-hidden="true" />

            <ol className="grid gap-0 md:grid-cols-4 md:gap-8">
              {steps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.number}
                  delay={index * 80}
                  className="relative flex gap-5 pb-10 last:pb-0 md:block md:pb-0"
                >
                  {index < steps.length - 1 && (
                    <span
                      className="absolute left-[27px] top-16 h-[calc(100%_-_5rem)] w-px bg-navy/20 md:hidden"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-mist bg-orange font-display text-base font-extrabold text-white">
                    {step.number}
                  </span>
                  <div className="md:mt-6">
                    <h3 className="font-display text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about an airport transfer? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about airport cab services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="divide-y divide-navy/10 border-y border-navy/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left font-display text-[15px] font-semibold text-navy sm:text-base">
                    {faq.q}
                    <span
                      className="mt-0.5 text-lg leading-none text-blue transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Black sedan cab parked outside a modern airport terminal entrance"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Let&apos;s Plan Your Airport Journey</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Start Your Airport Journey with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Whether you need an airport pickup or a drop to Rajiv Gandhi International Airport, share
              your travel requirements with SM Cabs &amp; Tours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book an airport cab in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Airport Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about an airport cab booking in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                Chat on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Prefer to share details in one step?{' '}
              <a href="#airport-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the booking form
              </a>
              .
            </p>

            <a
              href={company.phoneHref}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
