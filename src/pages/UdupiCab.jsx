import { useState } from 'react'
import {
  ArrowRight,
  Camera,
  Car,
  Check,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'

const heroImage = '/images/udupi-cab-hero-krishna-matha.webp'
const aboutImage = '/images/udupi-krishna-matha-destination.webp'
const ctaImage = '/images/udupi-cab-hero-krishna-matha.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Udupi cab trip.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Hyderabad Pickup Requests',
  'Family and Devotee Group Travel',
  'WhatsApp Booking Support',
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

const sightseeingOptions = [
  'Udupi Sri Krishna Matha',
  'Sri Anantheswara Temple',
  'Kadiyali Shri Mahishamardini Temple',
  'Shri Indrani Panchadurga Temple',
]

const travelOptions = [
  {
    title: 'One-Way Cab',
    text: 'For travellers who need a single journey from Hyderabad to Udupi.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad to Udupi.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers who need onward and return travel for the same temple visit.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Udupi.',
  },
  {
    title: 'Udupi Temple Pilgrimage',
    text: 'For families and devotees whose main plan is a visit to the Udupi Sri Krishna Matha.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Family in traditional clothes walking towards a temple entrance',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Udupi temple pilgrimage trip from Hyderabad.',
  },
  {
    title: 'Customised Udupi Sightseeing Trip',
    text: 'For travellers who want to add the other temples of the town to the same journey.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road through green countryside on a multi-stop journey',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a customised Udupi sightseeing trip from Hyderabad.',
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

const travelInfo = [
  {
    label: 'Private Cab from Hyderabad',
    text: 'One private vehicle for the whole journey.',
  },
  {
    label: 'Pickup at Your Preferred Location',
    text: 'Your Hyderabad area, address or landmark, subject to confirmation.',
  },
  {
    label: 'One-Way and Round-Trip Options',
    text: 'Ask for a single journey or a return trip on your own dates.',
  },
  {
    label: 'Family, Devotee and Small Group Planning',
    text: 'Share the passenger count, the luggage and your temple plan.',
  },
  {
    label: 'Temple Visits in the Plan',
    text: 'Ask about the four temples listed on this page.',
  },
  {
    label: 'Direct Team Communication',
    text: 'Discuss the timing and the fare on WhatsApp or by phone.',
  },
]

const attractions = [
  {
    name: 'Udupi Sri Krishna Matha',
    location: 'Udupi town centre, Udupi district',
    text: 'The Sri Krishna Matha is the main pilgrimage attraction in Udupi and the reason most devotees make the journey. The matha was founded by Madhvacharya, the philosopher of the Dvaita tradition, and it holds the town at the centre of that tradition. The deity is Lord Krishna, worshipped here as a child, and the shrine is set in a courtyard that opens on the temple street. The small window known as the Kanakana Kindi, the story of the devotee Kanakadasa, and the eight mathas that take turns to manage the shrine are all part of the identity of the place.',
    image: '/images/udupi-sri-krishna-matha-temple.webp',
    alt: 'White temple building with a tiled roof, carved wooden pillars and a gold flagstaff at the Udupi Sri Krishna Matha',
    note: 'Darshan timings, queue arrangements, sevas, offerings and festival schedules are managed by the matha and the Ashta Mathas. Our team arranges the cab travel only and cannot confirm a darshan slot.',
    cta: 'Enquire About a Matha Visit',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a visit to the Udupi Sri Krishna Matha.',
  },
  {
    name: 'Sri Anantheswara Temple',
    location: 'Temple street, Udupi town, beside the Krishna Matha',
    text: 'The Sri Anantheswara Temple is a Shiva temple on the same temple street in Udupi town, and it is counted among the oldest shrines here. It stands beside the Krishna Matha, but it is a separate temple with its own sanctum and its own traditions. Devotees usually visit the two shrines in the same walk, and the old stone work of the temple shows the age of the town around it.',
    image: '/images/udupi-anantheswara-temple.webp',
    alt: 'Old stone Shiva temple with carved wall figures, a low Nandi bull and burning oil lamps in Udupi',
    note: 'This is an active place of worship. Please follow the temple customs and ask the temple staff before you take photographs inside.',
    cta: 'Ask About the Shiva Temple',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about the Sri Anantheswara Temple in Udupi.',
  },
  {
    name: 'Kadiyali Shri Mahishamardini Temple',
    location: 'Kadiyali, Udupi town',
    text: 'The Kadiyali Shri Mahishamardini Temple is a Shakti shrine in the Kadiyali area of Udupi town, and it is one of the older temples of the town. The goddess is worshipped as Mahishamardini, the form of Durga who is honoured as the slayer of the demon Mahishasura. The temple sits in the middle of a busy locality, so it is a short stop that fits easily with a visit to the Krishna Matha.',
    image: '/images/kadiyali-mahishamardini-temple-udupi.webp',
    alt: 'Temple gateway with a carved tower, garlands and a brass lamp tower at Kadiyali in Udupi',
    note: 'The temple is in Udupi town and is not part of the Krishna Matha complex. Please check the current temple timings locally on your travel date.',
    cta: 'Ask About the Kadiyali Temple',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about the Kadiyali Shri Mahishamardini Temple in Udupi.',
  },
  {
    name: 'Shri Indrani Panchadurga Temple',
    location: 'Indrali, on the Udupi to Manipal road',
    text: 'The Shri Indrani Panchadurga Parameshwari Temple stands on a small hill near Indrali, on the Udupi to Manipal road. The shrine is dedicated to Goddess Durga in five forms, which gives the temple its name, and it is a quiet place with a hilltop view of the town. It is outside the town centre, so treat it as a separate stop that needs its own travel time and a short climb.',
    image: '/images/indrani-panchadurga-parameshwari-temple-udupi.webp',
    alt: 'Small white hilltop temple with a tiled roof and stone steps above a temple pond near Udupi',
    note: 'The temple is on a hill outside the town centre, and the access road and the steps must be checked on the day. It is not part of the Krishna Matha complex.',
    cta: 'Add the Panchadurga Temple',
    message:
      'Hello SM Cabs & Tours, I would like to add the Shri Indrani Panchadurga Temple to a Udupi trip.',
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
    text: 'A comfortable category for a couple, a small family or a short pilgrimage.',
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
    title: 'Direct WhatsApp Enquiry',
    text: 'Send your journey details in one message and keep the conversation in one place.',
  },
  {
    icon: MapPin,
    title: 'Pickup Location Selection',
    text: 'Give your preferred Hyderabad area or landmark and confirm it with our team.',
  },
  {
    icon: RouteIcon,
    title: 'One-Way and Round-Trip Enquiry Options',
    text: 'Ask about a single journey or a return trip with your own travel dates.',
  },
  {
    icon: Car,
    title: 'Vehicle Category Selection',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for your group.',
  },
  {
    icon: Users,
    title: 'Travel Planning for Temple Visits and Family Journeys',
    text: 'Share the passenger count, the luggage and the temple plan before you decide.',
  },
  {
    icon: Phone,
    title: 'Direct Communication with the Team',
    text: 'Talk to our team on WhatsApp or by phone for the details of your journey.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Enter Your Pickup Location and Travel Date',
    text: 'Add your Hyderabad pickup area and the date you want to travel.',
  },
  {
    number: '02',
    title: 'Select Your Journey Type and Vehicle Category',
    text: 'Choose one way or round trip, then select the vehicle category you prefer.',
  },
  {
    number: '03',
    title: 'Send Your Enquiry Through WhatsApp',
    text: 'Submit the form to open WhatsApp with your details filled in.',
  },
  {
    number: '04',
    title: 'Confirm the Final Booking Details',
    text: 'Discuss the fare, the pickup time and the trip details with our team. An enquiry is not a confirmed booking.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Udupi?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way cab to Udupi?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Can I enquire about a round-trip taxi?',
    a: 'You can enquire about a round trip between Hyderabad and Udupi. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
  },
  {
    q: 'What is Udupi famous for?',
    a: 'Udupi is a coastal temple town in Karnataka. It is known for the Sri Krishna Matha, the Dvaita tradition of Madhvacharya, the temples around the town and the vegetarian food of the region.',
  },
  {
    q: 'What are the main temples to visit in Udupi?',
    a: 'The Udupi Sri Krishna Matha is the main shrine. The Sri Anantheswara Temple stands on the same temple street, the Kadiyali Shri Mahishamardini Temple is in the Kadiyali area of the town, and the Shri Indrani Panchadurga Temple is on a hill near Indrali on the Udupi to Manipal road.',
  },
  {
    q: 'Can I include multiple temples in my Udupi trip?',
    a: 'Yes. Select the temples you want in the Preferred Attractions part of the form. Our team will discuss the plan and the travel time with you. Temple timings and access are set by the temple authorities.',
  },
  {
    q: 'Can I select my pickup location in Hyderabad?',
    a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
  },
  {
    q: 'How do I confirm my cab booking?',
    a: `Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call ${company.phoneDisplay}.`,
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Goa Cab Service',
    text: 'Coastal travel enquiries to Goa with one-way and round-trip options.',
    image: '/images/goa-cab-hero-beach-sunset.webp',
    alt: 'Palm-lined beach with calm water on the Goa coast',
    href: '/hyderabad-to-goa-cab',
  },
  {
    name: 'Hyderabad to Coorg Cab Service',
    text: 'Hill and plantation travel enquiries to Coorg in Karnataka.',
    image: '/images/coorg-cab-hero-coffee-hills.webp',
    alt: 'Green plantation hills with mist in Coorg, Karnataka',
    href: '/hyderabad-to-coorg-cab',
  },
  {
    name: 'Hyderabad to Mantralayam Cab Service',
    text: 'Pilgrimage travel enquiries to the Sri Raghavendra Swamy Mutt.',
    image: '/images/raghavendra-swamy-mutt-mantralayam.webp',
    alt: 'White mutt and temple complex at Mantralayam',
    href: '/hyderabad-to-mantralayam-cab',
  },
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Temple travel enquiries to Tirumala and the Tirupati temples.',
    image: '/images/tirumala-venkateswara-temple.webp',
    alt: 'South Indian hill temple with a tall golden gopuram at Tirumala',
    href: '/hyderabad-to-tirupati-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Udupi cab.'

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
    destination: 'Udupi',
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
      document.getElementById(`hyd-udp-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Udupi'}`,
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
        <label className="label" htmlFor="hyd-udp-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-udp-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-udp-hero-pickup-error' : undefined}
        />
        {errorText('hyd-udp-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-hero-destination">
          Destination
        </label>
        <input
          id="hyd-udp-hero-destination"
          type="text"
          value="Udupi"
          readOnly
          className="field bg-mist text-slate"
        />
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-udp-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-udp-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-udp-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-udp-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-udp-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-udp-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-udp-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-udp-hero-passengers"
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

function UdupiEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Udupi, Karnataka',
    tripType: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    vehicle: '',
    sightseeing: [],
    requirements: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setStatus('')
  }

  const toggleSightseeing = (place) => {
    setForm((prev) => ({
      ...prev,
      sightseeing: prev.sightseeing.includes(place)
        ? prev.sightseeing.filter((item) => item !== place)
        : [...prev.sightseeing, place],
    }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[6-9][0-9]{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.drop.trim()) next.drop = 'Please keep Udupi as the destination.'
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
      document.getElementById(`hyd-udp-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Udupi, Karnataka'}`,
      `Journey Type: ${form.tripType}`,
      `Travel Date: ${form.travelDate}`,
      form.tripType === 'Round Trip' && form.returnDate && `Return Date: ${form.returnDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      form.vehicle && `Vehicle Category: ${form.vehicle}`,
      form.sightseeing.length > 0 && `Preferred Attractions: ${form.sightseeing.join(', ')}`,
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
        <label className="label" htmlFor="hyd-udp-name">
          Full Name
        </label>
        <input
          id="hyd-udp-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-udp-name-error' : undefined}
        />
        {errorText('hyd-udp-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-udp-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-udp-mobile-error' : undefined}
        />
        {errorText('hyd-udp-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-udp-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-udp-pickup-error' : undefined}
        />
        {errorText('hyd-udp-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-drop">
          Destination
        </label>
        <input
          id="hyd-udp-drop"
          type="text"
          value="Udupi, Karnataka"
          readOnly
          className="field bg-mist text-slate"
          aria-describedby="hyd-udp-drop-hint"
        />
        <p id="hyd-udp-drop-hint" className="mt-1.5 text-[12px] text-slate">
          Destination is fixed for this route.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-tripType">
          Journey Type
        </label>
        <select
          id="hyd-udp-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-udp-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-udp-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-udp-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-udp-travelDate-error' : undefined}
        />
        {errorText('hyd-udp-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-udp-returnDate">
            Return Date
          </label>
          <input
            id="hyd-udp-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-udp-returnDate-error' : undefined}
          />
          {errorText('hyd-udp-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-udp-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-udp-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className={inputClass('passengers')}
          aria-invalid={errors.passengers ? 'true' : undefined}
          aria-describedby={errors.passengers ? 'hyd-udp-passengers-error' : undefined}
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('hyd-udp-passengers-error', errors, 'passengers')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-udp-vehicle">
          Vehicle Category
        </label>
        <select
          id="hyd-udp-vehicle"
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
          <legend className="label">Preferred Attractions</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {sightseeingOptions.map((place, index) => (
              <label
                key={place}
                htmlFor={`hyd-udp-sightseeing-${index}`}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-navy/15 bg-white px-3.5 py-3 text-[12.5px] leading-snug text-navy transition hover:border-blue/40"
              >
                <input
                  id={`hyd-udp-sightseeing-${index}`}
                  type="checkbox"
                  checked={form.sightseeing.includes(place)}
                  onChange={() => toggleSightseeing(place)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy/30 text-blue focus:ring-blue/30"
                />
                {place}
              </label>
            ))}
          </div>
          <p className="mt-2 text-[12px] text-slate">
            Select the temples you want to include. The final route and the time needed are confirmed
            by our team.
          </p>
        </fieldset>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-udp-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-udp-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, an early pickup, a temple stop, extra luggage or a return plan."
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

export default function UdupiCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Coastal temple with a tiled roof, gold flagstaff and brass lamps in Udupi, Karnataka"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/78 to-navy/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-navy/15 to-navy/40" />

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
              <li className="text-white/85">Hyderabad to Udupi</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Udupi Temple Town, Karnataka
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Udupi Cab Service – Explore the Sacred Temple Town
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Plan your journey from Hyderabad to Udupi with SM Cabs &amp; Tours. Discover the
                spiritual heritage of this coastal temple town and enquire about a private cab for
                your trip.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad to Udupi cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Udupi Trip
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
                  Hyderabad to Udupi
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
            'Hyderabad to Udupi Route',
            'One-Way and Round Trip',
            'Udupi Temple Trips',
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
            <p className="section-label">Udupi, Karnataka</p>
            <h2 className="mt-3 display-title">About Udupi, the Coastal Temple Town</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Udupi is a temple town on the coast of Karnataka, in Udupi district. The town sits
                between the sea and the green hills of the interior, and its streets are built around
                a group of old shrines. For devotees, the town means one place above all: the Sri
                Krishna Matha.
              </p>
              <p>
                The matha was founded by Madhvacharya, the philosopher of the Dvaita tradition, and
                Udupi has been a centre of that tradition for centuries. The deity is Lord Krishna,
                worshipped here as a child, and the shrine draws pilgrims from across South India and
                beyond. Eight maths, the Ashta Mathas, take turns to manage the matha, and the change
                of turn is a major event in the town.
              </p>
              <p>
                Udupi is more than a single shrine. The Sri Anantheswara Temple stands on the same
                temple street, and the Kadiyali Shri Mahishamardini Temple and the Shri Indrani
                Panchadurga Temple are other stops in and near the town. A visit here is usually a
                walk between shrines, with the temple street, the old stone work and the coastal
                setting as much a part of the trip as the darshan.
              </p>
              <p>
                The town is also known for its vegetarian food and its calm, lived-in character. The
                temple area stays busy in the morning and evening, and the lanes around it hold small
                shops, lamp towers and old houses. Our team arranges the cab travel only. Darshan
                timings, rituals, offerings, festival schedules and temple facilities are managed by
                the temple authorities, so please confirm those details with them.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Udupi cab enquiries',
                  'One-way and round-trip options',
                  'Family and devotee group travel',
                  'Temple to temple travel in the town',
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
                  href="/pilgrimage-tour-packages-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  pilgrimage tour packages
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
                Udupi is a long-distance destination from Hyderabad. Journey time, route and fare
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
              Enquire About a Udupi Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="White temple courtyard with a pillared hall, a temple tank and coconut palms in Udupi"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Udupi</p>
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

      {/* Sightseeing */}
      <section id="sightseeing" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Temples and Attractions</p>
            <h2 className="mt-3 display-title">Temples to Visit on Your Udupi Trip</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              The Sri Krishna Matha and the Sri Anantheswara Temple stand on the same temple street.
              The Kadiyali temple is in the town, and the Shri Indrani Panchadurga Temple is on a hill
              near Indrali. Each shrine is a separate place with its own authorities. Tell our team
              which ones you want to visit, and the plan can be discussed.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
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
              These four places are separate shrines, and each one is managed by its own temple
              authorities. Darshan timings, queue arrangements, sevas, offerings and festival dates
              are not part of a cab enquiry, and our team cannot guarantee entry or a time slot.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Udupi temple trip with the four temples listed on your page.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Udupi Temple Trip
            </a>
          </div>
        </div>
      </section>

      {/* Cab travel */}
      <section id="cab-travel" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-label">Private Cab Travel</p>
            <h2 className="mt-3 display-title">Hyderabad to Udupi Cab Travel</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Udupi is a long-distance destination from Hyderabad, and the journey crosses a large
                part of the Deccan and the Western Ghats before it reaches the coast. A private cab
                keeps your family together and lets you set the pace of the trip.
              </p>
              <p>
                Share your pickup area, your travel dates and the number of passengers, and our team
                will discuss the plan with you. Pickup from your preferred Hyderabad location is
                arranged subject to confirmation. Tell us your street, colony or a nearby landmark so
                the pickup point can be agreed.
              </p>
              <p>
                You can also ask about one-way and round-trip options, choose a vehicle category that
                fits your group and include the temples you want to visit in the plan. If you plan a
                night halt on the way, discuss the stop with our team before you decide.
              </p>
              <p>
                Route, travel time and fare depend on your pickup point, the traffic, the stops you
                plan and the vehicle. Please discuss your preferred travel dates and itinerary with
                our team, and confirm the details before you travel.
              </p>
            </div>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to discuss a Hyderabad to Udupi cab travel plan.',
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
            <h2 className="mt-3 display-title">Udupi Trip Options</h2>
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
            <h2 className="mt-3 display-title">Hyderabad Pickup Locations</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are common areas that travellers ask about. Tell us your street, your colony or a
              nearby landmark so the pickup point can be discussed.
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
            The exact pickup point and the pickup arrangements must be confirmed during the enquiry.
            This list is not a list of confirmed pickup points.
          </p>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Udupi trip.`,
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

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Why Choose SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Why Choose SM Cabs &amp; Tours?</h2>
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
              Sending this enquiry does not confirm a booking. A booking is confirmed only after SM
              Cabs &amp; Tours verifies and accepts the enquiry.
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
            <h2 className="mt-3 display-title">Hyderabad to Udupi Enquiry Form</h2>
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
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Select the temples you want, from the Sri Krishna Matha to the Panchadurga temple.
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
              <UdupiEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Udupi Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Udupi cab booking.',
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
          alt="Temple courtyard and flagstaff at Udupi in Karnataka"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Udupi Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Udupi Temple Visit?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Enquire about your Hyderabad to Udupi cab journey with SM Cabs &amp; Tours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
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
