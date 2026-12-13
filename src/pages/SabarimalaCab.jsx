import { useState } from 'react'
import {
  ArrowRight,
  Camera,
  Car,
  Check,
  ChevronRight,
  Clock,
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

const heroImage = '/images/sabarimala-cab-hero-temple-forest.webp'
const aboutImage = '/images/sabarimala-pilgrims-forest-path.webp'
const ctaImage = '/images/sabarimala-temple-lamps-evening.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Sabarimala cab trip.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Hyderabad Pickup Requests',
  'Pilgrimage Travel Planning',
  'WhatsApp Booking Support',
]

const journeyTypes = ['One Way', 'Round Trip', 'Multi-Day']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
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
    text: 'For customers travelling from Hyderabad towards the Sabarimala region on one journey.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad towards Sabarimala.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers planning a return journey on their own dates.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and the Sabarimala region.',
  },
  {
    title: 'Multi-Day Travel',
    text: 'For customers planning an extended pilgrimage journey with time for rest and stops.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Family in traditional clothes walking towards a temple entrance',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a multi-day Hyderabad to Sabarimala travel plan.',
  },
  {
    title: 'Group Travel Enquiry',
    text: 'For families and groups who want to ask about a suitable vehicle arrangement.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road through green countryside on a multi-stop journey',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a vehicle for a group pilgrimage to Sabarimala.',
  },
]

const pickupAreas = [
  'Gachibowli',
  'Hitech City',
  'Madhapur',
  'Kukatpally',
  'Miyapur',
  'Secunderabad',
  'LB Nagar',
  'Uppal',
  'Shamshabad',
]

const travelInfo = [
  {
    label: 'Pickup at Your Preferred Location',
    text: 'Your Hyderabad area, address or landmark, subject to confirmation.',
  },
  {
    label: 'Journey Towards the Pilgrimage Region',
    text: 'Share your dates and the time you want to reach the base area.',
  },
  {
    label: 'Drop-off as per Current Rules',
    text: 'The drop-off point depends on the access rules and the official instructions of the season.',
  },
  {
    label: 'One-Way and Round-Trip Enquiries',
    text: 'Ask for a single journey or a return trip on your own dates.',
  },
  {
    label: 'Breaks and Stopovers',
    text: 'Ask for a meal break or a rest stop, as agreed during booking.',
  },
  {
    label: 'Direct Team Communication',
    text: 'Discuss the timing, the drop-off point and the fare on WhatsApp or by phone.',
  },
]

const attractions = [
  {
    name: 'Sabarimala Shri Ayyappa Swamy Temple',
    location: 'Sabarimala, Pathanamthitta district, Kerala',
    text: 'The Sabarimala Sree Dharma Sastha Temple stands on a hilltop in Pathanamthitta district, in the forested hills of the Periyar Tiger Reserve area, and the deity is Lord Ayyappa. The temple is open to people of all religions, and the Travancore Devaswom Board manages it. Devotees come after a period of vows, carry the irumudi and climb the eighteen steps to the sanctum. The shrine has a gold plated roof, a gold covered flag mast and a raised sanctum platform.',
    image: '/images/sabarimala-ayyappa-temple.webp',
    alt: 'Sabarimala temple in Kerala with a gold plated roof, four gold finials, a tall gold flag mast and pilgrims in the courtyard',
    note: 'Entry follows the rules of the temple, the pilgrimage season and the official instructions of the district. Please check the Travancore Devaswom Board and the district administration for the current arrangements before you travel.',
    cta: 'Plan a Temple Visit',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about travel for a Sabarimala Ayyappa pilgrimage.',
  },
  {
    name: 'Mallikapuram Temple',
    location: 'Sannidhanam, near the main shrine',
    text: 'Mallikapuram Temple stands close to the Sannidhanam, beside the main Ayyappa shrine. The deity is Malikappurathamma, worshipped as Adiparasakthi, and tradition links the goddess to the story of Ayyappa. Pilgrims visit the temple after the darshan at the main shrine, and the usual offerings include turmeric powder, kumkum, honey, plantain and red silk. The temple has its own customs and its own timings.',
    image: '/images/sabarimala-mallikapuram-temple.webp',
    alt: 'Small Kerala temple with a copper tiled roof, carved wooden pillars and a stone lamp near the Sabarimala shrine',
    note: 'This is an active temple inside the pilgrimage area. The timings, the offerings and the entry rules are set by the temple authorities, so please confirm them during your visit.',
    cta: 'Ask About Mallikapuram',
    message:
      'Hello SM Cabs & Tours, I would like to discuss a Sabarimala pilgrimage that includes Mallikapuram Temple.',
  },
  {
    name: 'Pamba River',
    location: 'Pamba, at the base of the pilgrimage route',
    text: 'The Pamba river runs below the Sabarimala hills, and the road journey ends at Pamba. Pilgrims take a dip in the river before the climb, and they visit the Pampa Ganapathy temple on the bank. Tradition says the king of Pandalam found the infant Ayyappa on the banks of the Pamba. The bathing ghats are busy in the pilgrimage season, and the path to the Sannidhanam starts from here.',
    image: '/images/sabarimala-pamba-river.webp',
    alt: 'The Pamba river in Kerala with clear water over stones, a stone bathing ghat and green forest on both banks',
    note: 'Bathing, crowd control and the facilities at Pamba are managed by the authorities in the season. Please follow the official instructions at the site, and ask our team about the current drop-off point.',
    cta: 'Plan a Pamba Stop',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about travel to Pamba for the Sabarimala pilgrimage.',
  },
  {
    name: 'Pathinettam Padi',
    location: 'Foot of the Sannidhanam shrine',
    text: 'Pathinettam Padi is the flight of eighteen steps that leads to the sanctum at Sabarimala. The steps are covered in gold, and pilgrims climb them with the irumudi on the head. Temple tradition says that those who carry the irumudi and have kept the vows use these steps, and other pilgrims use a separate path. The number eighteen is read in different ways in the temple tradition, such as the eighteen worlds or the eighteen puranas.',
    image: '/images/sabarimala-pathinettam-padi.webp',
    alt: 'Eighteen gold covered stone steps leading up to the Sabarimala temple entrance with brass lamps and pilgrims below',
    note: 'The steps are part of the temple ritual, and the rules for the climb are set by the temple authorities. Please follow the instructions of the temple staff and the police at the site.',
    cta: 'Ask About the Climb',
    message:
      'Hello SM Cabs & Tours, I would like to discuss a Sabarimala pilgrimage and the Pathinettam Padi.',
  },
  {
    name: 'Neelimala and Appachimedu',
    location: 'On the Pamba to Sannidhanam path',
    text: 'Neelimala is the steep hill on the traditional path from Pamba to the Sannidhanam. The climb passes through the Poonkavanam, the sacred grove, and the hill is named after Neeli, a servant of the sage Mathanga. Appachimedu is the top of the Neelimala climb, with deep gorges on both sides. Pilgrims throw rice balls into the gorges as an offering, and a heart care centre for pilgrims stands at this point. A longer, less steep road also leads to the Sannidhanam.',
    image: '/images/sabarimala-neelimala-appachimedu.webp',
    alt: 'Steep forested hill path in Kerala with a sheltered walkway and stone steps climbing through dense green trees in the mist',
    note: 'This is a forest route with a steep climb, and the conditions change with the season and the weather. Please check the current route instructions and your own fitness before you start.',
    cta: 'Ask About the Route',
    message:
      'Hello SM Cabs & Tours, I would like to discuss the Pamba to Sabarimala pilgrimage route.',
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
    text: 'A comfortable category for a couple, a small family or a short trip.',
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
    title: 'Convenient Cab Booking Enquiries',
    text: 'Send your journey details in one message and keep the conversation in one place.',
  },
  {
    icon: RouteIcon,
    title: 'One-Way and Round-Trip Travel Planning',
    text: 'Ask about a single journey or a return trip with your own travel dates.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad Pickup Coordination',
    text: 'Give your preferred Hyderabad area or landmark and confirm it with our team.',
  },
  {
    icon: Car,
    title: 'Vehicle Options for Different Requirements',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for your group.',
  },
  {
    icon: Phone,
    title: 'Direct WhatsApp Communication',
    text: 'Talk to our team on WhatsApp or by phone for the details of your journey.',
  },
  {
    icon: Landmark,
    title: 'Assistance with Journey Planning',
    text: 'Share the passenger count, the luggage and the places you want to see.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Travel Dates and Pickup Location',
    text: 'Add your Hyderabad pickup area, your travel dates and the number of pilgrims.',
  },
  {
    number: '02',
    title: 'Discuss the Vehicle and Drop-off Arrangements',
    text: 'Talk with our team about the vehicle category and the permitted drop-off point for your date.',
  },
  {
    number: '03',
    title: 'Confirm Your Booking Directly with Our Team',
    text: 'Confirm the final details with SM Cabs & Tours. An enquiry is not a confirmed booking.',
  },
]

const faqs = [
  {
    q: 'How can I enquire about a cab from Hyderabad to Sabarimala?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel dates, the number of pilgrims and the vehicle category you prefer. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way cab to Sabarimala?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Can I arrange a round-trip cab?',
    a: 'You can enquire about a round trip between Hyderabad and the Sabarimala region. Add your return date, and our team will discuss the arrangement with you.',
  },
  {
    q: 'Can a private cab travel directly to Sabarimala Temple?',
    a: 'No. The road journey ends at the permitted drop-off point, and the last part of the pilgrimage is on foot. Access rules change with the season and the official instructions, so please check them before you travel.',
  },
  {
    q: 'Where can a cab drop passengers for the Sabarimala pilgrimage?',
    a: 'The drop-off point depends on the access rules of the season and the instructions of the authorities. Pamba and the Nilakkal base area are common points. Our team confirms the drop-off point with you during the enquiry.',
  },
  {
    q: 'Can I enquire about a vehicle for group travel?',
    a: 'Yes. Tell our team the number of pilgrims and the luggage, and we can discuss the vehicle categories for a group journey.',
  },
  {
    q: 'How do I contact SM Cabs & Tours?',
    a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
  },
  {
    q: 'Does submitting the enquiry form confirm my booking?',
    a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Kottayam Cab Service',
    text: 'Backwater and heritage travel enquiries to Kumarakom and the Meenachil river town.',
    image: '/images/kottayam-cab-hero-kumarakom-backwaters.webp',
    alt: 'Country boat on the Kumarakom backwaters at sunrise with coconut palms and paddy fields in Kerala',
    href: '/hyderabad-to-kottayam-cab',
  },
  {
    name: 'Hyderabad to Thrissur Cab Service',
    text: 'Temple and culture travel enquiries to Vadakkumnathan Temple and Athirappilly.',
    image: '/images/thrissur-cab-hero-vadakkumnathan-temple.webp',
    alt: 'Ancient Kerala style Shiva temple in Thrissur with copper tiled roofs and a stone lamp tower at golden hour',
    href: '/hyderabad-to-thrissur-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Temple and hill travel enquiries to Mallikarjuna Swamy Temple and the Krishna river.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Srisailam temple beside the Krishna river with forested hills around',
    href: '/hyderabad-to-srisailam-cab',
  },
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Temple travel enquiries to the Tirumala hills in Andhra Pradesh.',
    image: '/images/tirupati-cab-hero-tirumala-hills.webp',
    alt: 'Temple gateway and hills at Tirumala near Tirupati',
    href: '/hyderabad-to-tirupati-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Sabarimala cab.'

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
    destination: 'Sabarimala, Kerala',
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
      document.getElementById(`hyd-sbr-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Sabarimala, Kerala'}`,
      `Journey type: ${form.tripType}`,
      `Travel date: ${form.travelDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      '',
      'Please share the booking details.',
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
        <label className="label" htmlFor="hyd-sbr-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-sbr-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-sbr-hero-pickup-error' : undefined}
        />
        {errorText('hyd-sbr-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-hero-destination">
          Destination
        </label>
        <input
          id="hyd-sbr-hero-destination"
          type="text"
          value="Sabarimala, Kerala"
          readOnly
          className="field bg-mist text-slate"
        />
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-sbr-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-sbr-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-sbr-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-sbr-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-sbr-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-sbr-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-sbr-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-sbr-hero-passengers"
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

function SabarimalaEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Sabarimala, Kerala',
    dropPoint: '',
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
    else if (!/^[6-9][0-9]{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.drop.trim()) next.drop = 'Please keep Sabarimala as the destination.'
    if (!form.tripType) next.tripType = 'Please choose a journey type.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (form.tripType === 'Round Trip' && !form.returnDate)
      next.returnDate = 'Please select your return date.'
    else if (form.returnDate && form.travelDate && form.returnDate < form.travelDate)
      next.returnDate = 'The return date cannot be before the travel date.'
    if (!form.passengers) next.passengers = 'Please select the number of passengers.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`hyd-sbr-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Sabarimala, Kerala'}`,
      form.dropPoint && `Preferred Drop-off Point: ${form.dropPoint}`,
      `Journey Type: ${form.tripType}`,
      `Travel Date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return Date: ${form.returnDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      form.vehicle && `Vehicle Category: ${form.vehicle}`,
      form.requirements && `Additional Requirements: ${form.requirements}`,
      '',
      'Please share the booking details.',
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
        <label className="label" htmlFor="hyd-sbr-name">
          Full Name
        </label>
        <input
          id="hyd-sbr-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-sbr-name-error' : undefined}
        />
        {errorText('hyd-sbr-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-sbr-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-sbr-mobile-error' : undefined}
        />
        {errorText('hyd-sbr-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-sbr-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-sbr-pickup-error' : undefined}
        />
        {errorText('hyd-sbr-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-drop">
          Destination
        </label>
        <input
          id="hyd-sbr-drop"
          type="text"
          value="Sabarimala, Kerala"
          readOnly
          className="field bg-mist text-slate"
          aria-describedby="hyd-sbr-drop-hint"
        />
        <p id="hyd-sbr-drop-hint" className="mt-1.5 text-[12px] text-slate">
          Destination is fixed for this route.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-dropPoint">
          Preferred Drop-off Point / Travel Area
        </label>
        <input
          id="hyd-sbr-dropPoint"
          type="text"
          value={form.dropPoint}
          onChange={update('dropPoint')}
          placeholder="For example, Pamba or the Nilakkal base area"
          className="field"
          aria-describedby="hyd-sbr-dropPoint-hint"
        />
        <p id="hyd-sbr-dropPoint-hint" className="mt-1.5 text-[12px] text-slate">
          The final drop-off point depends on the access rules of the season and is confirmed by
          our team.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-tripType">
          Journey Type
        </label>
        <select
          id="hyd-sbr-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-sbr-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-sbr-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-sbr-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-sbr-travelDate-error' : undefined}
        />
        {errorText('hyd-sbr-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-sbr-returnDate">
            Return Date
          </label>
          <input
            id="hyd-sbr-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-sbr-returnDate-error' : undefined}
          />
          {errorText('hyd-sbr-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-sbr-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-sbr-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className={inputClass('passengers')}
          aria-invalid={errors.passengers ? 'true' : undefined}
          aria-describedby={errors.passengers ? 'hyd-sbr-passengers-error' : undefined}
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('hyd-sbr-passengers-error', errors, 'passengers')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-sbr-vehicle">
          Vehicle Preference
        </label>
        <select
          id="hyd-sbr-vehicle"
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
        <label className="label" htmlFor="hyd-sbr-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-sbr-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, an early pickup, a Pamba drop-off, a rest stop or extra luggage."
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
            'This form opens WhatsApp with your details filled in. No information is stored on this website. Fares, vehicles and the final drop-off point are confirmed by our team.'}
        </p>
      </div>
    </form>
  )
}

export default function SabarimalaCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Ancient Kerala style Shiva temple in Sabarimala with copper tiled roofs and a stone lamp tower at golden hour"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/50 to-navy/5" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/70 via-navy/5 to-navy/25" />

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
              <li className="text-white/85">Hyderabad to Sabarimala</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Sabarimala, Kerala
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Sabarimala Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Plan your pilgrimage journey from Hyderabad to Sabarimala with SM Cabs &amp; Tours.
                Enquire about outstation cab arrangements and travel planning for your Ayyappa
                pilgrimage.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a href="#enquiry" className="btn-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire About Your Journey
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
                  Quick Cab Enquiry
                </p>
                <h2 className="mt-2 font-display text-lg font-extrabold text-navy sm:text-xl">
                  Hyderabad to Sabarimala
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
            'Hyderabad to Sabarimala Route',
            'One-Way and Round Trip',
            'Pilgrimage Travel Planning',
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
            <p className="section-label">Sabarimala, Kerala</p>
            <h2 className="mt-3 display-title">
              Plan Your Sabarimala Pilgrimage from Hyderabad
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Sabarimala is one of the most visited pilgrimage centres in Kerala. The Sree Dharma
                Sastha Temple stands on a hilltop in Pathanamthitta district, in the forested hills
                of the Periyar Tiger Reserve area, and the deity is Lord Ayyappa. Devotees come after
                a period of vows, carry the irumudi and climb the eighteen steps to the sanctum. The
                temple is open to people of all religions, and the Travancore Devaswom Board manages
                it.
              </p>
              <p>
                The pilgrimage has two parts. First comes the road journey to the base area, where
                the vehicles stop. Then comes the climb on foot through the forest, past Neelimala,
                Appachimedu and Sabaripeedam, to the Sannidhanam. Pilgrims bathe in the Pamba river
                and visit the Pampa Ganapathy temple before they start. The temple opens for Mandala
                pooja, Makaravilakku, Vishu and the first day of each Malayalam month, and the hill
                is quiet at other times.
              </p>
              <p>
                Planning matters on this route. The season is busy, the access rules change, and the
                climb takes time and rest. A private cab gives a direct journey from your Hyderabad
                address to the permitted drop-off point, so the group stays together and the luggage
                stays in one place. Ask our team about the current drop-off point for your dates
                before you plan the rest of the trip.
              </p>
              <p>
                Our team arranges the road travel only. A cab cannot drive up to the temple, and the
                drop-off point and the onward route follow the rules of the season. Access,
                pilgrimage dates and route instructions are set by the authorities, so please check
                the official sources before you travel.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Sabarimala cab enquiries',
                  'One-way and round-trip options',
                  'Road travel to the permitted drop-off point',
                  'Pilgrimage travel planning',
                  'Hyderabad pickup requests',
                  'WhatsApp booking support',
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
                  href="/holiday-packages-from-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  holiday packages from Hyderabad
                </a>
                , the{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation cab services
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
                Sabarimala is a long-distance destination from Hyderabad. Route, travel time and fare
                depend on your pickup point, the stops you plan and the vehicle, so no distance,
                timing or price is fixed on this page.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About a Sabarimala Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Pilgrims walking uphill on a forest path with cloth bundles on their heads in the hills near Sabarimala"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Sabarimala</p>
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

      {/* Attractions */}
      <section id="sightseeing" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Temple, River and Forest Landmarks</p>
            <h2 className="mt-3 display-title">Important Places Around Sabarimala</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These places are on the pilgrimage route, at the Sannidhanam and in the surrounding forest. Tell
              our team which ones you want, and the order and the time needed can be discussed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((place, index) => (
              <Reveal key={place.name} delay={index * 30}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-48 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-blue">
                      {place.location}
                    </p>
                    <h3 className="mt-1.5 font-display text-[16.5px] font-bold leading-snug text-navy">
                      {place.name}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate">{place.text}</p>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate">
                      {place.note}
                    </p>
                    <a
                      href={waLink(place.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 self-start text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {place.cta}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate">
              These are separate places in the district. Temple timings, forest entry and route
              instructions are managed by the temple authorities and the departments, and our team
              cannot guarantee entry or a time slot.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Sabarimala sightseeing trip.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Pilgrimage Journey
            </a>
          </div>
        </div>
      </section>

      {/* Cab travel */}
      <section id="cab-travel" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-label">Private Cab Travel</p>
            <h2 className="mt-3 display-title">Hyderabad to Sabarimala – Plan Your Journey</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Sabarimala is a long-distance destination from Hyderabad. The road journey crosses the
                Deccan plateau, the Western Ghats and the Kerala plains, and it ends at the permitted
                drop-off point for the pilgrimage.
              </p>
              <p>
                Pickup from your preferred Hyderabad location can be arranged, subject to
                confirmation. Tell us your street, colony or a nearby landmark so the pickup point
                can be agreed. The team plans the journey towards the Sabarimala pilgrimage region
                and agrees the drop-off point with you for your travel dates.
              </p>
              <p>
                The road travel and the pilgrimage route are separate parts of the trip. A private
                cab can take you to the permitted drop-off point, but it cannot go up to the temple.
                The last part is on foot. The drop-off point follows the access rules of the season
                and the instructions of the authorities, and it is confirmed during the enquiry.
              </p>
              <p>
                You can ask about a one-way journey or a round trip, and the plan is based on your
                schedule. Share your dates, the time you want to reach the base area and the number
                of pilgrims. Meal breaks and stopovers can be agreed during booking.
              </p>
              <p>
                Please check the current pilgrimage season, the access rules and the official
                instructions before you travel.
              </p>
              <p>
                Route, travel time and fare depend on your pickup point, the traffic, the stops you
                plan and the vehicle. Please discuss your travel dates and the itinerary with our
                team, and confirm the details before you travel.
              </p>
            </div>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to discuss a Hyderabad to Sabarimala cab travel plan.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <RouteIcon className="h-4 w-4" aria-hidden="true" />
              Discuss Your Travel Plan
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {travelInfo.map((item) => (
                <li key={item.label} className="rounded-xl border border-navy/10 bg-mist p-4">
                  <p className="text-sm font-semibold text-navy">{item.label}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-slate">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate">
              Pickup arrangements, vehicle options and fares are subject to confirmation by our team.
              This section explains the enquiry process and does not promise availability for a
              travel date.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Trip options */}
      <section id="travel-options" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Trip Options</p>
            <h2 className="mt-3 display-title">Choose Your Sabarimala Travel Plan</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts a WhatsApp enquiry, and our
              team replies with the travel options. No price or package inclusion is fixed on this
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

      {/* Hyderabad pickup */}
      <section id="pickup-locations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Pickup in Hyderabad</p>
            <h2 className="mt-3 display-title">Cab Pickup Across Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              You can enquire about pickup from your preferred Hyderabad location. These are common
              areas that travellers ask about. Tell us your street, your colony or a nearby landmark
              so the pickup point can be discussed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pickupAreas.map((area, index) => (
              <Reveal key={area} delay={index * 25}>
                <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-mist px-4 py-3.5 transition hover:border-blue/40 hover:shadow-[0_16px_30px_-24px_rgba(2,34,90,0.5)]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-orange">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-navy">{area}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-5 rounded-xl border border-orange/30 bg-orange/5 p-4 text-[12.5px] leading-relaxed text-navy">
            These areas are examples only. The exact pickup point and the pickup arrangements must be
            confirmed during the enquiry.
          </p>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Vehicle for Your Pilgrimage Journey</h2>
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Sabarimala trip.`,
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
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to enquire about vehicles for a Hyderabad to Sabarimala trip.',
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

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Why Choose SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Why Travel with SM Cabs &amp; Tours?</h2>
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
            <h2 className="mt-3 display-title">How to Book Your Hyderabad to Sabarimala Cab</h2>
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

            <ol className="grid gap-0 md:grid-cols-3 md:gap-8">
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
            <h2 className="mt-3 display-title">Enquire About Your Sabarimala Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your journey details and send the enquiry on WhatsApp. Our team replies with
              the available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Hyderabad for your journey.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose your travel date and the return date for a round trip.
              </li>
              <li className="flex items-start gap-2.5">
                <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell our team the drop-off point you want to ask about.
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
              <SabarimalaEnquiryForm />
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
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Sabarimala cab booking.',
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
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-mist transition duration-300 hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]"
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
          alt="Kerala hilltop temple at dusk with warm lamps along the courtyard and forested hills in blue mist behind"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Pilgrimage Travel Enquiry</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Plan Your Sabarimala Pilgrimage Journey
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Contact SM Cabs &amp; Tours to discuss your Hyderabad pickup and Sabarimala travel requirements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={company.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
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
