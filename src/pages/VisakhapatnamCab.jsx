import { useState } from 'react'
import {
  ArrowRight,
  Briefcase,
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

const heroImage = '/images/visakhapatnam-cab-hero-rk-beach.webp'
const ctaImage = '/images/rk-beach-visakhapatnam.webp'

const whatsappNow = waLink(
  'Hello SM Cabs and Tours, I would like to chat about a Hyderabad to Visakhapatnam cab booking.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Family Holiday Travel',
  'Business Travel Enquiries',
  'Multiple Vehicle Categories',
]

const journeyTypes = ['One Way', 'Round Trip']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const travelPurposes = ['Family Holiday', 'Business', 'Sightseeing', 'Temple Visit', 'Other']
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
    text: 'For travellers looking for a one-way journey from Hyderabad to Visakhapatnam, without a return trip with the same cab.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab travelling on an open highway towards a coastal city',
    icon: RouteIcon,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a one-way cab from Hyderabad to Visakhapatnam.',
  },
  {
    title: 'Round-Trip Cab Service',
    text: 'For customers planning a Vizag visit and the return journey to Hyderabad. Tell us your travel date and the day you want to come back.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with green fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a round-trip cab from Hyderabad to Visakhapatnam.',
  },
  {
    title: 'Family Holiday Travel',
    text: 'Enquiry options for families planning a beach holiday or a sightseeing trip to Vizag.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Indian family in traditional clothes walking together on a holiday',
    icon: Users,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a family holiday cab from Hyderabad to Visakhapatnam.',
  },
  {
    title: 'Business Travel',
    text: 'For professionals travelling to Visakhapatnam for meetings, work or other business requirements.',
    image: '/images/corporate-cab-business-travel.webp',
    alt: 'Business traveller with a laptop bag getting into a cab outside an office',
    icon: Briefcase,
    message:
      'Hello SM Cabs and Tours, I would like to enquire about a cab from Hyderabad to Visakhapatnam for business travel.',
  },
  {
    title: 'Custom Sightseeing Trip',
    text: 'For travellers interested in discussing a customised Vizag sightseeing itinerary with the beaches, viewpoints and museums that suit their group.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road passing through green countryside on a multi-stop journey',
    icon: MapPin,
    message:
      'Hello SM Cabs and Tours, I would like to discuss a custom sightseeing trip from Hyderabad to Visakhapatnam.',
  },
]

const attractions = [
  {
    name: 'RK Beach',
    text: 'Ramakrishna Beach is one of the well-known beaches in Visakhapatnam, popular for coastal views and seaside walks along the promenade.',
    image: '/images/rk-beach-visakhapatnam.webp',
    alt: 'City beach promenade with sand, fishing boats and palm trees at Visakhapatnam',
  },
  {
    name: 'Kailasagiri',
    text: 'A hilltop destination offering panoramic views of the coastline and the city. Visitors can check the current park arrangements on their own.',
    image: '/images/kailasagiri-visakhapatnam.webp',
    alt: 'Hilltop park with a large white statue, gardens and a view of the Visakhapatnam coast',
  },
  {
    name: 'Submarine Museum – INS Kursura',
    text: 'A naval museum housed inside a decommissioned submarine, offering visitors a look at India’s naval history. Check the current visiting arrangements independently.',
    image: '/images/submarine-museum-visakhapatnam.webp',
    alt: 'Decommissioned submarine displayed as a museum beside the sea at Visakhapatnam',
  },
  {
    name: 'TU 142 Aircraft Museum',
    text: 'An aviation museum featuring a preserved naval aircraft and related displays. Museum tickets and timings are separate from the cab service.',
    image: '/images/tu142-aircraft-museum-visakhapatnam.webp',
    alt: 'Large grey naval aircraft on display as a museum exhibit near the Visakhapatnam coast',
  },
  {
    name: 'Rushikonda Beach',
    text: 'A popular beach destination known for its coastal scenery and recreational appeal. Follow the current local safety guidance near the water.',
    image: '/images/rushikonda-beach-visakhapatnam.webp',
    alt: 'Curved beach with golden sand and green hills behind near Visakhapatnam',
  },
  {
    name: 'Yarada Beach',
    text: 'A scenic beach surrounded by hills and natural landscape. The drive there passes through the hills south of the city.',
    image: '/images/yarada-beach-visakhapatnam.webp',
    alt: 'Secluded beach framed by rocky green hills with fishing boats near the shore',
  },
  {
    name: 'Simhachalam Temple',
    text: 'A significant Hindu temple dedicated to Sri Varaha Lakshmi Narasimha Swamy, located near Visakhapatnam. Temple rules and timings should be checked before the visit.',
    image: '/images/simhachalam-temple-visakhapatnam.webp',
    alt: 'Hill temple with a tall gopuram and a long flight of stone steps near Visakhapatnam',
  },
  {
    name: "Dolphin's Nose",
    text: 'A prominent coastal landmark and viewpoint in the Visakhapatnam region. Visitors can check access conditions on the day of the trip.',
    image: '/images/dolphins-nose-visakhapatnam.webp',
    alt: 'Rocky headland with a lighthouse jutting into the sea on the Visakhapatnam coast',
  },
  {
    name: 'Thotlakonda Buddhist Complex',
    text: 'An archaeological Buddhist site with historical remains and coastal surroundings. The site is a short detour from the beach road.',
    image: '/images/thotlakonda-buddhist-complex.webp',
    alt: 'Ancient Buddhist brick stupa ruins on a hilltop overlooking the sea',
  },
  {
    name: 'Bheemili Beach',
    text: 'A coastal destination in the wider Visakhapatnam region, known for its beach and historic surroundings. It can be added to an extended trip.',
    image: '/images/bheemili-beach-visakhapatnam.webp',
    alt: 'Quiet beach with coconut palms, small boats and a church tower in the distance',
  },
]

const arakuCards = [
  {
    name: 'Araku Valley',
    text: 'A green valley in the Eastern Ghats, known for its cool weather and scenery.',
    image: '/images/araku-cab-hero-coffee-hills.webp',
    alt: 'Green coffee-covered hills in the Araku valley region',
  },
  {
    name: 'Borra Caves',
    text: 'Limestone caves with large rock formations, a well-known stop on the Araku route.',
    image: '/images/borra-caves-araku.webp',
    alt: 'Limestone cave interior with large rock formations at Borra',
  },
  {
    name: 'Katiki Waterfalls',
    text: 'A waterfall near Araku that visitors may add to a longer day out in the valley.',
    image: '/images/katiki-waterfalls-araku.webp',
    alt: 'Waterfall flowing over rocks among trees near Araku',
  },
  {
    name: 'Padmapuram Gardens',
    text: 'A garden area in Araku with trees, flower beds and a toy train, often visited with family.',
    image: '/images/padmapuram-gardens-araku.webp',
    alt: 'Garden with trees, flower beds and paved paths at Padmapuram near Araku',
  },
  {
    name: 'Coffee Plantations',
    text: 'The hills around Araku are known for coffee, and plantation stops can be discussed for the trip.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in the Araku Valley',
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
    text: 'A comfortable category for a city journey or a business trip.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for bags and a longer outstation journey.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group holiday enquiries.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries to Vizag.',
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
    title: 'One-Way and Round-Trip Enquiries',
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
    icon: Briefcase,
    title: 'Business Travel Enquiry Options',
    text: 'Add your meeting time and city stops to the enquiry so the plan is clear.',
  },
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Booking Enquiries',
    text: 'Send your pickup location, date and journey type in one message.',
  },
  {
    icon: MapPin,
    title: 'Flexible Sightseeing Discussions',
    text: 'Talk about the beach drive, the hill viewpoints and the stops that suit your group.',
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
    text: 'Confirm the fare, availability and itinerary with the team.',
  },
  {
    number: '04',
    title: 'Receive Booking Confirmation',
    text: 'Proceed after the business confirms your booking.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Visakhapatnam?',
    a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
  },
  {
    q: 'Is Vizag also known as Visakhapatnam?',
    a: 'Yes. Vizag is a commonly used short name for Visakhapatnam.',
  },
  {
    q: 'Can I book a one-way cab from Hyderabad to Vizag?',
    a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
  },
  {
    q: 'Are round-trip cabs available from Hyderabad to Visakhapatnam?',
    a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
  },
  {
    q: 'Can I visit RK Beach and Kailasagiri using this cab service?',
    a: 'You can discuss including these destinations in your sightseeing itinerary. Confirm the route, schedule and applicable charges with the team.',
  },
  {
    q: 'Can I combine Vizag and Araku Valley in one trip?',
    a: 'You can discuss an extended itinerary covering both destinations. Confirm route feasibility, travel dates and additional charges with the team.',
  },
  {
    q: 'Which vehicles can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
  },
  {
    q: 'Can families and groups travel to Vizag?',
    a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
  },
  {
    q: 'How can I know the cab fare?',
    a: `Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
]

const relatedDestinations = [
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Tirumala, Tiruchanur and city temples, with one-way and round-trip enquiries.',
    image: '/images/tirumala-venkateswara-temple.webp',
    alt: 'South Indian hill temple with a tall golden gopuram at Tirumala',
    href: '/hyderabad-to-tirupati-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Mallikarjuna Swamy Temple, Srisailam Dam and Pathala Ganga.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Temple tower above wooded hills and the Krishna river near Srisailam',
    href: '/hyderabad-to-srisailam-cab',
  },
  {
    name: 'Hyderabad to Araku Cab Service',
    text: 'The Araku valley, Borra Caves and the Eastern Ghats on a long holiday trip.',
    image: '/images/araku-cab-hero-coffee-hills.webp',
    alt: 'Green coffee-covered hills in the Araku valley region',
    href: '/hyderabad-to-araku-cab',
  },
  {
    name: 'Hyderabad to Srikalahasti Cab Service',
    text: 'The Vayu Lingam temple, Bharadwaja Tirtham and nearby shrines.',
    image: '/images/sri-kalahasteeswara-temple.webp',
    alt: 'Ancient South Indian Shiva temple with a carved gopuram in Srikalahasti',
    href: '/hyderabad-to-srikalahasti-cab',
  },
  {
    name: 'Hyderabad to Yadagirigutta Cab Service',
    text: 'The Yadadri hill temple, Surendrapuri and Bhongir Fort on the same route.',
    image: '/images/yadadri-temple-hill.webp',
    alt: 'Rocky temple hill with steps up to a temple complex at Yadadri',
    href: '/hyderabad-to-yadagirigutta-cab',
  },
  {
    name: 'Hyderabad to Basara Cab Service',
    text: 'Gnana Saraswathi Temple, the Godavari river bank and nearby places.',
    image: '/images/gnana-saraswathi-temple-basara.webp',
    alt: 'White and gold Saraswathi temple gopuram at Basara',
    href: '/hyderabad-to-basara-cab',
  },
  {
    name: 'Hyderabad to Bhadrachalam Cab Service',
    text: 'Sri Sita Ramachandra Swamy Temple, Parnasala and the Godavari river.',
    image: '/images/sita-ramachandra-swamy-temple-bhadrachalam.webp',
    alt: 'Rama temple with a tall carved gopuram at Bhadrachalam',
    href: '/hyderabad-to-bhadrachalam-cab',
  },
  {
    name: 'Hyderabad to Annavaram Cab Service',
    text: 'Sri Veera Venkata Satyanarayana Swamy Temple on Ratnagiri Hill.',
    image: '/images/satyanarayana-swamy-temple-annavaram.webp',
    alt: 'Hill temple with a tall white gopuram at Annavaram',
    href: '/hyderabad-to-annavaram-cab',
  },
  {
    name: 'Hyderabad to Mantralayam Cab Service',
    text: 'Sri Raghavendra Swamy Mutt, the Tungabhadra river and nearby places.',
    image: '/images/raghavendra-swamy-mutt-mantralayam.webp',
    alt: 'White mutt and temple complex at Mantralayam',
    href: '/hyderabad-to-mantralayam-cab',
  },
  {
    name: 'Hyderabad to Vemulawada Cab Service',
    text: 'Sri Raja Rajeshwara Swamy Temple and the sacred tank in the temple town.',
    image: '/images/raja-rajeshwara-swamy-temple-vemulawada.webp',
    alt: 'South Indian Shiva temple with a tall ornate gopuram at Vemulawada',
    href: '/hyderabad-to-vemulawada-cab',
  },
  {
    name: 'Hyderabad to Medaram Cab Service',
    text: 'The Sammakka Saralamma sacred sites and the forest area around Medaram.',
    image: '/images/sammakka-saralamma-sacred-site-medaram.webp',
    alt: 'Open-air sacred site under forest trees at Medaram',
    href: '/hyderabad-to-medaram-cab',
  },
  {
    name: 'Hyderabad to Vijayawada Cab Service',
    text: 'Kanaka Durga Temple, Prakasam Barrage and the Krishna river front.',
    image: '/images/vijayawada-cab-hero-prakasam-barrage.webp',
    alt: 'Barrage across the Krishna River at Vijayawada',
    href: '/hyderabad-to-vijayawada-cab',
  },
]

const baseMessage =
  'Hello SM Cabs and Tours, I would like to enquire about a Hyderabad to Visakhapatnam cab.'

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
    destination: 'Visakhapatnam',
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
      document.getElementById(`visakhapatnam-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Visakhapatnam'}`,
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
        <label className="label" htmlFor="visakhapatnam-hero-pickup">
          Pickup Location
        </label>
        <input
          id="visakhapatnam-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'visakhapatnam-hero-pickup-error' : undefined}
        />
        {errorText('visakhapatnam-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-hero-destination">
          Destination
        </label>
        <input
          id="visakhapatnam-hero-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-hero-tripType">
          Journey Type
        </label>
        <select
          id="visakhapatnam-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'visakhapatnam-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('visakhapatnam-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-hero-travelDate">
          Travel Date
        </label>
        <input
          id="visakhapatnam-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'visakhapatnam-hero-travelDate-error' : undefined}
        />
        {errorText('visakhapatnam-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="visakhapatnam-hero-passengers">
          Number of Passengers
        </label>
        <select
          id="visakhapatnam-hero-passengers"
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

function VisakhapatnamEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    destination: 'Visakhapatnam',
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
      document.getElementById(`visakhapatnam-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination || 'Visakhapatnam'}`,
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
        <label className="label" htmlFor="visakhapatnam-name">
          Full Name
        </label>
        <input
          id="visakhapatnam-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'visakhapatnam-name-error' : undefined}
        />
        {errorText('visakhapatnam-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-mobile">
          Mobile Number
        </label>
        <input
          id="visakhapatnam-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'visakhapatnam-mobile-error' : undefined}
        />
        {errorText('visakhapatnam-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-pickup">
          Pickup Location
        </label>
        <input
          id="visakhapatnam-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Madhapur, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'visakhapatnam-pickup-error' : undefined}
        />
        {errorText('visakhapatnam-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-destination">
          Destination
        </label>
        <input
          id="visakhapatnam-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-tripType">
          Journey Type
        </label>
        <select
          id="visakhapatnam-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'visakhapatnam-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('visakhapatnam-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="visakhapatnam-travelDate">
          Travel Date
        </label>
        <input
          id="visakhapatnam-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'visakhapatnam-travelDate-error' : undefined}
        />
        {errorText('visakhapatnam-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="visakhapatnam-returnDate">
            Return Date
          </label>
          <input
            id="visakhapatnam-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'visakhapatnam-returnDate-error' : undefined}
          />
          {errorText('visakhapatnam-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="visakhapatnam-passengers">
          Number of Passengers
        </label>
        <select
          id="visakhapatnam-passengers"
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
        <label className="label" htmlFor="visakhapatnam-vehicle">
          Vehicle Preference
        </label>
        <select
          id="visakhapatnam-vehicle"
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
        <label className="label" htmlFor="visakhapatnam-purpose">
          Travel Purpose
        </label>
        <select
          id="visakhapatnam-purpose"
          value={form.purpose}
          onChange={update('purpose')}
          className={inputClass('purpose')}
          aria-invalid={errors.purpose ? 'true' : undefined}
          aria-describedby={errors.purpose ? 'visakhapatnam-purpose-error' : undefined}
        >
          <option value="">Select travel purpose</option>
          {travelPurposes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('visakhapatnam-purpose-error', errors, 'purpose')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="visakhapatnam-requirements">
          Additional Requirements
        </label>
        <textarea
          id="visakhapatnam-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, RK Beach and Kailasagiri stops, an early start or luggage details."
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

export default function VisakhapatnamCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="RK Beach and the Bay of Bengal coastline at Visakhapatnam"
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
              <li className="text-white/85">Hyderabad to Visakhapatnam</li>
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
                Hyderabad to Visakhapatnam Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Planning a trip from Hyderabad to Visakhapatnam? SM Cabs &amp; Tours helps you enquire
                about suitable private cab options for family holidays, business travel, beach visits
                and sightseeing. Whether you need a one-way journey or a round trip, share your travel
                details and discuss suitable vehicle options with our team.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to book a Hyderabad to Visakhapatnam cab.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Vizag Cab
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
                  Hyderabad to Visakhapatnam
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
            'Vizag Outstation Travel',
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
      <section id="about-visakhapatnam" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Journey</p>
            <h2 className="mt-3 display-title">Book a Cab from Hyderabad to Visakhapatnam</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Visakhapatnam, or Vizag, is a port city on the Bay of Bengal in Andhra Pradesh. People
                travel there for beach holidays, family visits and work. A private cab keeps the group
                together and lets you plan the day around your own timing.
              </p>
              <p>
                Hyderabad to Visakhapatnam cab enquiries can be made as a one-way journey or as a round
                trip with a return to Hyderabad. Share your travel date and return date so the team can
                discuss the arrangement for your trip.
              </p>
              <p>
                Family holidays and group trips can be planned in one vehicle. Tell us the passenger
                count and the luggage you carry, and the team will help you discuss a suitable category.
                Solo travellers and couples can ask about a smaller car.
              </p>
              <p>
                The city has beaches along the coast, hill viewpoints and a naval museum. Simhachalam
                Temple and the older sites around the region can be added where the timing allows. The
                sights you want to see, and the time at each stop, can be discussed before the trip.
              </p>
              <p>
                Some travellers plan a longer holiday and add Araku Valley to the same journey. That
                kind of extended trip needs more days and a different plan, so please discuss the route
                and the charges with the team before you book.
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
                src="/images/rk-beach-visakhapatnam.webp"
                alt="City beach promenade with sand, fishing boats and palm trees at Visakhapatnam"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Visakhapatnam</p>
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
            <h2 className="mt-3 display-title">Choose Your Hyderabad to Vizag Travel Option</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts a WhatsApp enquiry, and our team
              replies with the details.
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
      <section id="visakhapatnam-attractions" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Places to Visit</p>
            <h2 className="mt-3 display-title">Explore Popular Tourist Places in Visakhapatnam</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A Vizag trip can include the beach road, the hill viewpoints, the museums and the temple
              on the hill. Tell us what you want to cover so our team can discuss the plan with you.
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
                        `Hello SM Cabs and Tours, I would like to include ${item.name} in my Hyderabad to Visakhapatnam cab trip.`,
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
            Entry tickets, museum admission, temple darshan, boating and other activities are not part
            of the cab service. Please check the current timings, safety guidance and arrangements at
            each place.
          </p>
        </div>
      </section>

      {/* Vizag and Araku */}
      <section
        id="vizag-araku"
        className="relative isolate scroll-mt-24 overflow-hidden bg-navy py-16 sm:py-20 lg:py-24"
      >
        <img
          src="/images/araku-cab-hero-coffee-hills.webp"
          alt="Green coffee-covered hills in the Araku valley region"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy via-navy/95 to-navy" />

        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
              Optional Extended Trip
            </p>
            <h2 className="mt-3 font-display text-[27px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[40px]">
              Explore Vizag and Araku Valley on an Extended Trip
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75 sm:text-base">
              Travellers planning a longer holiday may wish to combine Visakhapatnam sightseeing with a
              visit to Araku Valley. Discuss your preferred travel dates, sightseeing requirements and
              vehicle needs with SM Cabs &amp; Tours to explore a suitable itinerary.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {arakuCards.map((card, index) => (
              <Reveal key={card.name} delay={index * 50}>
                <div className="h-full overflow-hidden rounded-2xl border border-white/12 bg-white/[0.06]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-28 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display text-[14px] font-bold text-white">{card.name}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/65">{card.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-7 flex flex-col gap-5 rounded-2xl border border-orange/40 bg-orange/[0.08] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <p className="max-w-2xl text-[13px] leading-relaxed text-white/85">
                <span className="font-semibold text-orange">Please note: </span>
                These places are not part of every cab booking. Route feasibility, access and any
                additional charges must be confirmed with the team. You can also read our{' '}
                <a
                  href="/hyderabad-to-araku-cab"
                  className="font-semibold text-orange underline underline-offset-4"
                >
                  Hyderabad to Araku cab service
                </a>{' '}
                page.
              </p>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to enquire about a Vizag and Araku Valley trip from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire About a Vizag and Araku Trip
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Suitable Cab for Your Vizag Trip</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose a vehicle category while sending your enquiry. Our team confirms the options
              available for your travel date.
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Visakhapatnam trip.`,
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
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Why Choose SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">
              Why Enquire with SM Cabs &amp; Tours for Your Vizag Journey?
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
      <section id="how-to-book" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">
              Book Your Hyderabad to Visakhapatnam Taxi in Four Simple Steps
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is enough to discuss your outstation journey.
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
      <section id="visakhapatnam-enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Cab Enquiry</p>
            <h2 className="mt-3 display-title">Get a Quote for Hyderabad to Vizag Cab Booking</h2>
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
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                List the beach, museum or meeting stops in your note.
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
              <VisakhapatnamEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Visakhapatnam Cab Service – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about the Vizag journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about a Hyderabad to Visakhapatnam cab booking.',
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
                    <h3 className="font-display text-[14.5px] font-bold leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate">{item.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition group-hover:gap-2.5 group-hover:text-navy">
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
          alt="Beach and coastline of the Bay of Bengal at Visakhapatnam"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Vizag Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Hyderabad to Vizag Journey?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Make your outstation travel planning easier with SM Cabs &amp; Tours. Share your travel
              details and enquire about suitable cab options for your Visakhapatnam holiday or business
              trip.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#visakhapatnam-enquiry" className="btn-primary">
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
