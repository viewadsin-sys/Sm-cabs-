import { useState } from 'react'
import {
  ArrowRight,
  Camera,
  Car,
  Check,
  ChevronRight,
  Compass,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/hyderabad-warangal-cab-hero-kakatiya-gateway.webp'
const aboutImage = '/images/warangal-hyderabad-highway-journey.webp'
const ctaImage = '/images/warangal-fort-destination.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Warangal cab booking.',
)

const heroHighlights = [
  'One-Way, Round Trip and Sightseeing',
  'Hyderabad City and Airport Pickups',
  'Warangal, Hanamkonda and Kazipet Drops',
  'Temple, Heritage and Family Trips',
]

const journeyTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const visitOptions = [
  'Thousand Pillar Temple',
  'Bhadrakali Temple',
  'Warangal Fort',
  'Kush Mahal',
]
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
    title: 'Warangal One-Day Sightseeing Enquiry',
    text: 'For travellers who want to explore selected Warangal attractions during a planned visit.',
    image: '/images/warangal-fort-destination.webp',
    alt: 'Historic stone gateway and fort remains at Warangal in Telangana',
    icon: Camera,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-day Warangal sightseeing trip from Hyderabad.',
  },
  {
    title: 'Warangal Temple Visit',
    text: 'For customers planning visits to Thousand Pillar Temple and Bhadrakali Temple.',
    image: '/images/thousand-pillar-temple-warangal.webp',
    alt: 'Carved stone pillars and temple tower of the Thousand Pillar Temple in Hanamkonda',
    icon: MapPin,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Warangal temple visit from Hyderabad.',
  },
  {
    title: 'Warangal Heritage Tour',
    text: 'For visitors interested in Warangal Fort, Kush Mahal and Kakatiya history.',
    image: '/images/warangal-fort-kakatiya-gateway.webp',
    alt: 'Carved Kakatiya stone gateway at Warangal Fort',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Warangal heritage tour from Hyderabad.',
  },
  {
    title: 'Hyderabad to Warangal Round Trip',
    text: 'For travellers who need onward and return travel arrangements.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Warangal.',
  },
  {
    title: 'Family Sightseeing Trip',
    text: 'For families planning a visit to Warangal and the places around it.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage walking to a cab before an outstation trip',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a family sightseeing trip from Hyderabad to Warangal.',
  },
  {
    title: 'Customised Warangal Tour',
    text: 'For customers who want to discuss additional stops and sightseeing requirements.',
    image: '/images/ramappa-temple-warangal.webp',
    alt: 'Carved stone temple in the Warangal region of Telangana',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a customised Warangal tour with additional stops.',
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
  'Warangal City Centre',
  'Hanamkonda',
  'Kazipet',
  'Subedari',
  'Nakkalagutta',
  'Mulugu Road',
  'Hunter Road',
  'Warangal Railway Station',
  'Kazipet Railway Station',
  'Warangal Bus Station',
  'Thousand Pillar Temple Area',
  'Bhadrakali Temple Area',
  'Warangal Fort Area',
]

const attractions = [
  {
    name: 'Thousand Pillar Temple',
    location: 'Hanamkonda, Warangal',
    text: 'A Kakatiya-era temple in Hanamkonda, known for its carved pillars, stone work and the three shrines inside the complex. It is a protected monument and one of the best known heritage sites in the Warangal region.',
    image: '/images/thousand-pillar-temple-warangal.webp',
    alt: 'Carved pillars and stone tower of the Thousand Pillar Temple in Hanamkonda',
  },
  {
    name: 'Bhadrakali Temple',
    location: 'Bhadrakali, Warangal',
    text: 'An important spiritual destination in the Warangal region, beside the Bhadrakali lake. Pilgrims visit the temple through the year, and the lake side is a quiet place to stop before or after darshan.',
    image: '/images/bhadrakali-temple-warangal.webp',
    alt: 'Temple tower and lake beside the Bhadrakali Temple in Warangal',
  },
  {
    name: 'Warangal Fort',
    location: 'Warangal',
    text: 'The remains of the Kakatiya capital, spread over a wide area with stone gateways, carved pillars and old walls. The fort is a heritage site, and visitors usually walk between the gateways and the nearby monuments.',
    image: '/images/warangal-fort-kakatiya-gateway.webp',
    alt: 'Carved stone gateway and ruins of Warangal Fort in Telangana',
  },
  {
    name: 'Kush Mahal',
    location: 'Warangal Fort complex',
    text: 'A small historic pavilion inside the Warangal Fort area, with carved pillars and arches. It is visited along with the fort, and the stone work shows the building style of the region.',
    image: '/images/kush-mahal-warangal.webp',
    alt: 'Historic stone pavilion with carved pillars at Kush Mahal in the Warangal Fort complex',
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
    title: 'Easy WhatsApp Enquiries',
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
    text: 'Give an address or a landmark in Hyderabad and in Warangal before you decide.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share the passenger count and the luggage details so the right category can be discussed.',
  },
  {
    icon: Camera,
    title: 'Temple and Heritage Sightseeing Planning',
    text: 'Share the temples and heritage places you want to see so the route and the time can be planned.',
  },
  {
    icon: Clock,
    title: 'Simple Online Journey Requirement Submission',
    text: 'Add your travel date, the passenger count and the places to visit to the enquiry form.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Choose Your Journey',
    text: 'Select your Hyderabad pickup and Warangal as the destination.',
  },
  {
    number: '02',
    title: 'Share Your Requirements',
    text: 'Enter your date, the passenger count and your sightseeing preferences.',
  },
  {
    number: '03',
    title: 'Confirm Travel Options',
    text: 'Discuss the vehicle category, the pricing and any additional stops with our team.',
  },
  {
    number: '04',
    title: 'Finalise Your Booking',
    text: 'Proceed after the team confirms the arrangements with you.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Warangal?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the places you want to visit. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way cab to Warangal?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Are round-trip cab enquiries available?',
    a: 'You can enquire about a round trip between Hyderabad and Warangal. Add your travel date and your return date, and our team will discuss the arrangement.',
  },
  {
    q: 'What are the popular places to visit in Warangal?',
    a: 'Travellers usually ask about Thousand Pillar Temple in Hanamkonda, Bhadrakali Temple, Warangal Fort and Kush Mahal. These places can be grouped in one plan, and our team will discuss the time needed.',
  },
  {
    q: 'Can I visit Thousand Pillar Temple and Warangal Fort in one trip?',
    a: 'You can add both places in the enquiry form. The temple is in Hanamkonda and the fort is in Warangal, so the route can be planned in one journey. The time at each stop is confirmed with our team.',
  },
  {
    q: 'Can I include Bhadrakali Temple in my sightseeing plan?',
    a: 'Yes. Select Bhadrakali Temple in the places to visit field. The temple is in the Warangal region, and our team will confirm the stop and the route with you.',
  },
  {
    q: 'Is Kush Mahal part of the Warangal heritage sightseeing area?',
    a: 'Kush Mahal is inside the Warangal Fort area and is usually visited along with the fort. Add it to your places to visit, and our team will plan the stop with the other heritage places.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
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
    name: 'Hyderabad to Yadagirigutta Cab Service',
    text: 'Temple travel enquiries to Yadadri, north of Hyderabad.',
    image: '/images/yadagirigutta-cab-hero-yadadri-temple.webp',
    alt: 'Yadadri temple on the hill at Yadagirigutta in Telangana',
    href: '/hyderabad-to-yadagirigutta-cab',
  },
  {
    name: 'Hyderabad to Medaram Cab Service',
    text: 'Jatara and tribal shrine travel enquiries to Medaram in the forest region.',
    image: '/images/medaram-cab-hero-jatara-shrine-ground.webp',
    alt: 'Shrine ground and forest around Medaram in Telangana',
    href: '/hyderabad-to-medaram-cab',
  },
  {
    name: 'Hyderabad to Bhadrachalam Cab Service',
    text: 'Temple travel enquiries to the Rama temple town on the Godavari river.',
    image: '/images/bhadrachalam-cab-hero-temple-godavari.webp',
    alt: 'Temple beside the Godavari river at Bhadrachalam in Telangana',
    href: '/hyderabad-to-bhadrachalam-cab',
  },
  {
    name: 'Hyderabad to Vemulawada Cab Service',
    text: 'Pilgrimage travel enquiries to the Raja Rajeshwara Swamy temple town.',
    image: '/images/vemulawada-cab-hero-raja-rajeshwara-temple.webp',
    alt: 'Temple tower at Vemulawada in Telangana',
    href: '/hyderabad-to-vemulawada-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Warangal cab trip.'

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
    destination: 'Warangal',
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
      document.getElementById(`hyd-wgl-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Warangal'}`,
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
        <label className="label" htmlFor="hyd-wgl-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-wgl-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-wgl-hero-pickup-error' : undefined}
        />
        {errorText('hyd-wgl-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-hero-destination">
          Destination
        </label>
        <input
          id="hyd-wgl-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'hyd-wgl-hero-destination-error' : undefined}
        />
        {errorText('hyd-wgl-hero-destination-error', errors, 'destination')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-wgl-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-wgl-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-wgl-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-wgl-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-wgl-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-wgl-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-wgl-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-wgl-hero-passengers"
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
          Enquire Now
        </button>
        <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry, not a confirmed
          booking.
        </p>
      </div>
    </form>
  )
}

function WarangalEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Warangal',
    tripType: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    vehicle: '',
    visits: [],
    requirements: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setStatus('')
  }

  const toggleVisit = (place) => {
    setForm((prev) => ({
      ...prev,
      visits: prev.visits.includes(place)
        ? prev.visits.filter((item) => item !== place)
        : [...prev.visits, place],
    }))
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
      document.getElementById(`hyd-wgl-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Warangal'}`,
      `Journey Type: ${form.tripType}`,
      `Travel Date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return Date: ${form.returnDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      form.vehicle && `Vehicle Preference: ${form.vehicle}`,
      form.visits.length > 0 && `Places to Visit: ${form.visits.join(', ')}`,
      (form.requirements || form.notes) &&
        `Additional Requirements: ${[form.requirements, form.notes].filter(Boolean).join(' | ')}`,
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
        <label className="label" htmlFor="hyd-wgl-name">
          Full Name
        </label>
        <input
          id="hyd-wgl-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-wgl-name-error' : undefined}
        />
        {errorText('hyd-wgl-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-wgl-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-wgl-mobile-error' : undefined}
        />
        {errorText('hyd-wgl-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-wgl-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-wgl-pickup-error' : undefined}
        />
        {errorText('hyd-wgl-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-drop">
          Destination
        </label>
        <input
          id="hyd-wgl-drop"
          type="text"
          value={form.drop}
          onChange={update('drop')}
          className={inputClass('drop')}
          aria-invalid={errors.drop ? 'true' : undefined}
          aria-describedby={errors.drop ? 'hyd-wgl-drop-error' : undefined}
        />
        {errorText('hyd-wgl-drop-error', errors, 'drop')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-tripType">
          Journey Type
        </label>
        <select
          id="hyd-wgl-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-wgl-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-wgl-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-wgl-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-wgl-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-wgl-travelDate-error' : undefined}
        />
        {errorText('hyd-wgl-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-wgl-returnDate">
            Return Date
          </label>
          <input
            id="hyd-wgl-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-wgl-returnDate-error' : undefined}
          />
          {errorText('hyd-wgl-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-wgl-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-wgl-passengers"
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
        <label className="label" htmlFor="hyd-wgl-vehicle">
          Preferred Vehicle Category
        </label>
        <select
          id="hyd-wgl-vehicle"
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

      <div className="sm:col-span-2">
        <fieldset>
          <legend className="label">Places to Visit</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {visitOptions.map((place) => (
              <label
                key={place}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-[13px] font-medium text-navy transition hover:border-blue/40"
              >
                <input
                  type="checkbox"
                  name="placesToVisit"
                  value={place}
                  checked={form.visits.includes(place)}
                  onChange={() => toggleVisit(place)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy/30 accent-[#0A53C2]"
                />
                {place}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-2 text-[12px] leading-relaxed text-slate">
          Select more than one place for a combined trip. Stops and extra travel are confirmed by our
          team.
        </p>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-wgl-requirements">
          Additional Sightseeing Requirements
        </label>
        <textarea
          id="hyd-wgl-requirements"
          rows="2"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, extra time at the fort, a stop by the Bhadrakali lake or a second temple."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-wgl-notes">
          Additional Notes <span className="font-normal text-slate">(optional)</span>
        </label>
        <textarea
          id="hyd-wgl-notes"
          rows="2"
          value={form.notes}
          onChange={update('notes')}
          placeholder="For example, luggage details, a child seat request or a return plan."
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

export default function HyderabadToWarangalCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
                          alt="Carved stone gateways at Warangal Fort in Telangana at sunrise"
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
              <li className="text-white/85">Hyderabad to Warangal</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Telangana Tour & Cab Service
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[44px] lg:text-[48px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Warangal Cab Service – One Way, Round Trip &amp; Sightseeing
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a trip from Hyderabad to Warangal? Explore the historic landmarks and
                spiritual attractions of Warangal with SM Cabs &amp; Tours. Enquire about one-way
                cabs, round trips, family travel and customised sightseeing journeys.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad to Warangal cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Warangal Trip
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
                  Hyderabad to Warangal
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
            'Hyderabad to Warangal Route',
            'One-Way and Round Trip',
            'Temple and Sightseeing Enquiries',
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
            <p className="section-label">About Warangal</p>
            <h2 className="mt-3 display-title">Explore Warangal with SM Cabs &amp; Tours</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Warangal is known for its Kakatiya heritage, temples and cultural landmarks. The city
                and Hanamkonda together hold the Thousand Pillar Temple, Bhadrakali Temple, Warangal
                Fort and Kush Mahal, and travellers from Hyderabad visit them for history, temple
                darshan and family outings.
              </p>
              <p>
                SM Cabs &amp; Tours accepts cab enquiries for this route. Share your pickup area, your
                travel date and the number of passengers, and the team will reply with the travel
                options. You can ask about a one-way trip, a round trip, or a sightseeing plan for the
                day.
              </p>
              <p>
                Families and groups can add the passenger count and the luggage details. Travellers
                who want to visit the fort and the temples in one journey can select the places to
                visit in the form, so the route and the time can be planned before you decide.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Warangal cab enquiries',
                  'One-way and round-trip options',
                  'Family and group travel',
                  'Temple and heritage sightseeing',
                  'Custom pickup and drop arrangements',
                  'WhatsApp booking assistance',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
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
                  href="/warangal-to-hyderabad-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Warangal to Hyderabad route
                </a>{' '}
                and the{' '}
                <a
                  href="/hyderabad-to-yadagirigutta-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Hyderabad to Yadagirigutta cab service
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Journey time, distance and fare depend on your pickup point, the route, the stops and
                the vehicle. Temple timings and heritage site rules are set by the site authorities.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About a Warangal Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Open highway between Hyderabad and Warangal with fields on both sides"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange/40 bg-orange/10 px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-orange">Starting Fare</p>
                <p className="mt-1 font-display text-base font-extrabold text-navy">₹3,500</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate">Final fare depends on the vehicle and the date.</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Warangal</p>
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

      {/* Warangal drop */}
      <section id="drop-locations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Drop in Warangal</p>
            <h2 className="mt-3 display-title">Warangal Drop Locations</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Warangal, Hanamkonda and Kazipet form one urban area, with the fort and the temples
              inside it. These are common drop and sightseeing areas that travellers ask about. Give
              a custom drop point in the enquiry form if your plan is different.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              You can enter a custom drop location in the enquiry form. A hotel, an office, a
              college, a hospital, a home address or a temple can be discussed with our team. Drop
              coverage is confirmed during the enquiry.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a drop location in Warangal for a Hyderabad cab.',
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
            <h2 className="mt-3 display-title">Top Places to Visit in Warangal</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Warangal has Kakatiya temples, a hill temple beside a lake and the old fort with its
              stone gateways. Tell our team which places interest you, and the route and the time
              needed can be discussed.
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
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-blue">
                      {place.location}
                    </p>
                    <h3 className="mt-1.5 font-display text-[15.5px] font-bold leading-snug text-navy">
                      {place.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{place.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs & Tours, I would like to enquire about a visit to ${place.name} on a Warangal trip.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 self-start text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire about visit
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate">
              Sightseeing stops, extended routes, admission tickets, guides, special darshan and
              other activities are not automatically included in a point-to-point cab enquiry. Please
              discuss these requirements separately with our team. Some sites have their own entry
              rules, and our team cannot guarantee access.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Warangal trip with sightseeing stops.',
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Warangal trip.`,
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
            <h2 className="mt-3 display-title">Warangal Sightseeing Tour Options</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts a WhatsApp enquiry, and our
              team replies with the travel options. No package price or inclusion is fixed on this
              page.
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
            <h2 className="mt-3 display-title">Hyderabad to Warangal Enquiry Form</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with
              the available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Hyderabad and a drop landmark in Warangal.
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
              <WarangalEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Warangal Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Warangal cab booking.',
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          alt="Carved stone gateways and old walls at Warangal Fort in Telangana"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Warangal Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Plan Your Warangal Trip from Hyderabad
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Discover Warangal's temples and historic landmarks with a journey planned around your
              requirements. Enquire with SM Cabs &amp; Tours for suitable cab options.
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
