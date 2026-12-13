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

const heroImage = '/images/srisailam-hero-krishna-river-temple.webp'
const ctaImage = '/images/srisailam-tiger-reserve-forest.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Hyderabad to Srisailam cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Temple Visit Travel',
  'Family and Group Trips',
  'Multiple Vehicle Categories',
]

const tripTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const passengerOptions = [
  '1 passenger',
  '2 passengers',
  '3 to 4 passengers',
  '5 to 6 passengers',
  '7 to 12 passengers',
  'More than 12 passengers',
]

const bookingOptions = [
  {
    title: 'Hyderabad to Srisailam One-Way Cab',
    text: 'Travel from Hyderabad to Srisailam with a one-way enquiry. Share your pickup point and travel date to discuss the arrangement.',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Hyderabad to Srisailam.',
  },
  {
    title: 'Hyderabad to Srisailam Round-Trip Cab',
    text: 'Plan a return journey to Hyderabad with a round-trip enquiry. Tell us your travel and return dates.',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab from Hyderabad to Srisailam.',
  },
  {
    title: 'Hyderabad to Srisailam Family Trip',
    text: 'Travelling with family? Share your passenger count and luggage needs to discuss a suitable vehicle category.',
    icon: Users,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Srisailam family trip.',
  },
  {
    title: 'Srisailam Temple Visit Cab',
    text: 'Ask about transportation for your Mallikarjuna Swamy Temple darshan visit and the places you want to see nearby.',
    icon: MapPin,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a Srisailam temple visit cab from Hyderabad.',
  },
  {
    title: 'Hyderabad to Srisailam Group Travel',
    text: 'A group journey can need a larger vehicle. Send your group size so our team can discuss the options.',
    icon: Building2,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about group travel from Hyderabad to Srisailam.',
  },
  {
    title: 'Srisailam Multi-Day Trip',
    text: 'Planning more than one day for the temple and nearby places? Share your plan and stay schedule.',
    icon: Clock,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a multi-day Srisailam trip from Hyderabad.',
  },
]

const attractions = [
  {
    name: 'Sri Mallikarjuna Swamy Temple',
    text: 'One of the well-known Shiva temples in South India and the main reason many travellers plan a Srisailam journey.',
    image: '/images/srisailam-pilgrimage-tour.webp',
    alt: 'Temple tower and river views at Srisailam in Andhra Pradesh',
  },
  {
    name: 'Bhramaramba Devi Temple',
    text: 'The temple of Bhramaramba Devi stands with the Mallikarjuna temple complex and is part of the Srisailam visit for many pilgrims.',
    image: '/images/single-temple-pilgrimage.webp',
    alt: 'South Indian temple tower and courtyard with stone pillars',
  },
  {
    name: 'Srisailam Dam',
    text: 'A large dam across the Krishna river, set among the forested hills of the Nallamala range.',
    image: '/images/srisailam-dam-reservoir.webp',
    alt: 'Dam wall across a wide green river reservoir with dry forested hills around it',
  },
  {
    name: 'Pathala Ganga',
    text: 'A river ghat on the Krishna river near Srisailam, reached by steps, where visitors often stop during the trip.',
    image: '/images/pathala-ganga-river-ghat.webp',
    alt: 'River with stone steps, boats and pilgrims near a temple town in South India',
  },
  {
    name: 'Srisailam Ropeway',
    text: 'A ropeway connection over the river gorge. Timings, operation and tickets are managed by the operators.',
    image: '/images/srisailam-ropeway-forest.webp',
    alt: 'Ropeway cabin above a green forest gorge beside a river in South India',
  },
  {
    name: 'Akkamahadevi Caves',
    text: 'Rock-cut caves near the river, usually reached by boat. Access depends on the operators and river conditions.',
    image: '/images/srisailam-akkamahadevi-caves.webp',
    alt: 'Rock-cut cave entrance in a rocky hillside beside a river in South India',
  },
  {
    name: 'Srisailam Tiger Reserve',
    text: 'The forest around Srisailam is part of a tiger reserve. Forest routes and entry are controlled by the authorities.',
    image: '/images/srisailam-tiger-reserve-forest.webp',
    alt: 'Dry deciduous forest hills with tall trees and a winding forest road',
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
    text: 'A comfortable category for a temple trip with a small family.',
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
    text: 'A larger vehicle option for group pilgrimage travel enquiries.',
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
    text: 'Send your pickup location, travel date and trip type in one message.',
  },
  {
    icon: RouteIcon,
    title: 'One-Way and Round-Trip Enquiries',
    text: 'Tell us which journey type you need and we will discuss it with you.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share your passenger count and luggage needs before you decide.',
  },
  {
    icon: MapPin,
    title: 'Pilgrimage Journey Discussions',
    text: 'Talk about the temple visit and the places you want to cover.',
  },
  {
    icon: Send,
    title: 'Direct Communication',
    text: 'Discuss your travel requirements with our team before you confirm.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Pickup and Date',
    text: 'Send your pickup location in Hyderabad and your travel date.',
  },
  {
    number: '02',
    title: 'Select Your Vehicle',
    text: 'Choose your preferred vehicle category for the journey.',
  },
  {
    number: '03',
    title: 'Discuss Your Trip Type',
    text: 'Talk about one-way or round trip and your sightseeing plans.',
  },
  {
    number: '04',
    title: 'Confirm the Details',
    text: 'Confirm the booking details directly with SM Cabs & Tours.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Srisailam?',
    a: 'Send your pickup location in Hyderabad, travel date, passenger count and preferred vehicle through WhatsApp. Our team will discuss availability and the fare with you before you confirm.',
  },
  {
    q: 'Can I book a one-way cab from Hyderabad to Srisailam?',
    a: 'Yes. You can enquire about a one-way journey by sharing your pickup point, travel date and drop location in Srisailam.',
  },
  {
    q: 'Can I enquire about a round-trip cab?',
    a: 'Yes. Share your travel date and return date. Our team will discuss the round-trip arrangement and the fare with you.',
  },
  {
    q: 'Can I visit Mallikarjuna Swamy Temple by cab?',
    a: 'Our team accepts transportation enquiries for a Srisailam temple visit. Darshan timings, tickets and queue arrangements are handled by the temple authorities.',
  },
  {
    q: 'Can I include Pathala Ganga in my Srisailam trip?',
    a: 'You can share the places you want to visit, including Pathala Ganga, while sending your enquiry. Our team will discuss the route and timings with you. Access and local arrangements depend on the site authorities.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your travel date is confirmed by our team.',
  },
  {
    q: 'Can families and groups enquire about Srisailam trips?',
    a: 'Yes. Share your passenger count and luggage requirements so the team can discuss a suitable vehicle category for your family or group.',
  },
  {
    q: 'Can I plan a multi-day Srisailam journey?',
    a: 'You can enquire about a multi-day journey. Share your travel dates, the places you want to cover and your stay plan to discuss the arrangement.',
  },
  {
    q: 'How can I get the Hyderabad to Srisailam cab fare?',
    a: 'Send your pickup location, travel date, trip type and preferred vehicle through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'How do I contact SM Cabs & Tours?',
    a: `You can message us on WhatsApp or call ${company.phoneDisplay}. Our team will help you with your Hyderabad to Srisailam travel enquiry.`,
  },
]

const relatedDestinations = [
  { name: 'Hyderabad to Tirupati Cab', href: '/destinations#tirupati' },
  { name: 'Hyderabad to Srikalahasti Cab', href: '/destinations#srikalahasti' },
  { name: 'Hyderabad to Yadagirigutta Cab', href: '/destinations#yadagirigutta' },
  { name: 'Hyderabad to Basara Cab', href: '/destinations#basara' },
  { name: 'Hyderabad to Bhadrachalam Cab', href: '/destinations#bhadrachalam' },
]

const baseMessage = 'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Srisailam cab.'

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
    destination: 'Srisailam',
    travelDate: '',
    returnDate: '',
    passengers: '',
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
      document.getElementById(`sri-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Srisailam'}`,
      `Travel date: ${form.travelDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      form.tripType && `Trip type: ${form.tripType}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="sri-hero-pickup">
          Pickup Location
        </label>
        <input
          id="sri-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Gachibowli"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'sri-hero-pickup-error' : undefined}
        />
        {errorText('sri-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-destination">
          Destination
        </label>
        <input
          id="sri-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-travelDate">
          Travel Date
        </label>
        <input
          id="sri-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'sri-hero-travelDate-error' : undefined}
        />
        {errorText('sri-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="sri-hero-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-tripType">
          Trip Type
        </label>
        <select
          id="sri-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'sri-hero-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('sri-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-passengers">
          Number of Passengers
        </label>
        <select
          id="sri-hero-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className="field"
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="sri-hero-vehicle">
          Preferred Vehicle
        </label>
        <select
          id="sri-hero-vehicle"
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
        <label className="label" htmlFor="sri-hero-name">
          Name
        </label>
        <input
          id="sri-hero-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'sri-hero-name-error' : undefined}
        />
        {errorText('sri-hero-name-error', errors, 'name')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="sri-hero-mobile">
          Mobile Number
        </label>
        <input
          id="sri-hero-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'sri-hero-mobile-error' : undefined}
        />
        {errorText('sri-hero-mobile-error', errors, 'mobile')}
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

function SrisailamEnquiryForm() {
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
      document.getElementById(`sri-${firstError}`)?.focus()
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
        <label className="label" htmlFor="sri-name">
          Full Name
        </label>
        <input
          id="sri-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'sri-name-error' : undefined}
        />
        {errorText('sri-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="sri-mobile">
          Mobile Number
        </label>
        <input
          id="sri-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'sri-mobile-error' : undefined}
        />
        {errorText('sri-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="sri-pickup">
          Pickup Location
        </label>
        <input
          id="sri-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Madhapur, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'sri-pickup-error' : undefined}
        />
        {errorText('sri-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="sri-tripType">
          Trip Type
        </label>
        <select
          id="sri-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'sri-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('sri-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="sri-travelDate">
          Travel Date
        </label>
        <input
          id="sri-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'sri-travelDate-error' : undefined}
        />
        {errorText('sri-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="sri-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="sri-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="sri-travellers">
          Number of Travellers
        </label>
        <select
          id="sri-travellers"
          value={form.travellers}
          onChange={update('travellers')}
          className="field"
        >
          <option value="">Select travellers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="sri-vehicle">
          Preferred Vehicle
        </label>
        <select id="sri-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="sri-sightseeing">
          Sightseeing Requirements
        </label>
        <input
          id="sri-sightseeing"
          type="text"
          value={form.sightseeing}
          onChange={update('sightseeing')}
          placeholder="For example, Srisailam Dam, Pathala Ganga"
          className="field"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="sri-message">
          Additional Message
        </label>
        <textarea
          id="sri-message"
          rows="3"
          value={form.message}
          onChange={update('message')}
          placeholder="Tell us about your temple visit, luggage or any other requirement."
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

export default function SrisailamCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Temple tower above the wooded hills and the Krishna river near Srisailam at golden hour"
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
              <li className="text-white/85">Hyderabad to Srisailam</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Hyderabad to Srisailam Cab Booking
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Srisailam Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a spiritual journey to Srisailam from Hyderabad? Travel with SM Cabs &amp; Tours.
                Enquire about one-way and round-trip cab bookings, family journeys and convenient
                transportation for your Srisailam temple visit.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to book a Hyderabad to Srisailam cab.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Srisailam Cab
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
                  Hyderabad to Srisailam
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
            'Temple Visit Cab Enquiries',
            'One-Way and Round Trip',
            'Family and Group Travel',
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
      <section id="about-srisailam" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Plan Your Hyderabad to Srisailam Journey</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Srisailam is a temple town in the Nallamala hills of Andhra Pradesh, and many travellers
                from Hyderabad plan the journey for a Mallikarjuna Swamy Temple visit. SM Cabs &amp; Tours
                accepts cab enquiries for this route.
              </p>
              <p>
                You can enquire about a one-way journey or a round-trip taxi, depending on your plan. If you
                return to Hyderabad on the same day or stay for more days, share your dates so our team can
                discuss the arrangement with you.
              </p>
              <p>
                Families and groups often travel together for darshan. Send your passenger count, luggage
                needs and preferred vehicle category, and the team will discuss suitable options. For a
                larger group, ask about the Innova Crysta, Tempo Traveller and Bus categories.
              </p>
              <p>
                Multi-day travel enquiries are also accepted. Share the temple visit, the sightseeing
                places you have in mind and your stay plan. Read more about our{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation cab services
                </a>{' '}
                and{' '}
                <a
                  href="/pilgrimage-tour-packages-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  pilgrimage tour services
                </a>
                , or see all{' '}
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
                src="/images/srisailam-dam-reservoir.webp"
                alt="Dam wall across a wide green river reservoir with forested hills around Srisailam"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange/40 bg-orange/10 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-orange">Starting Fare</p>
                <p className="mt-1 font-display text-base font-extrabold text-navy">₹4,500</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate">Final fare depends on the vehicle and the date.</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Srisailam</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Contact</p>
                <p className="mt-1 text-sm font-semibold text-navy">{company.phoneDisplay}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Booking options */}
      <section id="booking-options" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Cab Booking Options</p>
            <h2 className="mt-3 display-title">Choose Your Srisailam Cab Booking</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts with a WhatsApp enquiry, and the team
              confirms the details with you.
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
      <section id="srisailam-attractions" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Places Around Srisailam</p>
            <h2 className="mt-3 display-title">
              Srisailam Tourist and Pilgrimage Attractions
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Many journeys to Srisailam include a temple visit and a few nearby places. Tell us what you
              want to cover so the team can plan the travel details with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((item, index) => (
              <Reveal key={item.name} delay={index * 40}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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
                    <h3 className="font-display text-base font-bold leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate">{item.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to include ${item.name} in my Hyderabad to Srisailam trip.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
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
            Additional sightseeing stops and access arrangements should be discussed during booking. Access
            to sites, permits and tickets are managed by the respective authorities, and are not promised
            here.
          </p>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Vehicle for Your Srisailam Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Select your preferred vehicle category while sending your enquiry. Our team confirms the
              available options for your travel date.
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Srisailam trip.`,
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
            <h2 className="mt-3 display-title">Cab Enquiries Made Simple</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us how you plan the journey. Our team discusses the details with you before you decide.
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
            <h2 className="mt-3 display-title">Four Simple Steps to Book Your Srisailam Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is all it takes to discuss your journey.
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
      <section id="srisailam-enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Travel Enquiry</p>
            <h2 className="mt-3 display-title">Book Your Hyderabad to Srisailam Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with the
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
                List the places you want to see near Srisailam.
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
              <SrisailamEnquiryForm />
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
              Have a different question about a Srisailam journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Hyderabad to Srisailam cab booking.',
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
              Planning more temple journeys? Explore these destinations with SM Cabs &amp; Tours.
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
              href="/pilgrimage-tour-packages-hyderabad"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Pilgrimage tour services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Forested hills of the Nallamala range near Srisailam with a winding forest road"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Srisailam Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Plan Your Hyderabad to Srisailam Journey
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Ready for your Srisailam temple visit? Share your travel requirements and enquire about a
              suitable cab with SM Cabs &amp; Tours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book a Hyderabad to Srisailam cab.',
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
              <a href="#srisailam-enquiry" className="font-semibold text-orange underline underline-offset-4">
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
