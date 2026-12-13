import { useState } from 'react'
import {
  ArrowRight,
  Car,
  Check,
  ChevronRight,
  Compass,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'
import { stateDirectory } from '../data/statePages.js'

const northGoa = [
  {
    name: 'Baga Beach',
    area: 'North Goa',
    text: 'A popular coastal destination known for its beach atmosphere, seaside activities and nearby dining options.',
    image: '/images/baga-beach-goa.webp',
    alt: 'Baga Beach in North Goa with beach shacks, umbrellas and palm trees behind the sand',
  },
  {
    name: 'Calangute Beach',
    area: 'North Goa',
    text: "Explore one of Goa's well-known beaches, with a lively coastline and surrounding tourist attractions.",
    image: '/images/calangute-beach-goa.webp',
    alt: 'Calangute Beach in North Goa with sun loungers, shacks and fishing boats at the water edge',
  },
  {
    name: 'Candolim Beach',
    area: 'North Goa',
    text: 'Discover a scenic beach destination with a relaxed coastal atmosphere.',
    image: '/images/candolim-beach-goa.webp',
    alt: 'Candolim Beach in North Goa with soft sand, palm trees and a small white church on the dune',
  },
  {
    name: 'Anjuna Beach',
    area: 'North Goa',
    text: 'Visit a famous coastal area known for its distinctive rocky shoreline and beach culture.',
    image: '/images/anjuna-beach-goa.webp',
    alt: 'Anjuna Beach in North Goa with red laterite rocks and a curving sandy cove',
  },
  {
    name: 'Vagator Beach',
    area: 'North Goa',
    text: 'Enjoy scenic coastal views, dramatic cliffs and beautiful beach surroundings.',
    image: '/images/vagator-beach-goa.webp',
    alt: 'Vagator Beach in North Goa with a red cliff headland above the sand and coconut palms',
  },
  {
    name: 'Chapora Fort',
    area: 'North Goa',
    text: 'Explore a historic fort location offering panoramic views of the surrounding coastline.',
    image: '/images/chapora-fort-goa.webp',
    alt: 'Old laterite ramparts and gateway of Chapora Fort above the river and coastline in Goa',
  },
  {
    name: 'Fort Aguada',
    area: 'North Goa',
    text: 'Discover a historic Portuguese-era fort overlooking the Arabian Sea.',
    image: '/images/fort-aguada-goa.webp',
    alt: 'Fort Aguada in Goa with its stone walls and white lighthouse above the Arabian Sea',
  },
  {
    name: 'Sinquerim Beach',
    area: 'North Goa',
    text: 'A scenic coastal location near Fort Aguada, suitable for sightseeing and photography.',
    image: '/images/sinquerim-beach-goa.webp',
    alt: 'Sinquerim Beach in Goa below the old fort walls with palm trees and calm sea',
  },
  {
    name: 'Arambol Beach',
    area: 'North Goa',
    text: 'Explore a beautiful beach destination known for its natural surroundings and relaxed atmosphere.',
    image: '/images/arambol-beach-goa.webp',
    alt: 'Arambol Beach in North Goa with a freshwater lagoon behind the sand and green hills',
  },
  {
    name: 'Morjim Beach',
    area: 'North Goa',
    text: 'Discover a peaceful coastal destination with beautiful beach scenery.',
    image: '/images/morjim-beach-goa.webp',
    alt: 'Morjim Beach in North Goa with casuarina trees, dunes and gentle waves',
  },
]

const southGoa = [
  {
    name: 'Colva Beach',
    area: 'South Goa',
    text: 'Visit a well-known South Goa beach with an expansive coastline and scenic surroundings.',
    image: '/images/colva-beach-goa.webp',
    alt: 'Colva Beach in South Goa with a broad white sand beach, fishing boats and palm trees',
  },
  {
    name: 'Benaulim Beach',
    area: 'South Goa',
    text: 'Explore a quieter coastal destination with a relaxed atmosphere.',
    image: '/images/benaulim-beach-goa.webp',
    alt: 'Benaulim Beach in South Goa with coconut palms over the sand and small fishing boats',
  },
  {
    name: 'Palolem Beach',
    area: 'South Goa',
    text: 'Discover a picturesque beach known for its curved coastline and scenic views.',
    image: '/images/palolem-beach-goa.webp',
    alt: 'Palolem Beach in South Goa with a crescent of sand, coconut palms and colourful boats',
  },
  {
    name: 'Agonda Beach',
    area: 'South Goa',
    text: 'Enjoy the natural beauty of a peaceful beach destination.',
    image: '/images/agonda-beach-goa.webp',
    alt: 'Agonda Beach in South Goa with a long empty stretch of sand, casuarina trees and gentle surf',
  },
  {
    name: 'Cabo de Rama Fort',
    area: 'South Goa',
    text: 'Explore a historic fort location with beautiful views of the Arabian Sea.',
    image: '/images/cabo-de-rama-fort-goa.webp',
    alt: 'Old stone walls and a cannon at Cabo de Rama Fort above the Arabian Sea in South Goa',
  },
  {
    name: 'Dudhsagar Waterfalls',
    area: 'South Goa',
    text: 'Discover the famous waterfall surrounded by lush natural scenery.',
    image: '/images/dudhsagar-waterfalls-goa.webp',
    alt: 'Dudhsagar Waterfalls in Goa falling over dark rocks into a pool in dense green forest',
    note: 'Access to Dudhsagar and the local transport to the falls depend on the current official access rules. Our team will explain the arrangement for your date.',
  },
  {
    name: 'Basilica of Bom Jesus',
    area: 'South Goa',
    text: 'Visit a significant heritage church in Old Goa, known for its historical and architectural importance.',
    image: '/images/basilica-bom-jesus-goa.webp',
    alt: 'Baroque facade of the Basilica of Bom Jesus in Old Goa with a lawn and palm trees in front',
  },
  {
    name: 'Se Cathedral',
    area: 'South Goa',
    text: "Explore one of Old Goa's important historic churches.",
    image: '/images/se-cathedral-goa.webp',
    alt: 'Se Cathedral in Old Goa with its wide white facade, bell tower and broad steps',
  },
  {
    name: 'Old Goa',
    area: 'South Goa',
    text: 'Discover the heritage area known for its historic churches, architecture and cultural significance.',
    image: '/images/old-goa-heritage.webp',
    alt: 'Whitewashed colonial churches and old buildings along a tree lined road in Old Goa',
  },
  {
    name: 'Miramar Beach',
    area: 'South Goa',
    text: 'Explore a beach near Panaji with views of the Arabian Sea.',
    image: '/images/miramar-beach-goa.webp',
    alt: 'Miramar Beach near Panaji in Goa with sand, palm trees and the city behind',
  },
]

const otherAttractions = [
  {
    name: 'Fontainhas',
    area: 'Central Goa',
    text: 'Explore the colourful heritage quarter of Panaji.',
    image: '/images/fontainhas-panaji-goa.webp',
    alt: 'Narrow street of brightly painted Portuguese style houses in Fontainhas, Panaji',
  },
  {
    name: 'Dona Paula',
    area: 'Central Goa',
    text: 'Discover the scenic coastal viewpoint.',
    image: '/images/dona-paula-goa.webp',
    alt: 'Rocky headland and promenade at Dona Paula near Panaji in Goa',
  },
  {
    name: 'Reis Magos Fort',
    area: 'North Goa',
    text: 'Visit a historic fort overlooking the Mandovi River.',
    image: '/images/reis-magos-fort-goa.webp',
    alt: 'Laterite walls and a white chapel at Reis Magos Fort above the Mandovi River in Goa',
  },
  {
    name: 'Panjim / Panaji',
    area: 'Central Goa',
    text: "Explore Goa's capital city, local streets and cultural attractions.",
    image: '/images/panaji-city-goa.webp',
    alt: 'Riverside street in Panaji with colourful colonial buildings and a church on the hill',
  },
  {
    name: 'Mandovi River',
    area: 'Central Goa',
    text: 'Discover the riverfront and surrounding scenery.',
    image: '/images/mandovi-river-goa.webp',
    alt: 'Ferry and small boats on the Mandovi River in Goa at sunset with palm lined banks',
  },
  {
    name: 'Butterfly Beach',
    area: 'South Goa',
    text: 'Explore a scenic coastal destination.',
    image: '/images/butterfly-beach-goa.webp',
    alt: 'Small secluded cove with golden sand and clear water at Butterfly Beach in Goa',
    note: 'Access to Butterfly Beach can depend on the chosen route and local conditions. Our team will explain the options for your date.',
  },
]

const itineraries = [
  {
    title: 'North Goa Exploration',
    text: 'Beaches, forts and coastal attractions, from Candolim and Baga to Chapora Fort and Vagator.',
    image: '/images/vagator-beach-goa.webp',
    alt: 'Red cliff headland above Vagator Beach in North Goa',
  },
  {
    title: 'South Goa Exploration',
    text: 'Scenic beaches, heritage locations and natural attractions, from Colva and Palolem to Cabo de Rama.',
    image: '/images/palolem-beach-goa.webp',
    alt: 'Crescent shaped Palolem Beach in South Goa lined with coconut palms',
  },
  {
    title: 'Goa Heritage & Culture',
    text: 'Old Goa churches, the Fontainhas quarter and historic landmarks around Panaji.',
    image: '/images/old-goa-heritage.webp',
    alt: 'Colonial churches and old buildings in the heritage area of Old Goa',
  },
]

const whyUs = [
  {
    icon: RouteIcon,
    title: 'Enquiry-Based Cab Booking',
    text: 'Send your travel details, and our team replies with the options for your dates.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad Pickup Coordination',
    text: 'Tell us your pickup area in Hyderabad so the pickup point can be discussed.',
  },
  {
    icon: Compass,
    title: 'Sightseeing Discussion',
    text: 'Share the Goa places you want to cover, and our team helps you discuss the plan.',
  },
  {
    icon: Car,
    title: 'Vehicle Options',
    text: 'Ask about a vehicle category that suits your group, subject to actual availability.',
  },
  {
    icon: Phone,
    title: 'Direct WhatsApp Communication',
    text: 'Talk to our team on WhatsApp or by phone about your journey.',
  },
  {
    icon: Landmark,
    title: 'Travel Planning Support',
    text: 'Ask about stops, timings and the order of places before you travel.',
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for a small group and light luggage.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for a couple, a small family or a short trip.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for passengers and luggage on a long highway journey.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group enquiries.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries.',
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

const steps = [
  {
    number: '01',
    title: 'Explore Goa Destinations',
    text: 'Browse the North Goa, South Goa and other attraction cards on this page.',
  },
  {
    number: '02',
    title: 'Select the Cab Service',
    text: 'Open the Hyderabad to Goa cab service page and check what the journey covers.',
  },
  {
    number: '03',
    title: 'Share Your Details',
    text: 'Send your pickup date, pickup location and travel requirements to our team.',
  },
  {
    number: '04',
    title: 'Discuss and Confirm',
    text: 'Discuss the vehicle options with our team and receive the booking confirmation.',
  },
]

const faqs = [
  {
    q: 'Can I book a cab from Hyderabad to Goa?',
    a: 'You can send an enquiry for a Hyderabad to Goa cab. Add your pickup area, your travel date and the number of travellers, and our team will reply with the options.',
  },
  {
    q: 'Which are the popular tourist places in North Goa?',
    a: 'Travellers often ask about Baga, Calangute, Candolim, Anjuna, Vagator, Arambol and Morjim beaches, and about Chapora Fort, Fort Aguada and Sinquerim Beach.',
  },
  {
    q: 'Which are the best places to visit in South Goa?',
    a: 'Colva, Benaulim, Palolem and Agonda beaches are common choices, along with Cabo de Rama Fort, Dudhsagar Waterfalls, the Old Goa churches and Miramar Beach.',
  },
  {
    q: 'What are the famous beaches in Goa?',
    a: 'Baga, Calangute, Candolim, Anjuna, Vagator, Arambol and Morjim are well known in the north. Colva, Benaulim, Palolem, Agonda and Miramar are well known in the south.',
  },
  {
    q: 'Can I include multiple Goa sightseeing places in my travel plan?',
    a: 'Yes. Tell our team the places you want to cover and the days you have. The places you can cover depend on your available time, the route, local access conditions and your travel preferences.',
  },
  {
    q: 'Can I enquire about a family trip to Goa?',
    a: 'Yes. Add the number of travellers and any luggage details in the enquiry, and our team will discuss a suitable vehicle category with you.',
  },
  {
    q: 'How can I book a Hyderabad to Goa cab?',
    a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. You can also open the Hyderabad to Goa cab service page and send your details from there.',
  },
  {
    q: 'How do I contact SM Cabs & Tours?',
    a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. Our team replies with the available options for your journey.',
  },
]

const allPlaces = [
  'Goa (any area)',
  ...northGoa.map((place) => place.name),
  ...southGoa.map((place) => place.name),
  ...otherAttractions.map((place) => place.name),
]

const journeyTypes = ['One Way', 'Round Trip', 'Local Sightseeing', 'Multi-Day']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']

function errorText(id, errors, field) {
  if (!errors[field]) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
      {errors[field]}
    </p>
  )
}

function PlaceCard({ place }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-32px_rgba(2,34,90,0.5)]">
      <a href="/hyderabad-to-goa-cab" className="block overflow-hidden">
        <img
          src={place.image}
          alt={place.alt}
          width="1184"
          height="880"
          loading="lazy"
          className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-blue">
          <MapPin className="h-3 w-3" aria-hidden="true" />
          {place.area}
        </p>
        <h3 className="mt-1.5 font-display text-[16.5px] font-bold leading-snug text-navy">
          {place.name}
        </h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{place.text}</p>
        {place.note ? (
          <p className="mt-2 rounded-lg bg-mist px-3 py-2 text-[11.5px] leading-relaxed text-navy">
            {place.note}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href="/hyderabad-to-goa-cab"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
          >
            Explore Goa Cab Service
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

function GoaEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    travelDate: '',
    travellers: '',
    places: '',
    vehicle: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setStatus('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[6-9][0-9]{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (!form.travellers.trim()) next.travellers = 'Please enter the number of travellers.'
    else if (!/^[1-9][0-9]?$/.test(form.travellers.trim()))
      next.travellers = 'Enter a number between 1 and 99.'
    if (!form.places) next.places = 'Please select a place to visit.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`goa-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs & Tours,',
      '',
      'I would like to enquire about a Hyderabad to Goa cab journey.',
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup}`,
      `Travel Date: ${form.travelDate}`,
      `Travellers: ${form.travellers}`,
      `Places to Visit: ${form.places}`,
      form.vehicle && `Vehicle Preference: ${form.vehicle}`,
      form.requirements && `Additional Requirements: ${form.requirements}`,
      '',
      'Please contact me with the available options.',
    ]
      .filter((line) => line !== false && line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')

    window.open(waLink(lines), '_blank', 'noopener,noreferrer')
    setStatus('Your enquiry is ready. Continue on WhatsApp to contact SM Cabs & Tours.')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="goa-name">
          Full Name
        </label>
        <input
          id="goa-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'goa-name-error' : undefined}
        />
        {errorText('goa-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="goa-mobile">
          Mobile Number
        </label>
        <input
          id="goa-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'goa-mobile-error' : undefined}
        />
        {errorText('goa-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="goa-pickup">
          Pickup Location
        </label>
        <input
          id="goa-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'goa-pickup-error' : undefined}
        />
        {errorText('goa-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="goa-travelDate">
          Travel Date
        </label>
        <input
          id="goa-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'goa-travelDate-error' : undefined}
        />
        {errorText('goa-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="goa-travellers">
          Number of Travellers
        </label>
        <input
          id="goa-travellers"
          type="number"
          min="1"
          max="99"
          value={form.travellers}
          onChange={update('travellers')}
          placeholder="For example, 4"
          className={inputClass('travellers')}
          aria-invalid={errors.travellers ? 'true' : undefined}
          aria-describedby={errors.travellers ? 'goa-travellers-error' : undefined}
        />
        {errorText('goa-travellers-error', errors, 'travellers')}
      </div>

      <div>
        <label className="label" htmlFor="goa-places">
          Destination / Places to Visit
        </label>
        <select
          id="goa-places"
          value={form.places}
          onChange={update('places')}
          className={inputClass('places')}
          aria-invalid={errors.places ? 'true' : undefined}
          aria-describedby={errors.places ? 'goa-places-error' : undefined}
        >
          <option value="">Select a place</option>
          {allPlaces.map((place) => (
            <option key={place} value={place}>
              {place}
            </option>
          ))}
        </select>
        {errorText('goa-places-error', errors, 'places')}
      </div>

      <div>
        <label className="label" htmlFor="goa-vehicle">
          Vehicle Preference
        </label>
        <select
          id="goa-vehicle"
          value={form.vehicle}
          onChange={update('vehicle')}
          className="field"
        >
          <option value="">Select vehicle</option>
          {vehicleOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="goa-journeyType">
          Journey Type
        </label>
        <select
          id="goa-journeyType"
          value={form.journeyType || ''}
          onChange={update('journeyType')}
          className="field"
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="goa-requirements">
          Additional Requirements
        </label>
        <textarea
          id="goa-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, two days in North Goa, a family group or extra luggage."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>
        <p
          className={`mt-3 text-xs leading-relaxed ${status ? 'font-medium text-navy' : 'text-slate'}`}
          role="status"
          aria-live="polite"
        >
          {status ||
            'This is an enquiry only. The form opens WhatsApp with your details filled in. A booking is confirmed by our team after they check the vehicle and the fare.'}
        </p>
      </div>
    </form>
  )
}

export default function GoaDestinationsPage() {
  const whatsappNow = waLink(
    'Hello SM Cabs & Tours, I would like to enquire about a Hyderabad to Goa cab journey.',
  )

  const relatedStates = stateDirectory.map((item) => ({
    ...item,
    available: true,
    current: item.slug === 'goa',
  }))

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src="/images/goa-destinations-cab-hero.webp"
          alt="Goa coastline at golden hour with a long beach, red cliffs, palm trees and the Arabian Sea"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/60 to-navy/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-navy/10 to-navy/30" />

        <div className="container-x pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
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
              <li>
                <a href="/destinations" className="transition hover:text-orange">
                  Destinations
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Goa</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-3xl">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Goa, India
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[40px] lg:text-[48px]"
              style={{ animationDelay: '130ms' }}
            >
              Explore Goa – Beaches, Heritage &amp; Beautiful Coastal Destinations
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Discover Goa&apos;s beautiful beaches, historic forts, churches, scenic viewpoints and
              vibrant coastal attractions. Plan your journey from Hyderabad with SM Cabs &amp; Tours.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '320ms' }}
            >
              <a href="#goa-destinations" className="btn-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Goa Destinations
              </a>
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire Now
              </a>
            </div>

            <div
              className="animate-fade-up mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85"
              style={{ animationDelay: '380ms' }}
            >
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 font-semibold transition hover:text-orange"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <span className="text-white/60">Your Journey, Our Responsibility.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            '26 Places Across Goa',
            'North and South Goa',
            'Hyderabad Pickup',
            'WhatsApp Enquiry Support',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">Goa, India</p>
            <h2 className="mt-3 display-title">Discover the Best Places to Visit in Goa</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Goa is a small state on the Arabian Sea coast, and its character comes from the
                meeting of two worlds. Long sandy beaches and red laterite cliffs sit beside
                Portuguese-era churches, forts and the painted streets of Panaji.
              </p>
              <p>
                The state is usually described in two parts. North Goa has the busier beaches, the
                forts above the coast and a lively holiday atmosphere. South Goa is quieter, with
                longer stretches of sand, heritage churches in Old Goa and the forest around
                Dudhsagar.
              </p>
              <p>
                That mix makes Goa work for different trips. A family can plan a few calm beach days,
                a group can move between the northern beaches, and a heritage-minded traveller can
                spend a day around Old Goa and Fontainhas. A weekend covers one area well, and a
                longer stay can link both coasts.
              </p>
              <p>
                Our team takes enquiries for a cab journey from Hyderabad to Goa. Tell us your dates,
                your pickup area and the places you want to see, and we will discuss the route, the
                stops and a suitable vehicle with you.
              </p>

              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'North Goa beaches and forts',
                  'South Goa beaches and heritage',
                  'Old Goa churches',
                  'Panaji and Fontainhas',
                  'Dudhsagar and the Western Ghats',
                  'Pickup from across Hyderabad',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-[13px] leading-relaxed text-slate">
                Route, travel time and fare depend on your pickup point, the stops you plan and the
                vehicle, so no distance, timing or price is fixed on this page.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#goa-destinations" className="btn-primary">
                View Goa Places
              </a>
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/15 px-5 py-3 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-mist"
              >
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/goa-beach-holiday-destination.webp"
                alt="Palm lined Goa beach with calm sea and soft evening light"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">
                  Places on This Page
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">26 attractions</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">
                  Contact
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">{company.phoneDisplay}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* North Goa */}
      <section id="goa-destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">North Goa</p>
            <h2 className="mt-3 display-title">Popular Places to Visit in North Goa</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              The northern coast has the busier beaches, the old forts above the water and a short
              drive between most places. Each card below is a separate place in Goa.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {northGoa.map((place, index) => (
              <Reveal key={place.name} delay={index * 25}>
                <PlaceCard place={place} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* South Goa */}
      <section id="south-goa" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">South Goa</p>
            <h2 className="mt-3 display-title">Explore the Beautiful Places in South Goa</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              The south is quieter. Long beaches sit close to the heritage churches of Old Goa and
              the forest around Dudhsagar, so a day here can mix coast and history.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {southGoa.map((place, index) => (
              <Reveal key={place.name} delay={index * 25}>
                <PlaceCard place={place} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other attractions */}
      <section id="more-attractions" className="scroll-mt-24 bg-navy py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              More of Goa
            </p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px]">
              More Attractions and Experiences in Goa
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">
              Beyond the beaches, Goa has a heritage quarter, riverfronts, viewpoints and small
              coves. These places fit well between the main beach stops.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherAttractions.map((place, index) => (
              <Reveal key={place.name} delay={index * 30}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/30">
                  <div className="overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sky">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {place.area}
                    </p>
                    <h3 className="mt-1.5 font-display text-[16.5px] font-bold text-white">
                      {place.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-white/70">
                      {place.text}
                    </p>
                    {place.note ? (
                      <p className="mt-2 rounded-lg bg-white/10 px-3 py-2 text-[11.5px] leading-relaxed text-white/80">
                        {place.note}
                      </p>
                    ) : null}
                    <a
                      href={waLink(
                        `Hello SM Cabs & Tours, I would like to enquire about a Goa trip that includes ${place.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-orange transition hover:gap-2.5"
                    >
                      Explore {place.name}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hyderabad to Goa cab */}
      <section id="hyderabad-goa-cab" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">Cab Service</p>
            <h2 className="mt-3 display-title">Travel from Hyderabad to Goa with SM Cabs &amp; Tours</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              The Hyderabad to Goa cab service is an outstation journey that our team plans with you.
              Send your travel date, your pickup area and the places you want to cover, and we will
              discuss the arrangement.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              {[
                'Route overview: the journey is discussed with you before it is confirmed.',
                'Pickup coordination from your area in Hyderabad.',
                'Drop-off in Goa at the place you plan to stay or visit.',
                'Travel requirements and itinerary discussion with our team.',
                'Vehicle selection based on your group and actual availability.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[13px] leading-relaxed text-slate">
              The journey time, the distance and the fare are confirmed during the enquiry. They are
              not fixed on this page.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="/hyderabad-to-goa-cab" className="btn-primary">
                <RouteIcon className="h-4 w-4" aria-hidden="true" />
                Explore Hyderabad to Goa Cab Service
              </a>
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/15 px-5 py-3 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-mist"
              >
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/goa-cab-hero-beach-sunset.webp"
                alt="Palm lined beach and calm sea in Goa at sunset"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[380px]"
              />
            </figure>
            <div className="mt-4 rounded-2xl border border-navy/10 bg-mist p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">
                Before You Travel
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate">
                Beach access, fort timings, church visiting hours and waterfall access can change.
                Please check the current local rules, and confirm the plan with our team during the
                enquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sightseeing planning */}
      <section id="plan" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Sightseeing Ideas</p>
            <h2 className="mt-3 display-title">Plan Your Goa Sightseeing Trip</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Goa is easier to plan by area. These three themes are suggestions to start the
              discussion, not fixed tour packages.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {itineraries.map((item, index) => (
              <Reveal key={item.title} delay={index * 40}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-32px_rgba(2,34,90,0.5)]">
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[17px] font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-orange/30 bg-orange/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-navy">
              The places you can cover depend on your available time, the route, local access
              conditions and your travel preferences. Tell our team what matters most to you.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like help planning a Goa sightseeing trip from Hyderabad.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              Plan My Goa Trip
            </a>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Why SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Why Choose SM Cabs &amp; Tours?</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              We work on enquiries. Share your plan, and our team helps you discuss the details
              before anything is confirmed.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 45}>
                  <div className="card card-hover group h-full">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange transition group-hover:bg-navy/95">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{item.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Suitable Vehicle for Your Goa Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose a category while sending your enquiry. Our team confirms the vehicle options
              available for your travel dates.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 45}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={230}>
              <div className="flex h-full flex-col justify-center rounded-2xl bg-navy p-6">
                <Car className="h-6 w-6 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Not sure which category fits?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Share your traveller count and luggage details. Our team will help you discuss a
                  suitable option.
                </p>
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to enquire about vehicles for a Hyderabad to Goa journey.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 self-start"
                >
                  Enquire About Vehicles
                </a>
              </div>
            </Reveal>
          </div>

          <p className="mt-6 text-[12.5px] leading-relaxed text-slate">
            Vehicle models, seating and availability change from time to time. Please confirm the
            vehicle options with our team during the enquiry.
          </p>
        </div>
      </section>

      {/* How to book */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">Book Your Goa Cab in Four Steps</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Sending this enquiry does not confirm a booking. A booking is confirmed only after SM
              Cabs &amp; Tours verifies and accepts the enquiry.
            </p>
          </Reveal>

          <div className="relative mt-10">
            <div
              className="absolute left-0 top-[27px] hidden h-px w-full bg-navy/20 md:block"
              aria-hidden="true"
            />
            <ol className="grid gap-0 md:grid-cols-4 md:gap-6">
              {steps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.number}
                  delay={index * 70}
                  className="relative flex gap-5 pb-10 last:pb-0 md:block md:pb-0"
                >
                  {index < steps.length - 1 && (
                    <span
                      className="absolute left-[27px] top-16 h-[calc(100%_-_5rem)] w-px bg-navy/20 md:hidden"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-orange font-display text-base font-extrabold text-white">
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

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">WhatsApp Enquiry</p>
            <h2 className="mt-3 display-title">Plan Your Goa Trip with Us</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your travel details and send the enquiry on WhatsApp. Our team replies with the
              available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose Goa or one of the 26 places on this page.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Hyderabad for your journey.
              </li>
              <li className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell our team the number of travellers and the vehicle you prefer.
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
              <GoaEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions About Goa Travel</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about a place in Goa? Send it to us on WhatsApp.
            </p>
            <a
              href={whatsappNow}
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

      {/* Related states */}
      <section id="related-states" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">More State Directories</p>
            <h2 className="mt-3 display-title">Explore More Destinations Across South India</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              All six state directories are open now. Choose a state to see its destinations.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedStates.map((item, index) => {
              const isCurrent = item.current
              return (
                <Reveal key={item.slug} delay={index * 35}>
                  <a
                    href={`/destinations/${item.slug}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width="1184"
                        height="880"
                        loading="lazy"
                        className="h-36 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-[15.5px] font-bold text-navy">
                          {item.name}
                        </h3>
                        {isCurrent ? (
                          <span className="rounded-full bg-orange/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange">
                            Current
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate">
                        {item.text}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue">
                        View state page
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href="/destinations"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              All destinations from Hyderabad
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/hyderabad-to-goa-cab"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Hyderabad to Goa cab service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src="/images/goa-cab-hero-beach-sunset.webp"
          alt="Palm lined Goa beach at sunset with calm sea and warm sky"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Goa Travel</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Ready to Explore Goa?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Discover Goa&apos;s beautiful beaches, heritage attractions and scenic destinations.
              Contact SM Cabs &amp; Tours to discuss your journey from Hyderabad.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href="/hyderabad-to-goa-cab" className="btn-light">
                <RouteIcon className="h-4 w-4" aria-hidden="true" />
                View Hyderabad to Goa Cab Service
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm text-white/70">
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              <a href={company.phoneHref} className="font-semibold transition hover:text-orange">
                {company.phoneDisplay}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trust line */}
      <section className="bg-white">
        <div className="container-x py-6 text-center text-[13px] text-slate">
          <p>
            {company.name} — Your Journey, Our Responsibility. Vehicle availability and fares are
            confirmed by our team.
          </p>
        </div>
      </section>
    </>
  )
}
