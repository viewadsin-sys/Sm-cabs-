import { useState } from 'react'
import {
  ArrowRight,
  Bus,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Clock,
  Coffee,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Route as RouteIcon,
  Sun,
  TreePine,
  Users,
  Camera,
  Landmark,
  Waves,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/coorg-cab-hero-coffee-hills.webp'
const ctaImage = '/images/coffee-plantation-coorg.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Hyderabad to Coorg cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Family and Group Travel',
  'Madikeri and Kushalnagar Trips',
  'Multiple Vehicle Categories',
]

const journeyTypes = ['One Way', 'Round Trip']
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
    title: 'One-Way Cab Service',
    text: 'For travellers looking for a one-way journey from Hyderabad to Coorg, without a return trip in the same cab.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab travelling on an open highway towards the Western Ghats',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Hyderabad to Coorg.',
  },
  {
    title: 'Round-Trip Cab Service',
    text: 'For customers planning a Coorg holiday and the return journey to Hyderabad. Share your travel date and the day you want to come back.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with green fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab from Hyderabad to Coorg.',
  },
  {
    title: 'Family Holiday Cab',
    text: 'Enquiry options for families planning a nature holiday, with the passenger count and luggage discussed before the trip.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage walking towards a cab before a holiday journey',
    icon: Sun,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a family holiday cab from Hyderabad to Coorg.',
  },
  {
    title: 'Group Travel Cab',
    text: 'Discuss suitable vehicle categories for friends and larger groups travelling together, subject to availability on your dates.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
    icon: Users,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about group travel from Hyderabad to Coorg.',
  },
  {
    title: 'Customized Coorg Sightseeing Trip',
    text: 'For travellers interested in discussing an itinerary for Madikeri, Kushalnagar and the places they wish to cover.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road passing through green countryside on a multi-stop journey',
    icon: MapPin,
    message:
      'Hello SM Cabs and Tours, I would like to discuss a customized sightseeing trip from Hyderabad to Coorg.',
  },
]

const attractions = [
  {
    name: 'Madikeri Fort',
    text: 'A historic attraction in the heart of Madikeri, with old walls, gateways and buildings that show the town’s past.',
    image: '/images/madikeri-fort-coorg.webp',
    alt: 'Old stone walls and arched gateway of Madikeri Fort in Coorg',
  },
  {
    name: 'Raja’s Seat',
    text: 'A popular viewpoint in Madikeri, known for scenic hill and valley views, especially around sunset.',
    image: '/images/rajas-seat-coorg.webp',
    alt: 'Terraced garden viewpoint looking over green valleys at Raja’s Seat, Madikeri',
  },
  {
    name: 'Abbey Falls',
    text: 'A well-known waterfall near Madikeri, surrounded by lush greenery and coffee estate trees.',
    image: '/images/abbey-falls-coorg.webp',
    alt: 'Abbey Falls dropping between rocks into a pool surrounded by forest',
  },
  {
    name: 'Dubare Elephant Camp',
    text: 'A nature and wildlife-related attraction near the Cauvery River. Activities and access depend on local operating rules.',
    image: '/images/dubare-cauvery-river-coorg.webp',
    alt: 'Calm stretch of the Cauvery River with forest on both banks near Dubare',
  },
  {
    name: 'Talakaveri',
    text: 'A sacred location in the Brahmagiri hills, associated with the origin of the Cauvery River.',
    image: '/images/talakaveri-coorg.webp',
    alt: 'Temple tank and stone steps on a green hilltop at Talakaveri in Kodagu',
  },
  {
    name: 'Bhagamandala',
    text: 'A pilgrimage destination near Talakaveri, at the meeting point of river branches in Kodagu.',
    image: '/images/bhagamandala-temple-coorg.webp',
    alt: 'Temple courtyard and gopuram at Bhagamandala in Kodagu',
  },
  {
    name: 'Nisargadhama',
    text: 'A nature destination with green surroundings near Kushalnagar, reached by a walkway over the river.',
    image: '/images/nisargadhama-coorg.webp',
    alt: 'Rope bridge over the Cauvery River leading into bamboo forest at Nisargadhama',
  },
  {
    name: 'Golden Temple (Namdroling Monastery)',
    text: 'A prominent Tibetan Buddhist monastery at Bylakuppe, near Kushalnagar, known for its large prayer hall and gold roofs.',
    image: '/images/golden-temple-bylakuppe.webp',
    alt: 'Gold-roofed Namdroling Monastery with prayer flags at Bylakuppe',
  },
  {
    name: 'Iruppu Falls',
    text: 'A scenic waterfall in the Brahmagiri region of Kodagu, set in thick forest.',
    image: '/images/iruppu-falls-coorg.webp',
    alt: 'Iruppu Falls spreading over dark rock steps in the Brahmagiri hills',
  },
  {
    name: 'Mandalpatti Viewpoint',
    text: 'A popular viewpoint in the Coorg hills. Access and vehicle restrictions may apply on the hill track.',
    image: '/images/mandalpatti-viewpoint-coorg.webp',
    alt: 'Grassy hilltop at Mandalpatti looking over rolling green Coorg hills',
  },
  {
    name: 'Coffee Plantations',
    text: 'Coorg is known for its coffee-growing landscapes. Plantation visits depend on the estate and local rules.',
    image: '/images/coffee-plantation-coorg.webp',
    alt: 'Coffee bushes with red berries under tall shade trees in a Coorg plantation',
  },
  {
    name: 'Harangi Dam',
    text: 'A scenic location near Kushalnagar, with a reservoir surrounded by hills and forest.',
    image: '/images/harangi-dam-coorg.webp',
    alt: 'Harangi Dam across its reservoir with green hills around the water',
  },
]

const experiences = [
  {
    title: 'Coffee Plantation Landscapes',
    text: 'Drive through coffee country, where estates sit under tall shade trees across the hills.',
    image: '/images/coffee-plantation-coorg.webp',
    alt: 'Coffee plants with red berries in a shaded Coorg estate',
    icon: Coffee,
  },
  {
    title: 'Waterfalls and Nature',
    text: 'Abbey Falls and Iruppu Falls are two of the well-known waterfall stops in the region.',
    image: '/images/abbey-falls-coorg.webp',
    alt: 'Waterfall between green forest rocks near Madikeri',
    icon: Waves,
  },
  {
    title: 'Hill Viewpoints',
    text: 'Raja’s Seat and Mandalpatti give wide views of the valleys and hills around Coorg.',
    image: '/images/mandalpatti-viewpoint-coorg.webp',
    alt: 'Green hill ridge seen from a Coorg viewpoint',
    icon: Mountain,
  },
  {
    title: 'Temple Visits',
    text: 'Talakaveri and Bhagamandala are important pilgrimage places in the Kodagu region.',
    image: '/images/talakaveri-coorg.webp',
    alt: 'Temple tank on a hilltop at Talakaveri',
    icon: Landmark,
  },
  {
    title: 'Family Sightseeing',
    text: 'Plan a day around gardens, viewpoints and easy stops that suit children and elders.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage ready for a holiday road trip',
    icon: Users,
  },
  {
    title: 'Photography Destinations',
    text: 'Misty hills, plantation rows and old buildings give many photo stops along the way.',
    image: '/images/rajas-seat-coorg.webp',
    alt: 'Valley view from Raja’s Seat in Madikeri',
    icon: Camera,
  },
]

const tripPlans = [
  {
    title: 'Option A – Madikeri Sightseeing',
    text: 'A plan built around the town of Madikeri and its nearby stops.',
    places: ['Madikeri Fort', 'Raja’s Seat', 'Abbey Falls', 'Local sightseeing'],
  },
  {
    title: 'Option B – Kushalnagar and Surroundings',
    text: 'A plan for travellers who want to stay around Kushalnagar and Bylakuppe.',
    places: ['Nisargadhama', 'Golden Temple', 'Dubare region', 'Harangi Dam'],
  },
  {
    title: 'Option C – Nature and Scenic Coorg',
    text: 'A plan for the southern side of Kodagu, with temples, falls and plantations.',
    places: ['Talakaveri', 'Bhagamandala', 'Iruppu Falls', 'Coffee plantation surroundings'],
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
    text: 'A comfortable category for a couple or a small family.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for bags and hill roads.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group enquiries.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries to Coorg.',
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
    title: 'Outstation Cab Enquiry',
    text: 'Send your journey details for a Hyderabad to Coorg trip and our team will reply.',
  },
  {
    icon: Car,
    title: 'One-Way and Round-Trip Enquiry Options',
    text: 'Ask about a single journey or a return trip with the same cab.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Planning',
    text: 'Share your passenger count and luggage before you choose a category.',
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
    title: 'Customised Travel Enquiries',
    text: 'Talk about Madikeri, Kushalnagar and the stops that suit your plan.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Travel Details',
    text: 'Send your pickup location, travel date and passenger count.',
  },
  {
    number: '02',
    title: 'Choose Your Vehicle Preference',
    text: 'Select a category that fits your group and luggage.',
  },
  {
    number: '03',
    title: 'Confirm Fare and Availability',
    text: 'Our team checks the route, fare and vehicle availability for your dates.',
  },
  {
    number: '04',
    title: 'Finalize Your Booking',
    text: 'Your booking is confirmed only after the business verifies and accepts the enquiry.',
  },
]

const faqs = [
  {
    q: 'Can I book a cab from Hyderabad to Coorg?',
    a: 'Yes, you can send an enquiry for a Hyderabad to Coorg cab. Share your travel date, pickup location and passenger details with our team.',
  },
  {
    q: 'Do you provide one-way cab enquiries?',
    a: 'You can enquire about a one-way journey from Hyderabad to Coorg. Confirm availability and applicable charges with the team.',
  },
  {
    q: 'Can I book a round-trip cab to Coorg?',
    a: 'You can enquire about a round trip by sharing your travel date and return date.',
  },
  {
    q: 'Can I plan Coorg sightseeing with SM Cabs & Tours?',
    a: 'You can discuss sightseeing stops with the team. Entry fees, guided tours, plantation access and other activity charges are not part of the cab service.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
  },
  {
    q: 'Can families and groups book outstation cabs?',
    a: 'You can enquire about a suitable vehicle category based on your passenger count and luggage.',
  },
  {
    q: 'Can I customize my Coorg itinerary?',
    a: 'You can share your preferred places in Madikeri, Kushalnagar or other parts of Kodagu and discuss a suitable plan with the team.',
  },
  {
    q: 'How can I enquire about cab fares?',
    a: `Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
  {
    q: 'Can I include Madikeri and Kushalnagar in my trip?',
    a: 'You can discuss a plan that covers both places. Confirm the route, travel schedule and applicable charges with the team.',
  },
  {
    q: 'How do I book a Hyderabad to Coorg cab?',
    a: 'Fill in the enquiry form on this page or send a message on WhatsApp. Our team replies with the available options and next steps.',
  },
]

const relatedDestinations = [
  {
    name: 'Hyderabad to Ooty Cab Service',
    text: 'Tea hills, Ooty Lake and Coonoor.',
    image: '/images/ooty-cab-hero-tea-hills.webp',
    alt: 'Tea plantations and green hills of Ooty in the Nilgiris',
    href: '/hyderabad-to-ooty-cab',
  },
  {
    name: 'Hyderabad to Goa Cab Service',
    text: 'Beaches, old churches and the coast.',
    image: '/images/goa-cab-hero-beach-sunset.webp',
    alt: 'Palm-lined beach and the Arabian Sea at sunset in Goa',
    href: '/hyderabad-to-goa-cab',
  },
  {
    name: 'Hyderabad to Visakhapatnam Cab Service',
    text: 'RK Beach, Kailasagiri and the Vizag coast.',
    image: '/images/visakhapatnam-cab-hero-rk-beach.webp',
    alt: 'RK Beach and the Bay of Bengal coastline at Visakhapatnam',
    href: '/hyderabad-to-visakhapatnam-cab',
  },
  {
    name: 'Hyderabad to Araku Cab Service',
    text: 'The Araku valley, Borra Caves and coffee hills.',
    image: '/images/araku-cab-hero-coffee-hills.webp',
    alt: 'Green coffee-covered hills in the Araku valley region',
    href: '/hyderabad-to-araku-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Mallikarjuna Swamy Temple and the Krishna river.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Temple tower above wooded hills and the Krishna river near Srisailam',
    href: '/hyderabad-to-srisailam-cab',
  },
]

const baseMessage =
  'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Coorg cab.'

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
    destination: 'Coorg',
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
      document.getElementById(`coorg-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Coorg'}`,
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
        <label className="label" htmlFor="coorg-hero-pickup">
          Pickup Location
        </label>
        <input
          id="coorg-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'coorg-hero-pickup-error' : undefined}
        />
        {errorText('coorg-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-hero-destination">
          Destination
        </label>
        <input
          id="coorg-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="coorg-hero-travelDate">
          Travel Date
        </label>
        <input
          id="coorg-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'coorg-hero-travelDate-error' : undefined}
        />
        {errorText('coorg-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-hero-returnDate">
          Return Date <span className="font-normal text-slate">(optional)</span>
        </label>
        <input
          id="coorg-hero-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className={inputClass('returnDate')}
          aria-invalid={errors.returnDate ? 'true' : undefined}
          aria-describedby={errors.returnDate ? 'coorg-hero-returnDate-error' : undefined}
        />
        {errorText('coorg-hero-returnDate-error', errors, 'returnDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="coorg-hero-passengers">
          Passengers
        </label>
        <select
          id="coorg-hero-passengers"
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

function CoorgEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    destination: 'Coorg',
    tripType: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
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
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`coorg-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Coorg'}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return date: ${form.returnDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Vehicle preference: ${form.vehicle}`,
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
        <label className="label" htmlFor="coorg-name">
          Full Name
        </label>
        <input
          id="coorg-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'coorg-name-error' : undefined}
        />
        {errorText('coorg-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-mobile">
          Mobile Number
        </label>
        <input
          id="coorg-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'coorg-mobile-error' : undefined}
        />
        {errorText('coorg-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-pickup">
          Pickup Location
        </label>
        <input
          id="coorg-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Gachibowli, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'coorg-pickup-error' : undefined}
        />
        {errorText('coorg-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-destination">
          Destination
        </label>
        <input
          id="coorg-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="coorg-tripType">
          Journey Type
        </label>
        <select
          id="coorg-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'coorg-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('coorg-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="coorg-travelDate">
          Travel Date
        </label>
        <input
          id="coorg-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'coorg-travelDate-error' : undefined}
        />
        {errorText('coorg-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="coorg-returnDate">
            Return Date
          </label>
          <input
            id="coorg-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'coorg-returnDate-error' : undefined}
          />
          {errorText('coorg-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="coorg-passengers">
          Number of Passengers
        </label>
        <select
          id="coorg-passengers"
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
        <label className="label" htmlFor="coorg-vehicle">
          Vehicle Preference
        </label>
        <select
          id="coorg-vehicle"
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
        <label className="label" htmlFor="coorg-requirements">
          Additional Requirements
        </label>
        <textarea
          id="coorg-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, Madikeri and Kushalnagar sightseeing, number of days in Coorg or luggage details."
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

export default function CoorgCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Coffee plantations and misty green hills of Coorg in the Western Ghats"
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
              <li className="text-white/85">Hyderabad to Coorg</li>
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
                Hyderabad to Coorg Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Plan your journey from Hyderabad to Coorg with SM Cabs &amp; Tours. Explore the
                beauty of Kodagu with flexible outstation cab options for family holidays, nature
                trips and customized sightseeing journeys.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to plan a Hyderabad to Coorg cab trip.',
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
                  Hyderabad to Coorg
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
            'Coorg and Kodagu Travel',
            'One-Way and Round Trip',
            'Family and Group Enquiries',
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
      <section id="about-coorg" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Book a Cab from Hyderabad to Coorg</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Coorg, also known as Kodagu, is a district of Karnataka in the Western Ghats. It is
                known for coffee plantations, waterfalls, temples and green hill views. Madikeri is an
                important town and a common base for a Coorg holiday.
              </p>
              <p>
                Many families travel from Hyderabad to Coorg for a short holiday, and couples and
                groups often plan the same journey for a quiet nature break. You can enquire about a
                one-way journey or a round trip with a return to Hyderabad.
              </p>
              <p>
                This is a long-distance outstation journey through more than one state. The route, the
                travel schedule and the road conditions should be discussed with our team before you
                confirm the trip.
              </p>
              <p>
                Pickup can be planned from your address in Hyderabad, and the travel plan can be
                shaped around your dates. Share your passenger count and luggage details so the team
                can help you discuss a suitable vehicle category.
              </p>
              <p>
                Time in Coorg can be planned around Madikeri, Kushalnagar, Talakaveri and the coffee
                country. Customized journeys can be discussed for families and groups who want to add
                their own stops.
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
                src="/images/coffee-plantation-coorg.webp"
                alt="Coffee bushes with red berries under tall shade trees in a Coorg plantation"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Coorg</p>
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
            <h2 className="mt-3 display-title">Choose Your Hyderabad to Coorg Travel Option</h2>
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

      {/* Attractions */}
      <section id="coorg-attractions" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Explore Coorg</p>
            <h2 className="mt-3 display-title">Explore Coorg – Tourist Attractions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Coorg has forts, viewpoints, waterfalls and temples across the district. Tell us which
              places you want to cover so our team can discuss the plan with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((item, index) => (
              <Reveal key={item.name} delay={index * 35}>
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
                        `Hello SM Cabs and Tours, I would like to include ${item.name} in my Hyderabad to Coorg cab trip.`,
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
            Entry tickets, guided tours, safari or camp bookings, plantation access, permits and
            special activities are not part of the cab service. Please check with the attraction or
            activity provider directly.
          </p>
        </div>
      </section>

      {/* Experiences */}
      <section id="coorg-experiences" className="scroll-mt-24 bg-navy py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              Coorg Travel Experiences
            </p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              What a Coorg Holiday Can Include
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-base">
              Coorg is a mix of plantation country, forest and hill views. These are the experiences
              that most travellers ask about.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 60}>
                  <article className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/5">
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
                    <div className="p-5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange text-navy">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-display text-[16.5px] font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">{item.text}</p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trip planning */}
      <section id="trip-planning" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Trip Planning Ideas</p>
            <h2 className="mt-3 display-title">Suggested Coorg Trip Planning</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are sample ideas, not fixed packages. The actual sightseeing plan depends on your
              travel dates, road conditions, local restrictions and your own preferences.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {tripPlans.map((plan, index) => (
              <Reveal key={plan.title} delay={index * 60}>
                <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-orange">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-navy">
                    {plan.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{plan.text}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {plan.places.map((place) => (
                      <li key={place} className="flex items-start gap-2 text-[13px] text-navy">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-2xl text-[13px] leading-relaxed text-slate">
                Share your preferred plan and dates with our team. Route feasibility and any
                applicable charges must be confirmed before booking.
              </p>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to discuss a Coorg trip plan from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Discuss Your Coorg Plan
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
            <h2 className="mt-3 display-title">Choose a Suitable Cab for Your Coorg Trip</h2>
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Coorg trip.`,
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
              Why Choose SM Cabs &amp; Tours for Your Coorg Journey?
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

      {/* Booking process */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Process</p>
            <h2 className="mt-3 display-title">Book Your Hyderabad to Coorg Cab in Four Steps</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A booking is confirmed only after the business verifies and accepts the enquiry.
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
      <section id="coorg-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Cab Enquiry</p>
            <h2 className="mt-3 display-title">Get a Quote for Your Coorg Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with the
              available options, fare and next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your pickup location in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date and the journey type.
              </li>
              <li className="flex items-start gap-2.5">
                <TreePine className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                List the Coorg places you want to visit in your note.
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
              <CoorgEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Coorg Cab Service – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about the Coorg journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Hyderabad to Coorg cab booking.',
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
          alt="Coffee plantation rows under shade trees in Coorg"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Coorg Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Coorg Trip from Hyderabad?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Contact SM Cabs &amp; Tours to enquire about outstation cab options for your Coorg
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
              <a href="#coorg-enquiry" className="font-semibold text-orange underline underline-offset-4">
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
