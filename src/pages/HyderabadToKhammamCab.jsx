import { useState } from 'react'
import {
  ArrowRight,
  Camera,
  Car,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/hyderabad-khammam-cab-hero-highway.webp'
const aboutImage = '/images/hyderabad-khammam-highway-journey.webp'
const ctaImage = '/images/khammam-hyderabad-cab-hero-highway.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Khammam cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Hyderabad City and Airport Pickups',
  'Khammam City, Bus Stand and Station Drops',
  'Family, Group and Pilgrimage Travel',
]

const journeyTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const purposeOptions = ['Personal', 'Family', 'Business', 'Pilgrimage', 'Sightseeing', 'Other']
const passengerOptions = [
  '1 passenger',
  '2 passengers',
  '3 to 4 passengers',
  '5 to 6 passengers',
  '7 to 12 passengers',
  'More than 12 passengers',
]

const travelOptions = [
  {
    title: 'One-Way Cab',
    text: 'For travellers who need a cab from Hyderabad to Khammam without a planned return journey.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad to Khammam.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers who need onward and return travel arrangements with the same cab.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Khammam.',
  },
  {
    title: 'Family Travel',
    text: 'For family visits, personal commitments and group journeys to Khammam and the towns around it.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage walking to a cab before an outstation trip',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a family cab from Hyderabad to Khammam.',
  },
  {
    title: 'Pilgrimage and Sightseeing Travel',
    text: 'For customers planning visits to nearby temples and attractions. Additional stops and arrangements must be confirmed separately.',
    image: '/images/pilgrimage-temple-travel.webp',
    alt: 'Travellers walking towards a South Indian temple on a pilgrimage trip',
    icon: Camera,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a pilgrimage or sightseeing trip from Hyderabad to Khammam.',
  },
]

const pickupAreas = [
  'Hitech City',
  'Gachibowli',
  'Madhapur',
  'Kondapur',
  'Kukatpally',
  'Miyapur',
  'Ameerpet',
  'Banjara Hills',
  'Jubilee Hills',
  'Secunderabad',
  'LB Nagar',
  'Uppal',
  'Shamshabad',
  'Rajiv Gandhi International Airport',
]

const dropAreas = [
  'Khammam City Centre',
  'Khammam Railway Station',
  'Khammam Bus Stand',
  'Wyra Road',
  'Mamillagudem',
  'Khanapuram Haveli',
  'NSP Camp',
  'Ballepalli',
  'Rotary Nagar',
  'Yellandu Cross Road',
]

const attractions = [
  {
    name: 'Khammam Fort',
    text: 'A historic fort overlooking parts of Khammam city, with old stone walls and a view across the town.',
    image: '/images/khammam-fort.webp',
    alt: 'Old stone fort wall and bastion of Khammam Fort on a low hill above the town',
  },
  {
    name: 'Lakaram Lake',
    text: 'A popular local recreation and waterfront area, with a walking path and open water in the middle of the city.',
    image: '/images/lakaram-lake-khammam.webp',
    alt: 'Calm water, stone walking path and a pavilion at Lakaram Lake in Khammam',
  },
  {
    name: 'Kusumanchi Temple',
    text: 'A historic temple destination near Khammam, with old stone architecture and a temple tank.',
    image: '/images/kusumanchi-temple-khammam.webp',
    alt: 'Carved stone gopuram and courtyard of a historic temple near Khammam',
  },
  {
    name: 'Nelakondapalli',
    text: 'An archaeological and historical destination associated with Buddhist heritage, with excavated ruins in a quiet village setting.',
    image: '/images/nelakondapalli-buddhist-site.webp',
    alt: 'Excavated brick ruins and a stupa base at the Nelakondapalli Buddhist site near Khammam',
  },
  {
    name: 'Kinnerasani Wildlife Sanctuary',
    text: 'A forest and wildlife destination in the wider region, with dry deciduous forest and quiet forest tracks.',
    image: '/images/kinnerasani-wildlife-sanctuary.webp',
    alt: 'Forest track through dense dry deciduous trees at Kinnerasani Wildlife Sanctuary',
  },
  {
    name: 'Kinnerasani Dam',
    text: 'A scenic water destination near the sanctuary, with forested hills on both sides of the reservoir.',
    image: '/images/kinnerasani-dam-khammam.webp',
    alt: 'Long dam across a wide river with forested hills at Kinnerasani near Khammam',
  },
  {
    name: 'Bhadrachalam',
    text: 'A well-known pilgrimage destination associated with Lord Rama, on the bank of the Godavari river.',
    image: '/images/bhadrachalam-cab-hero-temple-godavari.webp',
    alt: 'Temple beside the Godavari river at Bhadrachalam in Telangana',
  },
  {
    name: 'Papi Hills',
    text: 'A scenic Godavari-region destination, suitable for a separately planned extended trip from Khammam.',
    image: '/images/papi-hills-godavari.webp',
    alt: 'Forested hills rising from the Godavari river gorge at Papi Hills',
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for a small group and light luggage.',
    use: 'Good for a single traveller or a couple.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for a couple, a small family or a business trip.',
    use: 'Good for a one-way trip with light luggage.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for passengers and luggage on a long highway journey.',
    use: 'Good for families with extra bags.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group enquiries.',
    use: 'Good for a family visit or a small group trip.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries.',
    use: 'Good for a group journey with many bags.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
  },
  {
    name: 'Bus',
    text: 'A larger option for group travel, functions and events.',
    use: 'Good for a large group that travels together.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const reasons = [
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Enquiry',
    text: 'Send your journey details in one message and keep the whole conversation in one place.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Category Enquiries',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for your group.',
  },
  {
    icon: RouteIcon,
    title: 'One-Way and Round-Trip Options',
    text: 'Ask about a single journey or a return trip with the same cab and your own dates.',
  },
  {
    icon: MapPin,
    title: 'Custom Pickup and Drop Requests',
    text: 'Give an address or a landmark in Hyderabad and in Khammam before you decide.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share the passenger count and the luggage details so the right category can be discussed.',
  },
  {
    icon: Clock,
    title: 'Simple Journey Requirement Submission',
    text: 'Add your travel date, the passenger count and the travel purpose to the enquiry form.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Enter Your Journey Details',
    text: 'Select your Hyderabad pickup, your Khammam destination and your travel date.',
  },
  {
    number: '02',
    title: 'Submit Your Enquiry',
    text: 'Share your travel requirements through the form on this page or on WhatsApp.',
  },
  {
    number: '03',
    title: 'Confirm Travel Options',
    text: 'Discuss the vehicle categories, the fares and the pickup arrangements with our team.',
  },
  {
    number: '04',
    title: 'Finalise Your Booking',
    text: 'Proceed after the team confirms the details with you.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Khammam?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way cab from Hyderabad to Khammam?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Are round-trip cab enquiries available?',
    a: 'You can enquire about a round trip between Hyderabad and Khammam. Add your travel date and your return date, and our team will discuss the arrangement.',
  },
  {
    q: 'Can I request pickup from Hyderabad Airport?',
    a: `Yes. Add Rajiv Gandhi International Airport at Shamshabad as your pickup location and give your flight time. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team. You can also call ${company.phoneDisplay}.`,
  },
  {
    q: 'Can I book a cab to Khammam Railway Station?',
    a: 'Yes. Add Khammam Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
  },
  {
    q: 'Can I include Khammam sightseeing in my journey?',
    a: 'You can tell our team which places you want to see, such as Khammam Fort, Lakaram Lake or the Kinnerasani area. Sightseeing stops add time to the journey and are not part of a point-to-point cab by default. Entry tickets and forest permissions are separate.',
  },
  {
    q: 'Can I visit Bhadrachalam as an additional destination?',
    a: 'You can add Bhadrachalam to your enquiry. It is further along the Godavari from Khammam, so the route and the time must be discussed with our team before the trip. Temple timings and local arrangements are confirmed separately.',
  },
  {
    q: 'How can I confirm the cab fare?',
    a: `Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
  {
    q: 'How can I contact SM Cabs & Tours?',
    a: `Call ${company.phoneDisplay} or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.`,
  },
]

const relatedRoutes = [
  {
    name: 'Khammam to Hyderabad Cab Service',
    text: 'Return journey enquiries from Khammam and the nearby towns to Hyderabad.',
    image: '/images/khammam-hyderabad-cab-hero-highway.webp',
    alt: 'White cab on the highway between Khammam and Hyderabad in the early morning',
    href: '/khammam-to-hyderabad-cab',
  },
  {
    name: 'Hyderabad to Warangal Cab Service',
    text: 'Short intercity cab enquiries from Hyderabad to Warangal and its historic sites.',
    image: '/images/hyderabad-warangal-cab-hero-highway.webp',
    alt: 'Cab on the highway towards Warangal with green fields on both sides',
    href: '/hyderabad-to-warangal-cab',
  },
  {
    name: 'Hyderabad to Bhadrachalam Cab Service',
    text: 'Pilgrimage cab enquiries to the Rama temple town on the Godavari river.',
    image: '/images/bhadrachalam-cab-hero-temple-godavari.webp',
    alt: 'Temple beside the Godavari river at Bhadrachalam in Telangana',
    href: '/hyderabad-to-bhadrachalam-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a cab from Hyderabad to Khammam.'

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
    pickup: 'Hyderabad',
    destination: 'Khammam',
    tripType: '',
    travelDate: '',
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
    if (!form.tripType) next.tripType = 'Please choose a journey type.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`hyd-kmm-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Khammam'}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      '',
      'Please share the available options and booking details.',
    ]
      .filter((line) => line !== false && line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')

    window.open(waLink(lines), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="hyd-kmm-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-kmm-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-kmm-hero-pickup-error' : undefined}
        />
        {errorText('hyd-kmm-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-hero-destination">
          Destination
        </label>
        <input
          id="hyd-kmm-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'hyd-kmm-hero-destination-error' : undefined}
        />
        {errorText('hyd-kmm-hero-destination-error', errors, 'destination')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-kmm-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-kmm-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-kmm-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-kmm-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-kmm-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-kmm-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-kmm-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-kmm-hero-passengers"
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
          Check Availability
        </button>
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry, not a confirmed
          booking.
        </p>
      </div>
    </form>
  )
}

function KhammamEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Khammam',
    tripType: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    vehicle: '',
    purpose: '',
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
    if (!form.drop.trim()) next.drop = 'Please enter your drop location.'
    if (!form.tripType) next.tripType = 'Please choose a journey type.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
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
      document.getElementById(`hyd-kmm-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Drop Location: ${form.drop || 'Khammam'}`,
      `Journey Type: ${form.tripType}`,
      `Travel Date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return Date: ${form.returnDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      form.vehicle && `Vehicle Preference: ${form.vehicle}`,
      form.purpose && `Travel Purpose: ${form.purpose}`,
      form.requirements && `Additional Requirements: ${form.requirements}`,
      '',
      'Please share the available options and booking details.',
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
        <label className="label" htmlFor="hyd-kmm-name">
          Full Name
        </label>
        <input
          id="hyd-kmm-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-kmm-name-error' : undefined}
        />
        {errorText('hyd-kmm-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-kmm-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-kmm-mobile-error' : undefined}
        />
        {errorText('hyd-kmm-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-kmm-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-kmm-pickup-error' : undefined}
        />
        {errorText('hyd-kmm-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-drop">
          Drop Location
        </label>
        <input
          id="hyd-kmm-drop"
          type="text"
          value={form.drop}
          onChange={update('drop')}
          className={inputClass('drop')}
          aria-invalid={errors.drop ? 'true' : undefined}
          aria-describedby={errors.drop ? 'hyd-kmm-drop-error' : undefined}
        />
        {errorText('hyd-kmm-drop-error', errors, 'drop')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-tripType">
          Journey Type
        </label>
        <select
          id="hyd-kmm-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-kmm-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-kmm-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-kmm-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-kmm-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-kmm-travelDate-error' : undefined}
        />
        {errorText('hyd-kmm-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-kmm-returnDate">
            Return Date
          </label>
          <input
            id="hyd-kmm-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-kmm-returnDate-error' : undefined}
          />
          {errorText('hyd-kmm-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-kmm-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-kmm-passengers"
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
        <label className="label" htmlFor="hyd-kmm-vehicle">
          Preferred Vehicle Category
        </label>
        <select
          id="hyd-kmm-vehicle"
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
        <label className="label" htmlFor="hyd-kmm-purpose">
          Travel Purpose
        </label>
        <select
          id="hyd-kmm-purpose"
          value={form.purpose}
          onChange={update('purpose')}
          className="field"
        >
          <option value="">Select purpose</option>
          {purposeOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-kmm-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-kmm-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, a station drop, extra luggage, a temple stop or a return plan."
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
            'This form opens WhatsApp with your details filled in. No information is stored on this website. Fares and vehicle availability are confirmed by our team.'}
        </p>
      </div>
    </form>
  )
}

export default function HyderabadToKhammamCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="White cab on the Hyderabad to Khammam highway with green fields and palm trees at sunrise"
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
              <li className="text-white/85">Hyderabad to Khammam</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Outstation Cab Service
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[44px] lg:text-[48px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Khammam Cab Service – One Way &amp; Round Trip Cabs
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a journey from Hyderabad to Khammam? SM Cabs &amp; Tours helps travellers
                enquire about one-way cabs, round trips, family journeys and customised outstation
                travel arrangements.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad to Khammam cab trip.',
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
                  Hyderabad to Khammam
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
            'Hyderabad to Khammam Route',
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
      <section id="about-route" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Outstation Cab Enquiries from Hyderabad to Khammam</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                SM Cabs &amp; Tours makes it easy to enquire about a cab journey from Hyderabad to
                Khammam. Khammam lies east of Hyderabad on the road towards the Godavari, in the
                middle of a cotton and chilli growing belt, and many travellers go there for family
                reasons or for local work.
              </p>
              <p>
                Whether you are travelling for family visits, business, education, personal
                commitments or local connections, share your journey details and discuss suitable
                vehicle options with the team. One message is enough to start the conversation.
              </p>
              <p>
                A one-way enquiry suits a traveller who does not need a return trip in the same cab.
                A round-trip enquiry suits a traveller who wants onward and return travel arranged
                together. Add your travel date and your return date so the plan can be discussed in
                one message.
              </p>
              <p>
                Families and groups can add the passenger count and the luggage details. Travellers
                who want to visit Khammam Fort, Lakaram Lake or the Kinnerasani area can add the stops
                to the additional requirements field, so the route and the time can be discussed
                before the trip.
              </p>
              <p>
                Pickup and drop points can be customised. Give a specific address or a landmark in
                Hyderabad and in Khammam, and our team will discuss the arrangement with you. The
                whole conversation can happen on WhatsApp, so your details stay in one place.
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
                  href="/khammam-to-hyderabad-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Khammam to Hyderabad route
                </a>{' '}
                and the{' '}
                <a
                  href="/hyderabad-to-bhadrachalam-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Hyderabad to Bhadrachalam cab service
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Journey time, distance and fare depend on your pickup point, the route, the stops and
                the vehicle. Share your details with our team to discuss the fare and the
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
                src={aboutImage}
                alt="White cab at the edge of the Hyderabad to Khammam highway with green fields and palm trees"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange/40 bg-orange/10 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-orange">Starting Fare</p>
                <p className="mt-1 font-display text-base font-extrabold text-navy">₹3,800</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate">Final fare depends on the vehicle and the date.</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Khammam</p>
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

      {/* Hyderabad pickup */}
      <section id="pickup-locations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Pickup in Hyderabad</p>
            <h2 className="mt-3 display-title">Hyderabad Pickup Locations</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are common areas that travellers ask about. Tell us your street, your colony or a
              nearby landmark so the pickup point can be discussed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pickupAreas.map((area, index) => (
              <Reveal key={area} delay={index * 25}>
                <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3.5 transition hover:border-blue/40 hover:shadow-[0_16px_30px_-24px_rgba(2,34,90,0.5)]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-orange">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-navy">{area}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-5 rounded-xl border border-orange/30 bg-orange/5 p-4 text-[12.5px] leading-relaxed text-navy">
            The exact pickup point and the pickup arrangements must be confirmed during the enquiry.
            This list is not a list of confirmed pickup points.
          </p>
        </div>
      </section>

      {/* Khammam drop */}
      <section id="drop-locations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Drop in Khammam</p>
            <h2 className="mt-3 display-title">Khammam Drop Locations</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Khammam town spreads around the fort hill, the bus stand and the railway line. These
              are common drop areas that travellers ask about.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              You can enter a custom drop location in the enquiry form. A hotel, an office, a
              college, a hospital, a home address or a temple can be discussed with our team. Drop
              coverage is confirmed during the enquiry.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a drop location in Khammam for a Hyderabad cab.',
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
                  className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-mist px-4 py-3 text-sm font-semibold text-navy"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate">
              This list shows common enquiry areas only. Exact drop arrangements are subject to
              confirmation, and the list does not guarantee coverage at every point.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Sightseeing */}
      <section id="sightseeing" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Places to Visit</p>
            <h2 className="mt-3 display-title">Explore Khammam – Places to Visit</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Khammam district has a fort, a city lake, old temples, a Buddhist site and forest country
              towards the Godavari. Tell our team which places interest you, and the route and the
              time needed can be discussed.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((place, index) => (
              <Reveal key={place.name} delay={index * 35}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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
                    <h3 className="font-display text-[15.5px] font-bold leading-snug text-navy">
                      {place.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{place.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate">
              Sightseeing stops, extended routes, entry tickets, forest permissions, boat services and
              other activities are not automatically included in a point-to-point cab enquiry. Please
              discuss these requirements separately with our team. Some areas have restricted access,
              and our team cannot guarantee entry.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Khammam trip with sightseeing stops.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Sightseeing Trip
            </a>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Suitable Cab Category</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose a category while sending your enquiry. Our team confirms the vehicle options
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
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-blue">
                      {vehicle.use}
                    </p>
                    <a
                      href={waLink(
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Khammam trip.`,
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

          <p className="mt-6 text-[12.5px] leading-relaxed text-slate">
            Vehicle models, seating and availability change from time to time. Please confirm the
            vehicle options with our team during the enquiry.
          </p>
        </div>
      </section>

      {/* Travel options */}
      <section id="travel-options" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Travel Options</p>
            <h2 className="mt-3 display-title">Choose Your Hyderabad to Khammam Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts a WhatsApp enquiry, and our
              team replies with the details.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {travelOptions.map((item, index) => (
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

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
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

      {/* How to book */}
      <section id="how-to-book" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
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
      <section id="enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Booking Enquiry</p>
            <h2 className="mt-3 display-title">Hyderabad to Khammam Enquiry Form</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with
              the available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Hyderabad and a drop landmark in Khammam.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date and the return date for a round trip.
              </li>
              <li className="flex items-start gap-2.5">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a temple stop or a sightseeing place in the additional requirements field.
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
              <KhammamEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Khammam Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Khammam cab booking.',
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
      <section id="related-routes" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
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
          alt="White cab on the highway between Khammam and Hyderabad in the early morning"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Khammam Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Journey from Hyderabad to Khammam?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share your travel requirements with SM Cabs &amp; Tours and enquire about suitable cab
              options for your journey.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now: {company.phoneDisplay}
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
