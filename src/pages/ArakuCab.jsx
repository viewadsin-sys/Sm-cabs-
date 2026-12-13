import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  Car,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Send,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/araku-cab-hero-coffee-hills.webp'
const ctaImage = '/images/galikonda-viewpoint-araku.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Hyderabad to Araku Valley cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Family Holiday Travel',
  'Hill Station Sightseeing',
  'Multiple Vehicle Categories',
]

const tripTypes = ['One Way', 'Round Trip', 'Multi-Day Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const travellerOptions = [
  '1 traveller',
  '2 travellers',
  '3 to 4 travellers',
  '5 to 6 travellers',
  '7 to 12 travellers',
  'More than 12 travellers',
]

const bookingOptions = [
  {
    title: 'Hyderabad to Araku Valley One-Way Cab',
    text: 'Travel from Hyderabad to Araku Valley with a one-way enquiry. Share your pickup point and travel date to discuss the arrangement.',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Hyderabad to Araku Valley.',
  },
  {
    title: 'Hyderabad to Araku Valley Round-Trip Cab',
    text: 'Plan a return journey with a round-trip enquiry. Tell us your travel and return dates.',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab from Hyderabad to Araku Valley.',
  },
  {
    title: 'Hyderabad to Araku Family Holiday',
    text: 'Travelling with family? Share your traveller count and luggage needs to discuss a suitable vehicle category.',
    icon: Users,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Araku Valley family holiday.',
  },
  {
    title: 'Araku Valley Sightseeing Trip',
    text: 'Ask about transportation for the caves, waterfalls, gardens and viewpoints you want to visit.',
    icon: MapPin,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about an Araku Valley sightseeing trip from Hyderabad.',
  },
  {
    title: 'Hyderabad to Araku Group Travel',
    text: 'A group journey can need a larger vehicle. Send your group size so our team can discuss the options.',
    icon: Building2,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about group travel from Hyderabad to Araku Valley.',
  },
  {
    title: 'Araku Valley Multi-Day Journey',
    text: 'Planning more than one day in the hills? Share your plan and the places you want to cover.',
    icon: Clock,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a multi-day Araku Valley journey from Hyderabad.',
  },
]

const attractions = [
  {
    name: 'Borra Caves',
    text: 'A well-known limestone cave with rock formations, on the road towards Araku Valley. Entry and timings are handled by the site authorities.',
    image: '/images/borra-caves-araku.webp',
    alt: 'Limestone cave interior with lit stalactites and stalagmites and a visitor walkway',
  },
  {
    name: 'Katiki Waterfalls',
    text: 'A waterfall near Araku Valley. The last part of the approach is on foot over uneven ground, so plan the walk with your group.',
    image: '/images/katiki-waterfalls-araku.webp',
    alt: 'Tall waterfall falling over dark rocks into a pool in a green forest',
  },
  {
    name: 'Padmapuram Gardens',
    text: 'A landscaped garden area in Araku Valley with trees, flowers and paths, often visited by families.',
    image: '/images/padmapuram-gardens-araku.webp',
    alt: 'Landscaped hillside garden with flower beds, tall trees and winding paths',
  },
  {
    name: 'Tribal Museum',
    text: 'A small museum that shows tribal culture and everyday objects of the region. Opening hours are managed by the museum.',
    image: '/images/tribal-museum-araku.webp',
    alt: 'Small museum building with painted walls and traditional artefacts on display',
  },
  {
    name: 'Coffee Plantations',
    text: 'The hills around Araku are known for coffee. Ask about a stop at a plantation during the journey.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in the Araku Valley',
  },
  {
    name: 'Chaparai Waterfalls',
    text: 'A broad rock stream near Araku Valley where water flows over flat stone. Water flow depends on the season.',
    image: '/images/chaparai-waterfalls-araku.webp',
    alt: 'Shallow clear water flowing over a broad flat rock in a forest near Araku',
  },
  {
    name: 'Galikonda Viewpoint',
    text: 'A hill viewpoint with wide views of the Eastern Ghats. Weather can change the view quickly.',
    image: '/images/galikonda-viewpoint-araku.webp',
    alt: 'Hill viewpoint with layered green valleys, light haze and a road along the ridge',
  },
  {
    name: 'Ananthagiri Hills',
    text: 'Green hills on the road towards Araku Valley, often a stop for a short break on the journey.',
    image: '/images/ananthagiri-hills-destination.webp',
    alt: 'Green hills and trees with light morning mist near Ananthagiri',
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
    text: 'A comfortable category for a hill journey with a small family.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for bags and a longer journey.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group travel enquiries.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group holiday travel enquiries.',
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

const reasons = [
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Enquiries',
    text: 'Send your pickup location, travel dates and trip type in one message.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share your traveller count and luggage needs before you decide.',
  },
  {
    icon: RouteIcon,
    title: 'One-Way and Round-Trip Options',
    text: 'Tell us which journey type you need and we will discuss it with you.',
  },
  {
    icon: MapPin,
    title: 'Customised Trip Discussions',
    text: 'Talk about the caves, waterfalls and viewpoints you want to cover.',
  },
  {
    icon: Send,
    title: 'Direct Communication',
    text: 'Discuss your journey requirements with our team before you confirm.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Pickup and Dates',
    text: 'Send your pickup location in Hyderabad and your travel dates.',
  },
  {
    number: '02',
    title: 'Select Your Vehicle',
    text: 'Choose your preferred vehicle category for the journey.',
  },
  {
    number: '03',
    title: 'Discuss Your Sightseeing',
    text: 'Talk about the stops and the trip type you have in mind.',
  },
  {
    number: '04',
    title: 'Confirm the Arrangements',
    text: 'Confirm the details directly with SM Cabs & Tours.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Araku Valley?',
    a: 'Send your pickup location in Hyderabad, travel dates, traveller count and preferred vehicle through WhatsApp. Our team will discuss availability and the fare with you before you confirm.',
  },
  {
    q: 'Can I enquire about a one-way cab to Araku Valley?',
    a: 'Yes. Share your pickup point, travel date and drop location in Araku Valley to enquire about a one-way journey.',
  },
  {
    q: 'Can I book a round-trip cab from Hyderabad?',
    a: 'Yes. Share your travel date and return date. Our team will discuss the round-trip arrangement and the fare with you.',
  },
  {
    q: 'Can I plan a family holiday to Araku Valley?',
    a: 'Yes. Share your traveller count, luggage needs and the places you want to visit so the team can discuss a suitable vehicle category.',
  },
  {
    q: 'Can I include Borra Caves in my Araku trip?',
    a: 'You can list Borra Caves as a stop in your enquiry. Entry, timings and access are managed by the site authorities, and our team will discuss the route with you.',
  },
  {
    q: 'Can I visit Katiki Waterfalls during my journey?',
    a: 'You can include Katiki Waterfalls in your plan. The approach includes a walk over uneven ground, and access depends on the local conditions.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your travel dates is confirmed by our team.',
  },
  {
    q: 'Can I plan a multi-day Araku Valley trip?',
    a: 'Yes. You can enquire about a multi-day journey. Share your dates, the places you want to cover and your stay plan to discuss the arrangement.',
  },
  {
    q: 'How can I know the cab fare?',
    a: 'Send your pickup location, travel dates, trip type and preferred vehicle through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'How do I contact SM Cabs & Tours?',
    a: `You can message us on WhatsApp or call ${company.phoneDisplay}. Our team will help you with your Hyderabad to Araku Valley travel enquiry.`,
  },
]

const relatedDestinations = [
  { name: 'Hyderabad to Srisailam Cab', href: '/hyderabad-to-srisailam-cab' },
  { name: 'Hyderabad to Tirupati Cab', href: '/destinations#tirupati' },
  { name: 'Hyderabad to Srikalahasti Cab', href: '/destinations#srikalahasti' },
  { name: 'Hyderabad to Vijayawada Cab', href: '/destinations#vijayawada' },
]

const baseMessage = 'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Araku Valley cab.'

function errorText(id, errors, field) {
  if (!errors[field]) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
      {errors[field]}
    </p>
  )
}

function CompactEnquiryForm() {
  const [form, setForm] = useState({
    pickup: '',
    destination: 'Araku Valley',
    travelDate: '',
    returnDate: '',
    travellers: '',
    tripType: '',
    vehicle: '',
    name: '',
    mobile: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    if (!form.tripType) next.tripType = 'Please choose a trip type.'
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`araku-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Araku Valley'}`,
      `Travel date: ${form.travelDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      form.tripType && `Trip type: ${form.tripType}`,
      form.travellers && `Number of travellers: ${form.travellers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="araku-hero-pickup">
          Pickup Location
        </label>
        <input
          id="araku-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Kukatpally"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'araku-hero-pickup-error' : undefined}
        />
        {errorText('araku-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-destination">
          Destination
        </label>
        <input
          id="araku-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-travelDate">
          Travel Date
        </label>
        <input
          id="araku-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'araku-hero-travelDate-error' : undefined}
        />
        {errorText('araku-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="araku-hero-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-tripType">
          Trip Type
        </label>
        <select
          id="araku-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'araku-hero-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('araku-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-travellers">
          Number of Travellers
        </label>
        <select
          id="araku-hero-travellers"
          value={form.travellers}
          onChange={update('travellers')}
          className="field"
        >
          <option value="">Select travellers</option>
          {travellerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="araku-hero-vehicle">
          Preferred Vehicle
        </label>
        <select
          id="araku-hero-vehicle"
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
        <label className="label" htmlFor="araku-hero-name">
          Name
        </label>
        <input
          id="araku-hero-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'araku-hero-name-error' : undefined}
        />
        {errorText('araku-hero-name-error', errors, 'name')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="araku-hero-mobile">
          Mobile Number
        </label>
        <input
          id="araku-hero-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'araku-hero-mobile-error' : undefined}
        />
        {errorText('araku-hero-mobile-error', errors, 'mobile')}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Booking Enquiry
        </button>
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry, not a confirmed
          booking.
        </p>
      </div>
    </form>
  )
}

function ArakuEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    travelDate: '',
    returnDate: '',
    travellers: '',
    tripType: '',
    vehicle: '',
    sightseeing: '',
    message: '',
  })
  const [errors, setErrors] = useState({})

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
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    if (!form.tripType) next.tripType = 'Please choose a trip type.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`araku-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Travel date: ${form.travelDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      form.travellers && `Number of travellers: ${form.travellers}`,
      `Trip type: ${form.tripType}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
      form.sightseeing && `Sightseeing requirements: ${form.sightseeing}`,
      form.message && `Additional message: ${form.message}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="araku-name">
          Full Name
        </label>
        <input
          id="araku-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'araku-name-error' : undefined}
        />
        {errorText('araku-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="araku-mobile">
          Mobile Number
        </label>
        <input
          id="araku-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'araku-mobile-error' : undefined}
        />
        {errorText('araku-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="araku-pickup">
          Pickup Location
        </label>
        <input
          id="araku-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Kondapur, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'araku-pickup-error' : undefined}
        />
        {errorText('araku-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="araku-tripType">
          Trip Type
        </label>
        <select
          id="araku-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'araku-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('araku-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="araku-travelDate">
          Travel Date
        </label>
        <input
          id="araku-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'araku-travelDate-error' : undefined}
        />
        {errorText('araku-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="araku-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="araku-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="araku-travellers">
          Number of Travellers
        </label>
        <select
          id="araku-travellers"
          value={form.travellers}
          onChange={update('travellers')}
          className="field"
        >
          <option value="">Select travellers</option>
          {travellerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="araku-vehicle">
          Preferred Vehicle
        </label>
        <select id="araku-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="araku-sightseeing">
          Sightseeing Requirements
        </label>
        <input
          id="araku-sightseeing"
          type="text"
          value={form.sightseeing}
          onChange={update('sightseeing')}
          placeholder="For example, Borra Caves, Katiki Waterfalls"
          className="field"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="araku-message">
          Additional Message
        </label>
        <textarea
          id="araku-message"
          rows="3"
          value={form.message}
          onChange={update('message')}
          placeholder="Tell us about your holiday plan, luggage or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. No information is stored on this
          website. Vehicle availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function ArakuCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Green coffee plantation hills and a valley road near Araku Valley in the Eastern Ghats"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/94 to-navy/55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/60" />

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
              <li>
                <a href="/destinations" className="transition hover:text-orange">
                  Destinations
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Hyderabad to Araku Valley</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Hyderabad to Araku Valley Cab Booking
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Araku Valley Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a holiday to Araku Valley from Hyderabad? Travel with SM Cabs &amp; Tours.
                Enquire about cab bookings for family holidays, scenic sightseeing, one-way journeys and
                round-trip travel.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to plan a Hyderabad to Araku Valley cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Araku Trip
                </a>
                <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                  WhatsApp Now
                </a>
              </div>

              <a
                href={company.phoneHref}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>

              <ul
                className="animate-fade-up mt-7 grid max-w-xl gap-2.5 sm:grid-cols-2"
                style={{ animationDelay: '400ms' }}
              >
                {heroHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] font-medium text-white/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: '300ms' }}>
              <div className="rounded-3xl border border-white/15 bg-white p-5 shadow-[0_28px_70px_-40px_rgba(0,0,0,0.7)] sm:p-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
                  Quick Booking Enquiry
                </p>
                <h2 className="mt-2 font-display text-lg font-extrabold text-navy sm:text-xl">
                  Hyderabad to Araku Valley
                </h2>
                <div className="mt-4">
                  <CompactEnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Family Holiday Travel',
            'One-Way and Round Trip',
            'Hill Station Sightseeing',
            'WhatsApp Booking Support',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about-araku" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Explore Araku Valley from Hyderabad with SM Cabs &amp; Tours</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Araku Valley sits in the Eastern Ghats, and the hills on the way are known for coffee
                plantations, caves, waterfalls and viewpoints. SM Cabs &amp; Tours accepts cab enquiries
                for this journey from Hyderabad.
              </p>
              <p>
                Many travellers plan the trip as a family holiday, and some prefer a one-way journey
                while others return by road. Share your dates and the number of travellers so our team
                can discuss the arrangement with you.
              </p>
              <p>
                A multi-day sightseeing trip can include the caves, waterfalls and gardens around the
                valley. Tell us which places matter most to your group, and we will discuss a travel plan
                that fits your days.
              </p>
              <p>
                For larger families and groups, ask about the Innova Crysta, Tempo Traveller and Bus categories.
                Vehicle options depend on your traveller count, luggage and the route. Read more about
                our{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation cab services
                </a>
                ,{' '}
                <a
                  href="/holiday-packages-from-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  holiday travel options
                </a>{' '}
                and all{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations from Hyderabad
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Distances, travel time and fares depend on your pickup point, dates and vehicle. Our team
                shares the details for your journey.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About This Journey
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/padmapuram-gardens-araku.webp"
                alt="Landscaped hillside garden with flower beds, tall trees and winding paths in Araku Valley"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Araku Valley</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Contact</p>
                <p className="mt-1 text-sm font-semibold text-navy">{company.phoneDisplay}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Travel options */}
      <section id="booking-options" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Travel Options</p>
            <h2 className="mt-3 display-title">Choose Your Araku Valley Travel Option</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your holiday. Each option starts with a WhatsApp enquiry, and the
              team confirms the details with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bookingOptions.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[16.5px] font-bold leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{item.text}</p>
                  <a
                    href={waLink(item.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Attractions */}
      <section id="araku-attractions" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Places Around Araku Valley</p>
            <h2 className="mt-3 display-title">Popular Araku Valley Attractions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Most Araku journeys include a few stops in the hills. Tell us what you want to see so the
              team can plan the travel details with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {attractions.map((item, index) => (
              <Reveal key={item.name} delay={index * 35}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[15px] font-bold leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{item.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to include ${item.name} in my Hyderabad to Araku Valley trip.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire About This Trip
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-mist px-4 py-3 text-[13px] leading-relaxed text-slate">
            Sightseeing stops and route arrangements should be discussed during booking. Access to
            attractions, tickets, permits and operating hours are managed by the respective authorities,
            and are not promised here.
          </p>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Vehicle for Your Araku Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Select your preferred vehicle category while sending your enquiry. Our team confirms the
              available options for your travel dates.
            </p>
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Araku Valley trip.`,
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
                <Car className="h-6 w-6 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Not sure which category fits?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Share your traveller count and luggage details. Our team will help you discuss a
                  suitable option.
                </p>
                <a
                  href={whatsappNow}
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
          <Reveal className="max-w-2xl">
            <p className="section-label">Why Choose SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Holiday Cab Enquiries Made Simple</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us how you plan the holiday. Our team discusses the details with you before you decide.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 50}>
                  <div className="card card-hover group h-full">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange transition group-hover:bg-navy/95">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{reason.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{reason.text}</p>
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
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">Four Simple Steps to Book Your Araku Valley Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is all it takes to discuss your hill journey.
            </p>
          </Reveal>

          <div className="relative mt-10">
            <div
              className="absolute left-0 top-[27px] hidden h-px w-full bg-navy/20 md:block"
              aria-hidden="true"
            />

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

      {/* Enquiry form */}
      <section id="araku-enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Travel Enquiry</p>
            <h2 className="mt-3 display-title">Book Your Hyderabad to Araku Valley Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your holiday details and send the enquiry on WhatsApp. Our team replies with the
              available options.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your pickup location in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date and trip type.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                List the places you want to see around Araku Valley.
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
            <div className="rounded-3xl border border-navy/10 bg-mist p-6 shadow-[0_24px_60px_-45px_rgba(2,34,90,0.6)] sm:p-8">
              <ArakuEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about an Araku Valley journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Hyderabad to Araku Valley cab booking.',
              )}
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

      {/* Related destinations */}
      <section id="related-destinations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Related Destinations</p>
            <h2 className="mt-3 display-title">Other Cab Routes from Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Planning more journeys? Explore these destinations with SM Cabs &amp; Tours.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedDestinations.map((item, index) => (
              <Reveal key={item.name} delay={index * 40}>
                <a
                  href={item.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3.5 transition hover:border-navy/20 hover:shadow-[0_16px_35px_-30px_rgba(2,34,90,0.5)]"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    <span className="font-display text-[14.5px] font-semibold text-navy">
                      {item.name}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-blue transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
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
              href="/outstation-cabs-hyderabad"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Outstation cab services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/holiday-packages-from-hyderabad"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Holiday travel options
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Wide green valley view from a hill viewpoint near Araku Valley in the Eastern Ghats"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Araku Valley Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Discover Araku Valley with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Plan your next hill station getaway. Share your travel requirements and enquire about a
              suitable cab for your Araku Valley journey.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book a Hyderabad to Araku Valley cab.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Prefer to share details in one step?{' '}
              <a href="#araku-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the enquiry form
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trust line */}
      <section className="bg-mist">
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
