import { useState } from 'react'
import {
  ArrowRight,
  Briefcase,
  Bus,
  Car,
  Check,
  ChevronRight,
  Clock,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/tirupati-hyderabad-cab-hero-highway.webp'
const ctaImage = '/images/tirupati-hyderabad-return-journey.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Tirupati to Hyderabad cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Pilgrimage Return Travel',
  'Tirupati Pickup Enquiries',
  'Hyderabad Airport Transfer Enquiries',
]

const journeyTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const airportOptions = ['No', 'Yes']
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
    title: 'One-Way Cab Service',
    text: 'Enquire about a single journey from Tirupati to Hyderabad, without a return trip in the same cab.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab travelling on an open highway on a one-way journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Tirupati to Hyderabad.',
  },
  {
    title: 'Round-Trip Cab Service',
    text: 'Plan a return journey with your preferred travel dates. Share the day you want to come back to Tirupati.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with green fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab between Tirupati and Hyderabad.',
  },
  {
    title: 'Pilgrimage Return Cab',
    text: 'Enquire about the return journey after your Tirupati and Tirumala visit, with a pickup point you discuss with our team.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Pilgrims with luggage beside a cab after a temple visit',
    icon: Landmark,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a return cab from Tirupati to Hyderabad after my pilgrimage visit.',
  },
  {
    title: 'Family Travel Cab',
    text: 'Explore vehicle options for a family journey. Share the passenger count and the luggage details first.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage walking towards a cab before a journey',
    icon: Users,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a family cab from Tirupati to Hyderabad.',
  },
  {
    title: 'Business Travel Cab',
    text: 'Enquire about travel arrangements for meetings and professional commitments in Hyderabad.',
    image: '/images/business-meeting-travel-cab.webp',
    alt: 'Business traveller with a laptop bag beside a sedan cab outside an office building',
    icon: Briefcase,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a business travel cab from Tirupati to Hyderabad.',
  },
]

const pickupAreas = [
  'Tirupati Railway Station',
  'Tirupati Bus Stand',
  'Alipiri',
  'Tiruchanur',
  'Renigunta',
  'Kapila Theertham',
  'Srinivasa Mangapuram',
  'Tirupati city centre',
]

const dropAreas = [
  'Hitech City',
  'Gachibowli',
  'Madhapur',
  'Kondapur',
  'Kukatpally',
  'Ameerpet',
  'Secunderabad',
  'LB Nagar',
  'Uppal',
  'Shamshabad',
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
    text: 'A comfortable category for a couple, a small family or a business trip.',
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

const reasons = [
  {
    icon: RouteIcon,
    title: 'Outstation Cab Enquiries',
    text: 'Send your journey details for the Tirupati to Hyderabad route and our team will reply.',
  },
  {
    icon: Car,
    title: 'One-Way and Round-Trip Enquiry Options',
    text: 'Ask about a single journey or a return trip with the same cab.',
  },
  {
    icon: Landmark,
    title: 'Pilgrimage and Family Travel Planning',
    text: 'Share your visit plan, the passenger count and the luggage before you choose a category.',
  },
  {
    icon: Bus,
    title: 'Multiple Vehicle Category Enquiries',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Booking Assistance',
    text: 'Send your details in one message and keep the conversation in one place.',
  },
  {
    icon: MapPin,
    title: 'Customized Pickup and Drop Enquiries',
    text: 'Give us an address or a landmark in Tirupati and Hyderabad so the route can be discussed.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Pickup and Drop Details',
    text: 'Send your pickup area in Tirupati, your drop area in Hyderabad and your travel date.',
  },
  {
    number: '02',
    title: 'Choose Your Vehicle Preference',
    text: 'Choose a category that fits your group and luggage.',
  },
  {
    number: '03',
    title: 'Confirm Fare and Availability',
    text: 'Our team checks the route, the fare and the vehicle availability for your dates.',
  },
  {
    number: '04',
    title: 'Finalize Your Booking',
    text: 'The enquiry becomes a booking only after SM Cabs & Tours verifies and accepts it.',
  },
]

const faqs = [
  {
    q: 'Can I book a cab from Tirupati to Hyderabad?',
    a: 'Yes. You can send an enquiry for a Tirupati to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
  },
  {
    q: 'Do you provide one-way cab enquiries?',
    a: 'Yes. Choose One Way as the journey type and share your pickup and drop details. Our team will confirm the fare and the availability for your date.',
  },
  {
    q: 'Can I enquire about a round-trip cab?',
    a: 'You can enquire about a round trip between Tirupati and Hyderabad. Share your travel date and return date, and our team will discuss the arrangement with you.',
  },
  {
    q: 'Can I arrange a cab after Tirumala darshan?',
    a: 'You can plan a return journey after your darshan and give a pickup time in the enquiry. Our team will check the vehicle availability for that time. Darshan tickets and temple arrangements are not part of the cab service.',
  },
  {
    q: 'Can I request pickup from Tirumala?',
    a: 'You can ask for a pickup point in Tirumala in your enquiry. Pickup inside restricted areas, and the vehicle access allowed there, depend on the local rules and the permissions in force. Our team will confirm what is possible.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your date is confirmed by our team.',
  },
  {
    q: 'Can I travel directly to Hyderabad Airport?',
    a: 'Yes. Select Yes for Airport Transfer Required in the form and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
  },
  {
    q: 'Can families and groups enquire about cabs?',
    a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
  },
  {
    q: 'How can I check the cab fare?',
    a: `Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
  {
    q: 'How do I confirm my Tirupati to Hyderabad cab booking?',
    a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'The return direction of this route, with Hyderabad pickup enquiries.',
    image: '/images/tirupati-cab-hero-tirumala-hills.webp',
    alt: 'Tirumala hills above the temple town of Tirupati',
    href: '/hyderabad-to-tirupati-cab',
  },
  {
    name: 'Vijayawada to Hyderabad Cab Service',
    text: 'Outstation cab enquiries from Vijayawada to Hyderabad.',
    image: '/images/vijayawada-tour-destination.webp',
    alt: 'River and city view in Vijayawada with green hills in the distance',
    href: '/vijayawada-to-hyderabad-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Pilgrimage and forest travel enquiries to Srisailam.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Temple and the Krishna river at Srisailam with forested hills',
    href: '/hyderabad-to-srisailam-cab',
  },
  {
    name: 'Hyderabad to Visakhapatnam Cab Service',
    text: 'Coastal travel enquiries to Vizag and its beaches.',
    image: '/images/visakhapatnam-cab-hero-rk-beach.webp',
    alt: 'Beach and blue sea at Visakhapatnam',
    href: '/hyderabad-to-visakhapatnam-cab',
  },
  {
    name: 'Hyderabad to Araku Cab Service',
    text: 'Valley, coffee hills and Borra Caves travel enquiries.',
    image: '/images/araku-cab-hero-coffee-hills.webp',
    alt: 'Green coffee-covered hills in the Araku valley region',
    href: '/hyderabad-to-araku-cab',
  },
]

const baseMessage =
  'Hello SM Cabs and Tours, I would like to enquire about a Tirupati to Hyderabad cab.'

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
    pickup: 'Tirupati',
    destination: 'Hyderabad',
    travelDate: '',
    returnDate: '',
    passengers: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.destination.trim()) next.destination = 'Please enter your destination.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.returnDate && form.returnDate < form.travelDate)
      next.returnDate = 'The return date cannot be before the travel date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`tirupati-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Hyderabad'}`,
      `Travel date: ${form.travelDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="tirupati-hero-pickup">
          Pickup Location
        </label>
        <input
          id="tirupati-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'tirupati-hero-pickup-error' : undefined}
        />
        {errorText('tirupati-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-hero-destination">
          Destination
        </label>
        <input
          id="tirupati-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'tirupati-hero-destination-error' : undefined}
        />
        {errorText('tirupati-hero-destination-error', errors, 'destination')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-hero-travelDate">
          Travel Date
        </label>
        <input
          id="tirupati-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'tirupati-hero-travelDate-error' : undefined}
        />
        {errorText('tirupati-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-hero-returnDate">
          Return Date <span className="font-normal text-slate">(optional)</span>
        </label>
        <input
          id="tirupati-hero-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className={inputClass('returnDate')}
          aria-invalid={errors.returnDate ? 'true' : undefined}
          aria-describedby={errors.returnDate ? 'tirupati-hero-returnDate-error' : undefined}
        />
        {errorText('tirupati-hero-returnDate-error', errors, 'returnDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="tirupati-hero-passengers">
          Passengers
        </label>
        <select
          id="tirupati-hero-passengers"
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

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Submit Enquiry
        </button>
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry, not a confirmed
          booking.
        </p>
      </div>
    </form>
  )
}

function TirupatiEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickupCity: 'Tirupati',
    pickupAddress: '',
    destinationCity: 'Hyderabad',
    dropAddress: '',
    tripType: '',
    travelDate: '',
    pickupTime: '',
    returnDate: '',
    passengers: '',
    vehicle: '',
    airportTransfer: 'No',
    flightNumber: '',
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
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (!form.pickupCity.trim()) next.pickupCity = 'Please enter your pickup city.'
    if (!form.pickupAddress.trim())
      next.pickupAddress = 'Please enter your pickup address or landmark.'
    if (!form.destinationCity.trim())
      next.destinationCity = 'Please enter your destination city.'
    if (!form.dropAddress.trim()) next.dropAddress = 'Please enter your drop address or landmark.'
    if (!form.tripType) next.tripType = 'Please choose a journey type.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (!form.pickupTime) next.pickupTime = 'Please select your pickup time.'
    if (form.tripType === 'Round Trip' && !form.returnDate)
      next.returnDate = 'Please select your return date.'
    else if (form.returnDate && form.travelDate && form.returnDate < form.travelDate)
      next.returnDate = 'The return date cannot be before the travel date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`tirupati-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup city: ${form.pickupCity || 'Tirupati'}`,
      `Pickup address or landmark: ${form.pickupAddress}`,
      `Destination city: ${form.destinationCity || 'Hyderabad'}`,
      `Drop address or landmark: ${form.dropAddress}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      `Pickup time: ${form.pickupTime}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return date: ${form.returnDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Vehicle preference: ${form.vehicle}`,
      `Airport transfer required: ${form.airportTransfer}`,
      form.airportTransfer === 'Yes' &&
        form.flightNumber &&
        `Flight number: ${form.flightNumber}`,
      form.requirements && `Additional requirements: ${form.requirements}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setStatus('Your enquiry is ready in WhatsApp. Send the message to reach our team.')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="tirupati-name">
          Full Name
        </label>
        <input
          id="tirupati-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'tirupati-name-error' : undefined}
        />
        {errorText('tirupati-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-mobile">
          Mobile Number
        </label>
        <input
          id="tirupati-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'tirupati-mobile-error' : undefined}
        />
        {errorText('tirupati-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-pickupCity">
          Pickup City
        </label>
        <input
          id="tirupati-pickupCity"
          type="text"
          value={form.pickupCity}
          onChange={update('pickupCity')}
          className={inputClass('pickupCity')}
          aria-invalid={errors.pickupCity ? 'true' : undefined}
          aria-describedby={errors.pickupCity ? 'tirupati-pickupCity-error' : undefined}
        />
        {errorText('tirupati-pickupCity-error', errors, 'pickupCity')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-pickupAddress">
          Pickup Address or Landmark
        </label>
        <input
          id="tirupati-pickupAddress"
          type="text"
          value={form.pickupAddress}
          onChange={update('pickupAddress')}
          placeholder="For example, Alipiri, Tirupati"
          className={inputClass('pickupAddress')}
          aria-invalid={errors.pickupAddress ? 'true' : undefined}
          aria-describedby={errors.pickupAddress ? 'tirupati-pickupAddress-error' : undefined}
        />
        {errorText('tirupati-pickupAddress-error', errors, 'pickupAddress')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-destinationCity">
          Destination City
        </label>
        <input
          id="tirupati-destinationCity"
          type="text"
          value={form.destinationCity}
          onChange={update('destinationCity')}
          className={inputClass('destinationCity')}
          aria-invalid={errors.destinationCity ? 'true' : undefined}
          aria-describedby={
            errors.destinationCity ? 'tirupati-destinationCity-error' : undefined
          }
        />
        {errorText('tirupati-destinationCity-error', errors, 'destinationCity')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-dropAddress">
          Drop Address or Landmark
        </label>
        <input
          id="tirupati-dropAddress"
          type="text"
          value={form.dropAddress}
          onChange={update('dropAddress')}
          placeholder="For example, Hitech City, Hyderabad"
          className={inputClass('dropAddress')}
          aria-invalid={errors.dropAddress ? 'true' : undefined}
          aria-describedby={errors.dropAddress ? 'tirupati-dropAddress-error' : undefined}
        />
        {errorText('tirupati-dropAddress-error', errors, 'dropAddress')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-tripType">
          Journey Type
        </label>
        <select
          id="tirupati-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'tirupati-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('tirupati-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-travelDate">
          Travel Date
        </label>
        <input
          id="tirupati-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'tirupati-travelDate-error' : undefined}
        />
        {errorText('tirupati-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-pickupTime">
          Pickup Time
        </label>
        <input
          id="tirupati-pickupTime"
          type="time"
          value={form.pickupTime}
          onChange={update('pickupTime')}
          className={inputClass('pickupTime')}
          aria-invalid={errors.pickupTime ? 'true' : undefined}
          aria-describedby={errors.pickupTime ? 'tirupati-pickupTime-error' : undefined}
        />
        {errorText('tirupati-pickupTime-error', errors, 'pickupTime')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-returnDate">
          Return Date{' '}
          <span className="font-normal text-slate">
            {form.tripType === 'Round Trip' ? '' : '(for round trips)'}
          </span>
        </label>
        <input
          id="tirupati-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          disabled={form.tripType !== 'Round Trip'}
          className={`${inputClass('returnDate')} disabled:cursor-not-allowed disabled:bg-mist disabled:text-slate`}
          aria-invalid={errors.returnDate ? 'true' : undefined}
          aria-describedby={errors.returnDate ? 'tirupati-returnDate-error' : undefined}
        />
        {errorText('tirupati-returnDate-error', errors, 'returnDate')}
      </div>

      <div>
        <label className="label" htmlFor="tirupati-passengers">
          Number of Passengers
        </label>
        <select
          id="tirupati-passengers"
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
        <label className="label" htmlFor="tirupati-vehicle">
          Vehicle Preference
        </label>
        <select
          id="tirupati-vehicle"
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
        <label className="label" htmlFor="tirupati-airportTransfer">
          Airport Transfer Required?
        </label>
        <select
          id="tirupati-airportTransfer"
          value={form.airportTransfer}
          onChange={update('airportTransfer')}
          className="field"
        >
          {airportOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      {form.airportTransfer === 'Yes' && (
        <div>
          <label className="label" htmlFor="tirupati-flightNumber">
            Flight Number <span className="font-normal text-slate">(optional)</span>
          </label>
          <input
            id="tirupati-flightNumber"
            type="text"
            value={form.flightNumber}
            onChange={update('flightNumber')}
            placeholder="For example, 6E 1234"
            className="field"
          />
        </div>
      )}

      <div className="sm:col-span-2">
        <label className="label" htmlFor="tirupati-requirements">
          Additional Requirements
        </label>
        <textarea
          id="tirupati-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, a Tirumala pickup point, luggage, a stop on the way or a return plan."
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
            'This form opens WhatsApp with your details filled in. No information is stored on this website. Vehicle availability and fares are confirmed by our team.'}
        </p>
      </div>
    </form>
  )
}

export default function TirupatiToHyderabadCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="White sedan cab on a highway near Tirupati with the Tirumala hills in the distance"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/88 to-navy/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/25 to-navy/50" />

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
              <li className="text-white/85">Tirupati to Hyderabad</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                SM Cabs &amp; Tours – Outstation Cab Services
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: '130ms' }}
              >
                Tirupati to Hyderabad Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning your journey from Tirupati to Hyderabad? Travel with SM Cabs &amp; Tours.
                Enquire about outstation cab options for pilgrimage visitors, families, business
                travellers and personal journeys.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to plan a Tirupati to Hyderabad cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Cab
                </a>
                <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                  WhatsApp Enquiry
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
                  Quick Cab Enquiry
                </p>
                <h2 className="mt-2 font-display text-lg font-extrabold text-navy sm:text-xl">
                  Tirupati to Hyderabad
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
            'Tirupati to Hyderabad Route',
            'One-Way and Round Trip',
            'Airport Transfer Enquiries',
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
      <section id="about-route" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">
              Outstation Cab Enquiries from Tirupati to Hyderabad
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Many travellers reach Tirupati for a Tirumala visit and then continue the journey
                home to Hyderabad. Some come for family functions, some for work, and some for a
                short personal trip.
              </p>
              <p>
                SM Cabs &amp; Tours accepts outstation cab enquiries for this route. You can ask
                about a one-way journey from Tirupati to Hyderabad, or a round trip that brings you
                back on a date you choose.
              </p>
              <p>
                Pilgrimage visitors can share the darshan plan, the pickup point and the time they
                expect to be ready. Families and personal travellers can add the passenger count and
                the luggage details so the team can discuss a suitable vehicle category.
              </p>
              <p>
                Business and professional travellers can send the office address and the meeting
                schedule. Airport transfer enquiries are also accepted if a flight from Hyderabad is
                part of your plan.
              </p>
              <p>
                Pickup and drop points can be customized. Give a specific address or a landmark in
                Tirupati and in Hyderabad, and our team will discuss the pickup and drop arrangement
                with you.
              </p>
              <p>
                Read more about our{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation cab services
                </a>
                , the{' '}
                <a
                  href="/hyderabad-to-tirupati-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Hyderabad to Tirupati route
                </a>{' '}
                and{' '}
                <a
                  href="/airport-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  airport cab services in Hyderabad
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Journey time, distance and fare depend on your pickup point, the route, the stops
                and the vehicle. Share your details with our team to discuss the fare and the
                availability.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About This Route
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/tirupati-hyderabad-return-journey.webp"
                alt="Driver loading luggage into a white cab for a family returning from Tirupati"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Tirupati to Hyderabad</p>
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

      {/* Booking options */}
      <section id="booking-options" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Cab Booking Options</p>
            <h2 className="mt-3 display-title">Choose Your Tirupati to Hyderabad Travel Option</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your journey. Each option starts a WhatsApp enquiry, and our
              team replies with the details.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bookingOptions.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]">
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
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-orange">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{item.text}</p>
                    <a
                      href={waLink(item.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pickup locations */}
      <section id="pickup-locations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Pickup in Tirupati</p>
            <h2 className="mt-3 display-title">Popular Pickup Locations in Tirupati</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              You can ask for a pickup from different parts of Tirupati. Tell us the area, the street
              or a nearby landmark. Pickup availability and the exact pickup point are confirmed
              during the enquiry.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              Are you staying near the temple town or in another part of the city? Add the address in
              the enquiry form and our team will discuss the pickup point with you.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I would like to enquire about a pickup location in Tirupati for a Hyderabad cab.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Ask About a Pickup Point
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {pickupAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-mist px-4 py-3 text-sm font-semibold text-navy"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate">
              This list shows common enquiry areas only. It is not a list of confirmed pickup
              points.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tirumala section */}
      <section id="tirumala-pickup" className="scroll-mt-24 bg-white pb-16 sm:pb-20 lg:pb-24">
        <div className="container-x">
          <div className="overflow-hidden rounded-[28px] border border-navy/10 bg-mist">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="order-2 p-6 sm:p-9 lg:order-1 lg:p-10">
                <p className="section-label">Tirumala Pickup Enquiries</p>
                <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-navy sm:text-[32px]">
                  Returning from Tirumala to Hyderabad
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
                  Many visitors complete the darshan at Tirumala and travel to Hyderabad on the same
                  day or the next day. You can send an enquiry for this return journey and give the
                  time you expect to be ready.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate">
                  {[
                    'Tirumala to Hyderabad travel enquiries',
                    'Pickup requirements after darshan',
                    'Return journey planning for a family or a group',
                    'Pickup coordination based on your preferred location',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-xl border border-orange/30 bg-orange/5 p-4 text-[12.5px] leading-relaxed text-navy">
                  Pickup inside restricted areas, and the vehicle access allowed on the hill, are
                  subject to the applicable local rules and permissions. Our team will confirm the
                  pickup point that is possible for your date.
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-slate">
                  Darshan tickets, special entry and temple arrangements are not part of the cab
                  service. Please arrange these separately.
                </p>

                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to enquire about a Tirumala to Hyderabad cab after darshan.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                  Enquire About a Tirumala Pickup
                </a>
              </div>

              <figure className="order-1 lg:order-2">
                <img
                  src="/images/tirumala-venkateswara-temple.webp"
                  alt="Temple towers and the hills of Tirumala above the town of Tirupati"
                  width="1184"
                  height="880"
                  loading="lazy"
                  className="h-[260px] w-full object-cover sm:h-[340px] lg:h-full"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Drop locations */}
      <section id="drop-locations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Drop in Hyderabad</p>
            <h2 className="mt-3 display-title">Popular Drop Locations in Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Hyderabad is a large city, and your drop point matters. These are common destination
              areas that travellers ask about. You can give a specific address or landmark in the
              enquiry form.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              A drop at a hotel, an office, a hospital or a home address can be discussed with our
              team. Drop coverage is confirmed during the enquiry.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I would like to enquire about a drop location in Hyderabad for a Tirupati cab.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Ask About a Drop Point
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {dropAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-semibold text-navy"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate">
              This list shows common enquiry areas only. It is not a list of confirmed drop points
              or guaranteed coverage.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Airport transfers */}
      <section id="airport-transfers" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src="/images/airport-cab-terminal-dusk.webp"
          alt="White sedan cab waiting outside an airport terminal in the evening"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/90" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />

        <div className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              Hyderabad Airport Transfers
            </p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              Tirupati and Rajiv Gandhi International Airport
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75 sm:text-base">
              Travellers from Tirupati often need a cab to Rajiv Gandhi International Airport at
              Shamshabad. You can send an enquiry for this journey, and for the return trip from the
              airport to Tirupati.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-base">
              Add your pickup date and time, the terminal if you know it, and your flight number as
              an optional field. If your flight time changes, tell our team so the plan can be
              discussed again.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-white/80">
              {[
                'Tirupati to Hyderabad Airport enquiries',
                'Hyderabad Airport to Tirupati enquiries',
                'Flight date and pickup time details',
                'Flight number as an optional enquiry field',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn-primary">
                <Plane className="h-4 w-4" aria-hidden="true" />
                Airport Transfer Enquiry
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-white/55">
              Airport transfers, pickup timings and vehicle availability require confirmation from
              our team. An enquiry does not confirm a transfer.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Details to send for an airport enquiry
              </h3>
              <ul className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-white/75">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Pickup date and pickup time
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Pickup address in Tirupati or the airport terminal
                </li>
                <li className="flex items-start gap-2.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Passenger count and luggage details
                </li>
                <li className="flex items-start gap-2.5">
                  <Plane className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  Flight number, if you have it
                </li>
              </ul>
              <a
                href="#enquiry"
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-orange underline underline-offset-4"
              >
                Go to the enquiry form
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Suitable Cab for Your Route</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose a vehicle category while sending your enquiry. Our team confirms the options
              available for your travel dates.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 50}>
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
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Tirupati to Hyderabad trip.`,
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
                  Share your passenger count and luggage details. Our team will help you discuss a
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
      <section id="why-us" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Why Choose SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Why Choose SM Cabs &amp; Tours for This Route?</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your plan with our team. We discuss the details before you decide.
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

      {/* Booking process */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Process</p>
            <h2 className="mt-3 display-title">Book Your Cab in Four Steps</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A booking is confirmed only after SM Cabs &amp; Tours verifies and accepts the
              enquiry.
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

      {/* Enquiry form */}
      <section id="enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Cab Enquiry</p>
            <h2 className="mt-3 display-title">Tirupati to Hyderabad Enquiry Form</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with
              the available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Tirupati and a drop landmark in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date and the pickup time.
              </li>
              <li className="flex items-start gap-2.5">
                <Plane className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Select the airport transfer option if a flight is part of your plan.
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
              <TirupatiEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Tirupati to Hyderabad Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Tirupati to Hyderabad cab booking.',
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

      {/* Related routes */}
      <section id="related-routes" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Related Routes</p>
            <h2 className="mt-3 display-title">Explore More Outstation Cab Services</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Planning more journeys? Explore these cab services with SM Cabs &amp; Tours.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRoutes.map((item, index) => (
              <Reveal key={item.name} delay={index * 40}>
                <a
                  href={item.href}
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
                    <h3 className="font-display text-[14.5px] font-bold leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate">{item.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition group-hover:gap-2.5 group-hover:text-navy">
                      View cab service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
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
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Family with luggage beside a white cab before the journey from Tirupati to Hyderabad"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Tirupati to Hyderabad Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Returning from Tirupati to Hyderabad?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Contact SM Cabs &amp; Tours to enquire about outstation cab options for your return
              journey.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={company.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                WhatsApp Now
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Or{' '}
              <a href="#enquiry" className="font-semibold text-orange underline underline-offset-4">
                fill the enquiry form
              </a>{' '}
              and send your details on WhatsApp.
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
