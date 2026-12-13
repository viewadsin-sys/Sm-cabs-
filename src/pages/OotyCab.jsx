import { useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Route as RouteIcon,
  Sun,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/ooty-cab-hero-tea-hills.webp'
const ctaImage = '/images/ooty-tea-estate-viewpoint.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Hyderabad to Ooty cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Family and Honeymoon Trips',
  'Hill Station Sightseeing Discussions',
  'Multiple Vehicle Categories',
]

const journeyTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const travelPurposes = ['Family Holiday', 'Honeymoon', 'Group Trip', 'Sightseeing', 'Other']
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
    text: 'For travellers looking for a one-way journey from Hyderabad to Ooty, without a return trip in the same cab.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab travelling on an open highway towards a hill station',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Hyderabad to Ooty.',
  },
  {
    title: 'Round-Trip Cab Service',
    text: 'For customers planning an Ooty holiday and the return journey to Hyderabad. Share your travel date and the day you want to come back.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with green fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab from Hyderabad to Ooty.',
  },
  {
    title: 'Family Holiday Travel',
    text: 'Enquiry options for families planning a hill station vacation, with the passenger count and luggage discussed before the trip.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage walking towards a cab before a holiday journey',
    icon: Sun,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a family holiday cab from Hyderabad to Ooty.',
  },
  {
    title: 'Honeymoon Travel',
    text: 'For couples interested in planning a private trip to Ooty, with the vehicle category and sightseeing stops discussed with our team.',
    image: '/images/ooty-honeymoon-couple.webp',
    alt: 'Couple at a Nilgiri hill viewpoint above green tea plantations near Ooty',
    icon: Heart,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a honeymoon trip from Hyderabad to Ooty.',
  },
  {
    title: 'Custom Sightseeing Trip',
    text: 'For travellers interested in discussing an Ooty sightseeing itinerary and the nearby attractions they wish to cover.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road passing through green countryside on a multi-stop journey',
    icon: MapPin,
    message:
      'Hello SM Cabs and Tours, I would like to discuss a custom sightseeing trip from Hyderabad to Ooty.',
  },
]

const attractions = [
  {
    name: 'Ooty Lake',
    text: 'A well-known tourist attraction surrounded by greenery, with boating facilities that operate subject to local conditions.',
    image: '/images/ooty-lake-nilgiris.webp',
    alt: 'Calm Ooty Lake with trees on the bank and small rowing boats near a jetty',
  },
  {
    name: 'Government Botanical Garden',
    text: 'A popular garden with diverse plant collections, landscaped areas and scenic surroundings in the centre of Ooty.',
    image: '/images/ooty-botanical-garden.webp',
    alt: 'Terraced lawns and flower beds at the Government Botanical Garden in Ooty',
  },
  {
    name: 'Doddabetta Peak',
    text: 'One of the prominent viewpoints in the Nilgiri Hills, offering panoramic views of the surrounding landscape.',
    image: '/images/doddabetta-peak-ooty.webp',
    alt: 'View over layered Nilgiri mountain ridges from Doddabetta Peak near Ooty',
  },
  {
    name: 'Rose Garden',
    text: 'A landscaped garden in Ooty with a wide variety of roses and colourful garden displays across its slopes.',
    image: '/images/ooty-rose-garden.webp',
    alt: 'Terraced rose beds with red, pink and yellow flowers in the Ooty Rose Garden',
  },
  {
    name: 'Pykara Lake and Waterfalls',
    text: 'A scenic destination near Ooty known for its lake, waterfalls and natural surroundings.',
    image: '/images/pykara-lake-ooty.webp',
    alt: 'Pykara Lake surrounded by forested hills with a small waterfall over rocks',
  },
  {
    name: 'Tea Estate Viewpoints',
    text: 'Ooty and the surrounding Nilgiri region are known for tea plantations and scenic tea-growing landscapes.',
    image: '/images/ooty-tea-estate-viewpoint.webp',
    alt: 'Terraced tea bushes on a Nilgiri hillside with misty ridges behind Ooty',
  },
  {
    name: 'Avalanche Lake',
    text: 'A scenic natural destination surrounded by forested hills. Access may be subject to local regulations and permissions.',
    image: '/images/avalanche-lake-ooty.webp',
    alt: 'Quiet Avalanche Lake ringed by dense forested hills near Ooty',
  },
  {
    name: 'Emerald Lake',
    text: 'A picturesque lake in the Nilgiri region, known for its natural surroundings.',
    image: '/images/emerald-lake-ooty.webp',
    alt: 'Emerald-green lake reflecting forested hills in the Nilgiris',
  },
  {
    name: 'Coonoor',
    text: 'A nearby hill station known for tea plantations, viewpoints and scenic landscapes.',
    image: '/images/coonoor-hill-station.webp',
    alt: 'Coonoor hill town among tea plantations with blue mountain ridges behind',
  },
  {
    name: 'Sim’s Park',
    text: 'A well-known botanical garden in Coonoor with landscaped gardens and plant collections.',
    image: '/images/sims-park-coonoor.webp',
    alt: 'Shaded garden path between tall trees and flowering shrubs at Sim’s Park, Coonoor',
  },
]

const ootyPlaces = [
  'Ooty Lake',
  'Botanical Garden',
  'Doddabetta Peak',
  'Rose Garden',
  'Tea plantations',
]

const coonoorPlaces = [
  'Sim’s Park',
  'Dolphin’s Nose Viewpoint',
  'Lamb’s Rock',
  'Tea estates',
  'Scenic viewpoints',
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
    text: 'A comfortable category for a couple or a small family.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for bags and a long hill journey.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and honeymoon travel enquiries.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries to Ooty.',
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
    title: 'One-Way and Round-Trip Enquiry Options',
    text: 'Tell us which journey type you need and our team will discuss it with you.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle-Category Choices',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for the trip.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share your passenger count and luggage details before you decide.',
  },
  {
    icon: CalendarDays,
    title: 'Holiday Travel Planning',
    text: 'Add your travel dates and the number of days in Ooty to the enquiry.',
  },
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Booking Enquiries',
    text: 'Send your pickup location, date and journey type in one message.',
  },
  {
    icon: Mountain,
    title: 'Flexible Sightseeing Discussions',
    text: 'Talk about the lake, the gardens, the viewpoints and the stops that suit your group.',
  },
  {
    icon: Leaf,
    title: 'Simple Enquiry Process',
    text: 'One short form is enough to start the conversation with our team.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Travel Details',
    text: 'Enter your pickup location, destination and travel date.',
  },
  {
    number: '02',
    title: 'Choose Your Vehicle Category',
    text: 'Select a suitable category for your journey and luggage.',
  },
  {
    number: '03',
    title: 'Discuss Your Requirements',
    text: 'Confirm the fare, availability, route and itinerary with the team.',
  },
  {
    number: '04',
    title: 'Receive Booking Confirmation',
    text: 'Proceed after the business confirms your booking.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Ooty?',
    a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
  },
  {
    q: 'Can I book a one-way cab from Hyderabad to Ooty?',
    a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
  },
  {
    q: 'Are round-trip cabs available from Hyderabad to Ooty?',
    a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
  },
  {
    q: 'Can I book a cab for a family holiday in Ooty?',
    a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
  },
  {
    q: 'Can I visit Coonoor along with Ooty?',
    a: 'You can discuss an extended sightseeing itinerary covering both destinations. Confirm the route, schedule and applicable charges with the team.',
  },
  {
    q: 'Which vehicles can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
  },
  {
    q: 'Can I customise my Ooty sightseeing itinerary?',
    a: 'You can share your preferred destinations and discuss a suitable itinerary with the team.',
  },
  {
    q: 'Are boating and sightseeing tickets included in the cab service?',
    a: 'Do not assume these activities or tickets are included. Check directly with the relevant attraction or activity provider.',
  },
  {
    q: 'How can I know the cab fare?',
    a: `Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
]

const relatedDestinations = [
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Tirumala, Tiruchanur and city temples.',
    image: '/images/tirumala-venkateswara-temple.webp',
    alt: 'South Indian hill temple with a tall golden gopuram at Tirumala',
    href: '/hyderabad-to-tirupati-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Mallikarjuna Swamy Temple and the Krishna river.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Temple tower above wooded hills and the Krishna river near Srisailam',
    href: '/hyderabad-to-srisailam-cab',
  },
  {
    name: 'Hyderabad to Araku Cab Service',
    text: 'The Araku valley, Borra Caves and coffee hills.',
    image: '/images/araku-cab-hero-coffee-hills.webp',
    alt: 'Green coffee-covered hills in the Araku valley region',
    href: '/hyderabad-to-araku-cab',
  },
  {
    name: 'Hyderabad to Srikalahasti Cab Service',
    text: 'The Vayu Lingam temple and nearby shrines.',
    image: '/images/sri-kalahasteeswara-temple.webp',
    alt: 'Ancient South Indian Shiva temple with a carved gopuram in Srikalahasti',
    href: '/hyderabad-to-srikalahasti-cab',
  },
  {
    name: 'Hyderabad to Yadagirigutta Cab Service',
    text: 'The Yadadri hill temple and nearby places.',
    image: '/images/yadadri-temple-hill.webp',
    alt: 'Rocky temple hill with steps up to a temple complex at Yadadri',
    href: '/hyderabad-to-yadagirigutta-cab',
  },
  {
    name: 'Hyderabad to Basara Cab Service',
    text: 'Gnana Saraswathi Temple on the Godavari.',
    image: '/images/gnana-saraswathi-temple-basara.webp',
    alt: 'White and gold Saraswathi temple gopuram at Basara',
    href: '/hyderabad-to-basara-cab',
  },
  {
    name: 'Hyderabad to Bhadrachalam Cab Service',
    text: 'Sri Sita Ramachandra Swamy Temple and the river.',
    image: '/images/sita-ramachandra-swamy-temple-bhadrachalam.webp',
    alt: 'Rama temple with a tall carved gopuram at Bhadrachalam',
    href: '/hyderabad-to-bhadrachalam-cab',
  },
  {
    name: 'Hyderabad to Annavaram Cab Service',
    text: 'Sri Satyanarayana Swamy Temple on Ratnagiri Hill.',
    image: '/images/satyanarayana-swamy-temple-annavaram.webp',
    alt: 'Hill temple with a tall white gopuram at Annavaram',
    href: '/hyderabad-to-annavaram-cab',
  },
  {
    name: 'Hyderabad to Mantralayam Cab Service',
    text: 'Sri Raghavendra Swamy Mutt and the Tungabhadra.',
    image: '/images/raghavendra-swamy-mutt-mantralayam.webp',
    alt: 'White mutt and temple complex at Mantralayam',
    href: '/hyderabad-to-mantralayam-cab',
  },
  {
    name: 'Hyderabad to Vemulawada Cab Service',
    text: 'Sri Raja Rajeshwara Swamy Temple.',
    image: '/images/raja-rajeshwara-swamy-temple-vemulawada.webp',
    alt: 'South Indian Shiva temple with a tall ornate gopuram at Vemulawada',
    href: '/hyderabad-to-vemulawada-cab',
  },
  {
    name: 'Hyderabad to Medaram Cab Service',
    text: 'Sammakka Saralamma sacred sites and forest.',
    image: '/images/sammakka-saralamma-sacred-site-medaram.webp',
    alt: 'Open-air sacred site under forest trees at Medaram',
    href: '/hyderabad-to-medaram-cab',
  },
  {
    name: 'Hyderabad to Vijayawada Cab Service',
    text: 'Kanaka Durga Temple and Prakasam Barrage.',
    image: '/images/vijayawada-cab-hero-prakasam-barrage.webp',
    alt: 'Barrage across the Krishna River at Vijayawada',
    href: '/hyderabad-to-vijayawada-cab',
  },
  {
    name: 'Hyderabad to Visakhapatnam Cab Service',
    text: 'RK Beach, Kailasagiri and the Vizag coast.',
    image: '/images/visakhapatnam-cab-hero-rk-beach.webp',
    alt: 'RK Beach and the Bay of Bengal coastline at Visakhapatnam',
    href: '/hyderabad-to-visakhapatnam-cab',
  },
  {
    name: 'Hyderabad to Goa Cab Service',
    text: 'Beaches, old churches and the coastal sights of Goa.',
    image: '/images/goa-cab-hero-beach-sunset.webp',
    alt: 'Palm-lined beach and the Arabian Sea at sunset in Goa',
    href: '/hyderabad-to-goa-cab',
  },
]

const baseMessage =
  'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Ooty cab.'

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
    destination: 'Ooty',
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
      document.getElementById(`ooty-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Ooty'}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="ooty-hero-pickup">
          Pickup Location
        </label>
        <input
          id="ooty-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'ooty-hero-pickup-error' : undefined}
        />
        {errorText('ooty-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-hero-destination">
          Destination
        </label>
        <input
          id="ooty-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="ooty-hero-tripType">
          Journey Type
        </label>
        <select
          id="ooty-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'ooty-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('ooty-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-hero-travelDate">
          Travel Date
        </label>
        <input
          id="ooty-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'ooty-hero-travelDate-error' : undefined}
        />
        {errorText('ooty-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="ooty-hero-passengers">
          Number of Passengers
        </label>
        <select
          id="ooty-hero-passengers"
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

function OotyEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    destination: 'Ooty',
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
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.tripType) next.tripType = 'Please choose a journey type.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (form.tripType === 'Round Trip' && !form.returnDate)
      next.returnDate = 'Please select your return date.'
    else if (form.returnDate && form.travelDate && form.returnDate < form.travelDate)
      next.returnDate = 'The return date cannot be before the travel date.'
    if (!form.purpose) next.purpose = 'Please choose your travel purpose.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`ooty-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Ooty'}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return date: ${form.returnDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Vehicle preference: ${form.vehicle}`,
      `Travel purpose: ${form.purpose}`,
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
        <label className="label" htmlFor="ooty-name">
          Full Name
        </label>
        <input
          id="ooty-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'ooty-name-error' : undefined}
        />
        {errorText('ooty-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-mobile">
          Mobile Number
        </label>
        <input
          id="ooty-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'ooty-mobile-error' : undefined}
        />
        {errorText('ooty-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-pickup">
          Pickup Location
        </label>
        <input
          id="ooty-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Gachibowli, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'ooty-pickup-error' : undefined}
        />
        {errorText('ooty-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-destination">
          Destination
        </label>
        <input
          id="ooty-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="ooty-tripType">
          Journey Type
        </label>
        <select
          id="ooty-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'ooty-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('ooty-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="ooty-travelDate">
          Travel Date
        </label>
        <input
          id="ooty-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'ooty-travelDate-error' : undefined}
        />
        {errorText('ooty-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="ooty-returnDate">
            Return Date
          </label>
          <input
            id="ooty-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'ooty-returnDate-error' : undefined}
          />
          {errorText('ooty-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="ooty-passengers">
          Number of Passengers
        </label>
        <select
          id="ooty-passengers"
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
        <label className="label" htmlFor="ooty-vehicle">
          Vehicle Preference
        </label>
        <select
          id="ooty-vehicle"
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
        <label className="label" htmlFor="ooty-purpose">
          Travel Purpose
        </label>
        <select
          id="ooty-purpose"
          value={form.purpose}
          onChange={update('purpose')}
          className={inputClass('purpose')}
          aria-invalid={errors.purpose ? 'true' : undefined}
          aria-describedby={errors.purpose ? 'ooty-purpose-error' : undefined}
        >
          <option value="">Select travel purpose</option>
          {travelPurposes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('ooty-purpose-error', errors, 'purpose')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="ooty-requirements">
          Additional Requirements
        </label>
        <textarea
          id="ooty-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, Ooty and Coonoor sightseeing, number of days in Ooty or luggage details."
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

export default function OotyCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Tea plantations and green hills of Ooty in the Nilgiri Hills at golden hour"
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
              <li className="text-white/85">Hyderabad to Ooty</li>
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
                Hyderabad to Ooty Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a hill station holiday from Hyderabad to Ooty? SM Cabs &amp; Tours helps you
                enquire about suitable cab options for family vacations, honeymoon trips, group
                travel and sightseeing. Share your travel dates, passenger details and journey
                preferences to discuss one-way or round-trip arrangements with our team.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to plan a Hyderabad to Ooty cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Ooty Trip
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
                  <li key={item} className="flex items-start gap-2 text-[13px] font-medium text-white/85">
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
                  Hyderabad to Ooty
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
            'Ooty Hill Station Travel',
            'One-Way and Round Trip',
            'Family and Honeymoon Enquiries',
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
      <section id="about-ooty" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Book a Cab from Hyderabad to Ooty</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Ooty, also called Udhagamandalam, is a hill station in the Nilgiri Hills of Tamil
                Nadu. Tea gardens, gardens, lakes and viewpoints bring many visitors from Hyderabad
                for holidays and personal trips.
              </p>
              <p>
                Hyderabad to Ooty cab enquiries can be made as a one-way journey or as a round trip
                with a return to Hyderabad. Share your travel dates so the team can discuss the
                arrangement for your holiday.
              </p>
              <p>
                This is a long-distance journey to a hill region. The route, the travel schedule and
                the hill-road conditions should be discussed before you confirm the trip. Plan rest
                stops and an early start with our team.
              </p>
              <p>
                Families and groups can plan the whole journey in one private vehicle. Tell us the
                passenger count and the luggage you carry, and the team will help you discuss a
                suitable vehicle category. Couples planning a honeymoon trip can ask about a smaller
                car for two passengers.
              </p>
              <p>
                Time in Ooty can be planned around tea gardens, viewpoints, gardens and the popular
                tourist attractions. Sightseeing stops can be discussed and added to the plan where
                the schedule allows. A longer holiday may also include Coonoor and the nearby
                Nilgiri places.
              </p>
              <p>
                Read more about our{' '}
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
                  holiday packages
                </a>{' '}
                and other{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations from Hyderabad
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Travel distance, journey time and fare depend on your pickup point, the route, the
                stops and the vehicle. Share your details with our team to discuss the fare and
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
              Enquire About This Journey
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/ooty-lake-nilgiris.webp"
                alt="Calm Ooty Lake with trees on the bank and small rowing boats near a jetty"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Ooty</p>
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
            <h2 className="mt-3 display-title">Choose Your Hyderabad to Ooty Travel Option</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your holiday. Each option starts a WhatsApp enquiry, and our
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

      {/* Places to visit */}
      <section id="ooty-attractions" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Places to Visit</p>
            <h2 className="mt-3 display-title">Explore Popular Tourist Places in Ooty</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Ooty has lakes, gardens and viewpoints across the hills, and Coonoor is a short drive
              away. Tell us what you want to cover so our team can discuss the plan with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((item, index) => (
              <Reveal key={item.name} delay={index * 40}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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
                    <h3 className="font-display text-[15.5px] font-bold leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{item.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to include ${item.name} in my Hyderabad to Ooty cab trip.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Explore Destination
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-mist px-4 py-3 text-[13px] leading-relaxed text-slate">
            Boating, entry tickets, forest permissions, guided tours and other admission arrangements
            are not part of the cab service. Please check with the attraction or activity providers
            directly.
          </p>
        </div>
      </section>

      {/* Ooty and Coonoor */}
      <section id="ooty-coonoor" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Ooty and Coonoor</p>
            <h2 className="mt-3 display-title">
              Discover Ooty and Coonoor on Your Hill Station Holiday
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Travellers planning a longer hill station holiday may wish to explore both Ooty and
              Coonoor. Share your preferred sightseeing destinations and travel dates with SM Cabs
              &amp; Tours to discuss a suitable itinerary.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-navy/10 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-orange">
                  <Mountain className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">Ooty</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  The main hill station of the Nilgiris, with a lake, gardens, viewpoints and tea
                  plantations around the town.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {ootyPlaces.map((place) => (
                    <li key={place} className="flex items-start gap-2 text-[13px] text-navy">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-navy/10 bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-orange">
                  <Leaf className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">Coonoor</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  A quieter hill station on the same mountain range, known for tea estates and
                  viewpoints.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {coonoorPlaces.map((place) => (
                    <li key={place} className="flex items-start gap-2 text-[13px] text-navy">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-2xl text-[13px] leading-relaxed text-slate">
                Route feasibility, local access and any applicable charges must be confirmed with the
                team. We do not promise a fixed itinerary or travel duration.
              </p>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to discuss an Ooty and Coonoor trip from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire About Ooty and Coonoor Trip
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
            <h2 className="mt-3 display-title">Choose a Suitable Cab for Your Ooty Trip</h2>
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Ooty trip.`,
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
            <h2 className="mt-3 display-title">
              Why Enquire with SM Cabs &amp; Tours for Your Ooty Journey?
            </h2>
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
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">
              Book Your Hyderabad to Ooty Taxi in Four Simple Steps
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is enough to discuss your hill station journey.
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
      <section id="ooty-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Cab Enquiry</p>
            <h2 className="mt-3 display-title">Get a Quote for Hyderabad to Ooty Cab Booking</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with the
              available options, fare and booking confirmation.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your pickup location in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date, journey type and travel purpose.
              </li>
              <li className="flex items-start gap-2.5">
                <Sun className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                List the gardens, lakes and viewpoints in your note.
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
              <OotyEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Ooty Cab Service – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about the Ooty journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Hyderabad to Ooty cab booking.',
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
      <section id="related-destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Related Destinations</p>
            <h2 className="mt-3 display-title">Explore More Outstation Cab Services from Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Planning more journeys? Explore these destinations with SM Cabs &amp; Tours.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedDestinations.map((item, index) => (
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
                    <h3 className="font-display text-[14px] font-bold leading-snug text-navy">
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
          alt="Tea plantation slopes of the Nilgiri Hills near Ooty in soft afternoon light"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Ooty Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Ooty Holiday from Hyderabad?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Make your hill station holiday travel planning easier with SM Cabs &amp; Tours. Share
              your travel details and enquire about suitable cab options for your Ooty trip.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#ooty-enquiry" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire About Your Cab
              </a>
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                WhatsApp Now
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Prefer to talk first? Call{' '}
              <a
                href={company.phoneHref}
                className="font-semibold text-orange underline underline-offset-4"
              >
                {company.phoneDisplay}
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
