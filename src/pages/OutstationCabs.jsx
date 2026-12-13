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
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const heroImage = '/images/outstation-hero-indian-highway.webp'
const ctaImage = '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp'

const heroHighlights = [
  'One-Way Travel Enquiries',
  'Round-Trip Cab Bookings',
  'Family Travel',
  'Long-Distance Journeys',
]

const outstationServices = [
  {
    id: 'one-way',
    tag: 'Service A',
    title: 'One-Way Cab Services from Hyderabad',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White sedan cab on a long intercity highway with fields on both sides',
    paragraphs: [
      'Need a cab to travel from Hyderabad to another city without planning a return journey? Enquire about one-way outstation cab options.',
      'Share your pickup point, destination, travel date and preferred vehicle to discuss your requirements.',
    ],
    highlights: [
      'One-way travel enquiries.',
      'Intercity transportation.',
      'Destination-based booking enquiries.',
      'Multiple vehicle categories.',
    ],
    cta: 'Enquire About One-Way Cabs',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a one-way outstation cab from Hyderabad.',
  },
  {
    id: 'round-trip',
    tag: 'Service B',
    title: 'Round-Trip Cab Bookings from Hyderabad',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'White SUV cab at a hill viewpoint with a green valley behind it',
    paragraphs: [
      'Planning to visit another city and return to Hyderabad? Enquire about round-trip cab services for family visits, temple journeys, holidays and personal travel.',
      'Share your onward and return dates, destinations and travel requirements.',
    ],
    highlights: [
      'Return journey planning.',
      'Family and personal travel.',
      'Multi-day travel enquiries.',
      'Vehicle selection.',
    ],
    cta: 'Enquire About Round-Trip Cabs',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a round-trip outstation cab from Hyderabad.',
  },
  {
    id: 'multi-city',
    tag: 'Service C',
    title: 'Explore Multiple Destinations in One Journey',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'White MPV car on a winding road through green hills near a small town',
    paragraphs: [
      'Planning to visit multiple cities or attractions during one trip? Share your travel route and preferred stops with our team.',
      'Our team can discuss your multi-city cab requirements and suitable booking options.',
    ],
    highlights: [
      'Multiple destination enquiries.',
      'Custom travel routes.',
      'Family and group travel requirements.',
      'Flexible itinerary discussions.',
    ],
    cta: 'Plan a Multi-City Journey',
    message: 'Hello SM Cabs and Tours, I would like to plan a multi-city outstation journey from Hyderabad.',
  },
  {
    id: 'family-group',
    tag: 'Service D',
    title: 'Outstation Travel for Families and Groups',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with bags standing beside a white SUV cab at a highway stop',
    paragraphs: [
      'Planning a holiday, family visit or group journey? Enquire about suitable vehicle categories for your travel requirements.',
      'Share your passenger count, destinations and travel schedule to discuss available options.',
    ],
    highlights: [
      'Family travel enquiries.',
      'Group transportation.',
      'Multiple vehicle categories.',
      'Custom journey requirements.',
    ],
    cta: 'Enquire About Group Travel',
    message: 'Hello SM Cabs and Tours, I would like to enquire about outstation travel for a family or group.',
  },
]

const routeGroups = [
  {
    id: 'routes-andhra-pradesh',
    region: 'Andhra Pradesh',
    routes: [
      {
        name: 'Hyderabad to Tirupati',
        text: 'Travel for darshan at Tirumala and nearby temple visits.',
        image: '/images/hyderabad-to-tirupati-cab-service.webp',
        alt: 'South Indian temple gopuram against a blue sky',
        href: '/hyderabad-to-tirupati-cab',
        linkLabel: 'Hyderabad to Tirupati cab service',
      },
      {
        name: 'Hyderabad to Srisailam',
        text: 'Visit Mallikarjuna Swamy Temple and the Srisailam Dam.',
        image: '/images/srisailam-pilgrimage-tour.webp',
        alt: 'Temple and river views at Srisailam in Andhra Pradesh',
        href: '/hyderabad-to-srisailam-cab',
        linkLabel: 'Hyderabad to Srisailam cab service',
      },
      {
        name: 'Hyderabad to Vijayawada',
        text: 'Plan a trip to Kanaka Durga Temple and Prakasam Barrage.',
        image: '/images/vijayawada-tour-destination.webp',
        alt: 'City and river views at Vijayawada in Andhra Pradesh',
        href: '/hyderabad-to-vijayawada-cab',
        linkLabel: 'Hyderabad to Vijayawada cab service',
      },
      {
        name: 'Hyderabad to Araku',
        text: 'Explore the valley, coffee plantations and Borra Caves.',
        image: '/images/araku-valley-tour-destination.webp',
        alt: 'Green coffee plantation hills with light mist in the Araku Valley',
        href: '/hyderabad-to-araku-cab',
        linkLabel: 'Hyderabad to Araku Valley cab service',
      },
      {
        name: 'Hyderabad to Srikalahasti',
        text: 'Visit the Srikalahasteeswara Temple and surrounding attractions.',
        image: '/images/srikalahasti-temple-tour.webp',
        alt: 'South Indian temple entrance with a tall white gopuram and lamp pillars',
        href: '/hyderabad-to-srikalahasti-cab',
        linkLabel: 'Hyderabad to Srikalahasti cab service',
      },
      {
        name: 'Hyderabad to Annavaram',
        text: 'Visit Sri Satyanarayana Swamy Temple on the way east.',
        image: '/images/annavaram-temple-destination.webp',
        alt: 'Temple with a tall gopuram on a hill surrounded by palm trees',
        href: '/hyderabad-to-annavaram-cab',
        linkLabel: 'Hyderabad to Annavaram cab service',
      },
      {
        name: 'Hyderabad to Mantralayam',
        text: 'Visit Sri Raghavendra Swamy Mutt beside the Tungabhadra river.',
        image: '/images/raghavendra-swamy-mutt-mantralayam.webp',
        alt: 'White mutt and temple complex with a carved gopuram at Mantralayam',
        href: '/hyderabad-to-mantralayam-cab',
        linkLabel: 'Hyderabad to Mantralayam cab service',
      },
      {
        name: 'Hyderabad to Visakhapatnam',
        text: 'Beaches, hill viewpoints and the naval museums in Vizag.',
        image: '/images/visakhapatnam-cab-hero-rk-beach.webp',
        alt: 'RK Beach and the Bay of Bengal coastline at Visakhapatnam',
        href: '/hyderabad-to-visakhapatnam-cab',
        linkLabel: 'Hyderabad to Visakhapatnam cab service',
      },
    ],
  },
  {
    id: 'routes-telangana',
    region: 'Telangana',
    routes: [
      {
        name: 'Hyderabad to Yadagirigutta',
        text: 'A temple journey to the Lakshmi Narasimha Swamy Temple.',
        image: '/images/yadagirigutta-temple-destination.webp',
        alt: 'Hilltop temple complex with a white gopuram and rock hills around it',
        href: '/hyderabad-to-yadagirigutta-cab',
        linkLabel: 'Hyderabad to Yadagirigutta cab service',
      },
      {
        name: 'Hyderabad to Warangal',
        text: 'Explore Warangal Fort and the Thousand Pillar Temple.',
        image: '/images/warangal-fort-destination.webp',
        alt: 'Ancient stone fort ruins with carved pillars and arches',
        href: '/hyderabad-to-warangal-cab',
        linkLabel: 'Hyderabad to Warangal cab service',
      },
      {
        name: 'Hyderabad to Basara',
        href: '/hyderabad-to-basara-cab',
        linkLabel: 'Hyderabad to Basara cab service',
        text: 'Visit Gnana Saraswati Temple on the banks of the Godavari.',
        image: '/images/basara-temple-godavari-destination.webp',
        alt: 'Temple beside a wide river with stone steps and palm trees',
      },
      {
        name: 'Hyderabad to Bhadrachalam',
        text: 'Visit the Sree Seetharamachandra Swamy Temple.',
        image: '/images/bhadrachalam-temple-destination.webp',
        alt: 'Colourful temple tower beside a river with green trees',
        href: '/hyderabad-to-bhadrachalam-cab',
        linkLabel: 'Hyderabad to Bhadrachalam cab service',
      },
      {
        name: 'Hyderabad to Vemulawada',
        text: 'Visit Sri Raja Rajeshwara Swamy Temple in the temple town.',
        image: '/images/raja-rajeshwara-swamy-temple-vemulawada.webp',
        alt: 'South Indian Shiva temple with a tall ornate gopuram at Vemulawada',
        href: '/hyderabad-to-vemulawada-cab',
        linkLabel: 'Hyderabad to Vemulawada cab service',
      },
      {
        name: 'Hyderabad to Medaram',
        text: 'The Sammakka Saralamma sacred sites in the forest region.',
        image: '/images/sammakka-saralamma-sacred-site-medaram.webp',
        alt: 'Open-air sacred site under forest trees at Medaram',
        href: '/hyderabad-to-medaram-cab',
        linkLabel: 'Hyderabad to Medaram cab service',
      },
      {
        name: 'Hyderabad to Vikarabad',
        text: 'Hill views and peaceful surroundings at Ananthagiri Hills.',
        image: '/images/ananthagiri-hills-destination.webp',
        alt: 'Green hills and trees with light morning mist near Ananthagiri',
        href: '/hyderabad-to-vikarabad-cab',
        linkLabel: 'Hyderabad to Vikarabad cab service',
      },
    ],
  },
  {
    id: 'routes-south-india',
    region: 'Other South Indian Destinations',
    routes: [
      {
        name: 'Hyderabad to Hampi',
        text: 'Discover ancient temples and stone heritage in Karnataka.',
        image: '/images/hampi-karnataka-travel-destination.webp',
        alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
        href: '/hyderabad-to-hampi-cab',
        linkLabel: 'Hyderabad to Hampi cab service',
      },
      {
        name: 'Hyderabad to Gokarna',
        text: 'Beach time and coastal temple visits on the Karnataka coast.',
        image: '/images/gokarna-beach-destination.webp',
        alt: 'Golden sand beach with palm trees and a calm sea at sunset',
        href: '/hyderabad-to-gokarna-cab',
        linkLabel: 'Hyderabad to Gokarna cab service',
      },
      {
        name: 'Hyderabad to Udupi',
        text: 'Visit Sri Krishna Matha and nearby temples.',
        image: '/images/udupi-krishna-matha-destination.webp',
        alt: 'Temple courtyard with a sacred tank and white pillared hall',
        href: '/hyderabad-to-udupi-cab',
        linkLabel: 'Hyderabad to Udupi cab service',
      },
      {
        name: 'Hyderabad to Madurai',
        text: 'Meenakshi Amman Temple and the heritage of the city.',
        image: '/images/madurai-tamil-nadu-temple.webp',
        alt: 'Tall colourful South Indian temple tower with painted sculptures',
        href: '/hyderabad-to-madurai-cab',
        linkLabel: 'Hyderabad to Madurai cab service',
      },
      {
        name: 'Hyderabad to Kanyakumari',
        text: 'Vivekananda Rock Memorial and the southern coastline.',
        image: '/images/kanyakumari-coast-destination.webp',
        alt: 'Rocky southern coastline with a memorial on an island rock at golden hour',
        href: '/hyderabad-to-kanyakumari-cab',
        linkLabel: 'Hyderabad to Kanyakumari cab service',
      },
      {
        name: 'Hyderabad to Goa',
        text: 'Beach holidays, old churches and the coastal sights of Goa.',
        image: '/images/goa-cab-hero-beach-sunset.webp',
        alt: 'Palm-lined beach and the Arabian Sea at sunset in Goa',
        href: '/hyderabad-to-goa-cab',
        linkLabel: 'Hyderabad to Goa cab service',
      },
    ],
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for smaller groups with light luggage.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for city-to-city travel.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for luggage on longer journeys.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family outstation trips.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle for group and multi-day travel.',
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

const benefits = [
  {
    icon: RouteIcon,
    title: 'Multiple Trip Options',
    text: 'Enquire about one-way, round-trip and multi-city travel.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Discuss suitable vehicle options for your journey.',
  },
  {
    icon: Users,
    title: 'Family Travel Enquiries',
    text: 'Share your family or group travel requirements.',
  },
  {
    icon: Building2,
    title: 'South India Destinations',
    text: 'Enquire about journeys to destinations across South India.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    text: 'Discuss your requirements directly with our team.',
  },
  {
    icon: MapPin,
    title: 'Custom Travel Enquiries',
    text: 'Share your itinerary and discuss your transportation needs.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Select Your Destination',
    text: 'Enter your pickup location and destination.',
  },
  {
    number: '02',
    title: 'Choose Your Trip Type',
    text: 'Select one-way, round-trip or multi-city travel.',
  },
  {
    number: '03',
    title: 'Share Your Requirements',
    text: 'Provide your travel dates, passenger count and preferred vehicle.',
  },
  {
    number: '04',
    title: 'Confirm Your Booking',
    text: 'Discuss vehicle availability and applicable fares with the team through WhatsApp.',
  },
]

const coverageStates = [
  {
    name: 'Telangana',
    text: 'Warangal, Yadagirigutta, Basara, Bhadrachalam and the Ananthagiri Hills.',
    href: '/destinations#telangana',
  },
  {
    name: 'Andhra Pradesh',
    text: 'Tirupati, Srisailam, Vijayawada, Araku Valley and Annavaram.',
    href: '/destinations#andhra-pradesh',
  },
  {
    name: 'Karnataka',
    text: 'Hampi, Gokarna, Murudeshwar and Udupi.',
    href: '/destinations#karnataka',
  },
  {
    name: 'Tamil Nadu',
    text: 'Madurai, Kanyakumari, Kanchipuram and Thanjavur.',
    href: '/destinations#tamil-nadu',
  },
  {
    name: 'Kerala',
    text: 'Kottayam, Thrissur and Sabarimala.',
    href: '/destinations#kerala',
  },
]

const faqs = [
  {
    q: 'Do you provide outstation cab services from Hyderabad?',
    a: 'You can enquire about outstation cab journeys from Hyderabad to destinations across South India. Share your destination and travel dates to confirm availability.',
  },
  {
    q: 'Can I book a one-way cab from Hyderabad?',
    a: 'Yes, you can enquire about one-way outstation journeys by providing your pickup and destination details.',
  },
  {
    q: 'Do you provide round-trip cab services?',
    a: 'You can enquire about round-trip bookings by sharing your onward and return travel dates.',
  },
  {
    q: 'Can I book a cab for multiple destinations?',
    a: 'Yes, share your planned destinations and travel itinerary to discuss a multi-city journey.',
  },
  {
    q: 'Which vehicles can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus options, subject to availability.',
  },
  {
    q: 'Can families book outstation cabs?',
    a: 'Yes, families can share their passenger count and travel requirements to enquire about suitable vehicle options.',
  },
  {
    q: 'Can I book a cab for a pilgrimage tour?',
    a: 'You can enquire about cab travel to pilgrimage destinations such as Tirupati, Srisailam and other locations.',
  },
  {
    q: 'How can I check the outstation cab fare?',
    a: 'Share your pickup location, destination, trip type, travel date and vehicle preference through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'Can I enquire about a multi-day journey?',
    a: 'Yes, share your itinerary and expected travel dates with our team to discuss the booking requirements.',
  },
  {
    q: 'How can I confirm my outstation cab booking?',
    a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
  },
]

const tripTypes = ['One-Way Trip', 'Round Trip', 'Multi-City Journey', 'Custom Travel Requirement']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']

function SectionHeading({ label, title, intro }) {
  return (
    <div className="max-w-2xl">
      <p className="section-label">{label}</p>
      <h2 className="mt-3 display-title">{title}</h2>
      {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p>}
    </div>
  )
}

function OutstationForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    destination: '',
    date: '',
    returnDate: '',
    time: '',
    passengers: '',
    tripType: '',
    vehicle: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const needsReturn = form.tripType === 'Round Trip'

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
    if (!form.destination.trim()) next.destination = 'Please enter your destination.'
    if (!form.date) next.date = 'Please select your travel date.'
    if (!form.time) next.time = 'Please select your pickup time.'
    if (!form.tripType) next.tripType = 'Please choose a trip type.'
    if (needsReturn && !form.returnDate) next.returnDate = 'Please select your return date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`outstation-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about an outstation cab from Hyderabad.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Destination: ${form.destination}`,
      `Travel date: ${form.date}`,
      needsReturn && form.returnDate && `Return date: ${form.returnDate}`,
      `Pickup time: ${form.time}`,
      `Trip type: ${form.tripType}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
      form.requirements && `Additional requirements: ${form.requirements}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  const errorText = (field) =>
    errors[field] ? (
      <p id={`outstation-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="outstation-name">
          Full Name
        </label>
        <input
          id="outstation-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'outstation-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-mobile">
          Mobile Number
        </label>
        <input
          id="outstation-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'outstation-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-pickup">
          Pickup Location
        </label>
        <input
          id="outstation-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'outstation-pickup-error' : undefined}
        />
        {errorText('pickup')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-destination">
          Destination
        </label>
        <input
          id="outstation-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Tirupati"
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'outstation-destination-error' : undefined}
        />
        {errorText('destination')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-date">
          Travel Date
        </label>
        <input
          id="outstation-date"
          type="date"
          value={form.date}
          onChange={update('date')}
          className={inputClass('date')}
          aria-invalid={errors.date ? 'true' : undefined}
          aria-describedby={errors.date ? 'outstation-date-error' : undefined}
        />
        {errorText('date')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="outstation-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className={inputClass('returnDate')}
          aria-invalid={errors.returnDate ? 'true' : undefined}
          aria-describedby={errors.returnDate ? 'outstation-returnDate-error' : undefined}
        />
        {errorText('returnDate')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-time">
          Pickup Time
        </label>
        <input
          id="outstation-time"
          type="time"
          value={form.time}
          onChange={update('time')}
          className={inputClass('time')}
          aria-invalid={errors.time ? 'true' : undefined}
          aria-describedby={errors.time ? 'outstation-time-error' : undefined}
        />
        {errorText('time')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-tripType">
          Trip Type
        </label>
        <select
          id="outstation-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'outstation-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('tripType')}
      </div>

      <div>
        <label className="label" htmlFor="outstation-passengers">
          Number of Passengers
        </label>
        <select
          id="outstation-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className="field"
        >
          <option value="">Select passengers</option>
          <option>1 passenger</option>
          <option>2 passengers</option>
          <option>3 to 4 passengers</option>
          <option>5 to 6 passengers</option>
          <option>7 to 12 passengers</option>
          <option>More than 12 passengers</option>
        </select>
      </div>

      <div>
        <label className="label" htmlFor="outstation-vehicle">
          Preferred Vehicle
        </label>
        <select id="outstation-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((vehicle) => (
            <option key={vehicle}>{vehicle}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="outstation-requirements">
          Additional Requirements
        </label>
        <textarea
          id="outstation-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="Tell us about stops, luggage or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Outstation Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. No information is stored on this website.
          Vehicle availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function OutstationCabs() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="White SUV travelling on a scenic Indian highway at sunrise with palm trees and hills"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/45" />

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
              <li className="text-white/85">Outstation Cabs</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Outstation Cab Services from Hyderabad
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
              style={{ animationDelay: '130ms' }}
            >
              Explore More Destinations with Reliable Outstation Cab Services
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Planning a journey outside Hyderabad? SM Cabs &amp; Tours makes it convenient to enquire
              about outstation cab services for one-way trips, round-trip journeys, family travel,
              business visits and holiday journeys.
            </p>

            <p
              className="animate-fade-up mt-3 max-w-xl text-base leading-relaxed text-white/70 sm:text-[17px]"
              style={{ animationDelay: '300ms' }}
            >
              Choose your destination, share your travel requirements and connect with our team to discuss
              your cab booking.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '340ms' }}
            >
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book an outstation cab from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book an Outstation Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about an outstation cab booking.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                WhatsApp Us
              </a>
            </div>

            <p className="animate-fade-up mt-4 text-[13px] text-white/60" style={{ animationDelay: '380ms' }}>
              Prefer to share details in one step?{' '}
              <a href="#outstation-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the booking form
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {heroHighlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry form */}
      <section id="outstation-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Outstation Booking Enquiry</p>
            <h2 className="mt-3 display-title">Plan Your Outstation Journey</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us where you are travelling. Our team will help you discuss suitable cab options.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your pickup location and destination.
              </li>
              <li className="flex items-start gap-2.5">
                <RouteIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose one-way, round trip or multi-city travel.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your travel dates and pickup time.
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
              <OutstationForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about-outstation" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Our Outstation Cabs</p>
            <h2 className="mt-3 display-title">Travel Beyond Hyderabad with SM Cabs &amp; Tours</h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Whether you are planning a pilgrimage, visiting family in another city, travelling for
                business or exploring a new holiday destination, choosing a suitable transportation option
                is an important part of your journey.
              </p>
              <p>
                SM Cabs &amp; Tours accepts enquiries for outstation cab travel from Hyderabad to
                destinations across Andhra Pradesh, Telangana and other parts of South India.
              </p>
              <p>
                From one-way journeys to round-trip and multi-city travel requirements, share your
                preferred destination, travel dates and vehicle choice with our team.
              </p>
              <p>
                Our goal is to make the enquiry and booking process straightforward so you can plan your
                next journey with greater convenience. You can also read about our{' '}
                <a
                  href="/services"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  cab services
                </a>
                , our{' '}
                <a
                  href="/about"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  company
                </a>
                ,{' '}
                <a
                  href="/local-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  local cab services in Hyderabad
                </a>{' '}
                or the{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations you can enquire about
                </a>
                .
              </p>
            </div>

            <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Share Your Journey Details
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/outstation-highway-hills-journey.webp"
                alt="Scenic Indian highway curving through green hills with light morning mist"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Service types */}
      <section id="outstation-services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Types of Outstation Cab Services"
              title="Choose the Outstation Trip That Fits Your Plan"
              intro="One-way, round trip, multi-city or group travel. Tell us which one suits your journey and we will take it from there."
            />
          </Reveal>

          <div className="mt-10 space-y-6 lg:space-y-8">
            {outstationServices.map((service, index) => {
              const reversed = index % 2 === 1
              return (
                <Reveal key={service.id}>
                  <article
                    id={service.id}
                    className="grid scroll-mt-28 gap-6 overflow-hidden rounded-[28px] border border-navy/10 bg-white lg:grid-cols-2 lg:items-center"
                  >
                    <figure className={`zoom-parent group overflow-hidden ${reversed ? 'lg:order-2' : ''}`}>
                      <img
                        src={service.image}
                        alt={service.alt}
                        width="1184"
                        height="880"
                        loading="lazy"
                        className="h-56 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-72 lg:h-[360px]"
                      />
                    </figure>

                    <div className="p-6 sm:p-8 lg:py-10 lg:pr-10">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                        {service.tag}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-navy sm:text-2xl">
                        {service.title}
                      </h3>

                      <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate">
                        {service.paragraphs.map((text) => (
                          <p key={text.slice(0, 24)}>{text}</p>
                        ))}
                      </div>

                      <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[13px] text-slate">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={waLink(service.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-6"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        {service.cta}
                      </a>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Popular Outstation Routes"
              title="Explore Popular Routes from Hyderabad"
              intro="Pick a destination and send your enquiry. We will discuss the travel details with you on WhatsApp."
            />
          </Reveal>

          <div className="mt-10 space-y-12">
            {routeGroups.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-28">
                <Reveal>
                  <h3 className="border-b border-navy/12 pb-3 font-display text-xl font-extrabold text-navy sm:text-2xl">
                    {group.region}
                  </h3>
                </Reveal>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.routes.map((route, index) => (
                    <Reveal key={route.name} delay={index * 40}>
                      <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                        <div className="overflow-hidden">
                          {route.href ? (
                            <a href={route.href} className="block overflow-hidden">
                              <img
                                src={route.image}
                                alt={route.alt}
                                width="1184"
                                height="880"
                                loading="lazy"
                                className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                              />
                            </a>
                          ) : (
                            <img
                              src={route.image}
                              alt={route.alt}
                              width="1184"
                              height="880"
                              loading="lazy"
                              className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="font-display text-base font-bold leading-snug text-navy">
                            {route.href ? (
                              <a href={route.href} className="transition hover:text-blue">
                                {route.name}
                              </a>
                            ) : (
                              route.name
                            )}
                          </h4>
                          <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate">{route.text}</p>
                          {route.href && (
                            <a
                              href={route.href}
                              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                            >
                              {route.linkLabel}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Reveal delay={60}>
            <p className="mt-8 text-[13px] leading-relaxed text-slate">
              Routes are shown as journey enquiries. Availability for your destination and dates is
              confirmed by our team at the time of booking.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Vehicle Options"
              title="Choose a Vehicle for Your Outstation Journey"
              intro="Select your preferred vehicle category when sending your enquiry. Vehicle availability will be confirmed by our team."
            />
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for outstation travel from Hyderabad.`,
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
                  Need help choosing a category?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Share your passenger count, luggage and route. We will help you discuss a suitable
                  vehicle for the journey.
                </p>
                <a
                  href={waLink(defaultEnquiry)}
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
          <Reveal>
            <SectionHeading
              label="Why Choose SM Cabs & Tours"
              title="Make Your Outstation Travel Enquiry Simple"
              intro="A clear plan and one conversation is often all it takes to get a journey moving."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Reveal key={benefit.title} delay={index * 50}>
                  <div className="card card-hover group h-full">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-orange transition group-hover:bg-navy/95">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{benefit.text}</p>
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
          <Reveal>
            <SectionHeading
              label="How to Book"
              title="Four Steps to Your Outstation Cab"
              intro="Send the details once and we will continue the conversation on WhatsApp."
            />
          </Reveal>

          <div className="relative mt-10">
            <div className="absolute left-0 top-[27px] hidden h-px w-full bg-navy/20 md:block" aria-hidden="true" />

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

      {/* Coverage */}
      <section id="coverage" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Service Coverage"
              title="Outstation Cab Enquiries from Hyderabad"
              intro="SM Cabs & Tours accepts enquiries for outstation journeys from Hyderabad to destinations across Andhra Pradesh, Telangana and other South Indian states."
            />
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {coverageStates.map((state, index) => (
              <Reveal key={state.name} delay={index * 50}>
                <a
                  href={state.href}
                  className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-5 transition hover:border-orange/40 hover:shadow-[0_20px_40px_-32px_rgba(2,34,90,0.5)]"
                >
                  <MapPin className="h-5 w-5 text-orange" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-navy">{state.name}</h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate">{state.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-blue group-hover:gap-2">
                    View destinations
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-slate">
              Whether you are planning a short intercity journey or a longer holiday trip, share your
              itinerary and travel requirements with our team. Route and booking availability is confirmed
              for each request.
            </p>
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
              Have a different question about an outstation journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about outstation cab services.')}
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

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="White SUV cab on a highway through green hills at sunrise"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Let&apos;s Plan Your Journey</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Your Next Journey Starts Beyond the City
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              From one-way journeys to round-trip holidays and multi-city travel, plan your next outstation
              journey with SM Cabs &amp; Tours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book an outstation cab from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book an Outstation Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about an outstation cab booking.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                Chat on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Prefer to share details in one step?{' '}
              <a href="#outstation-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the booking form
              </a>
              .
            </p>

            <a
              href={company.phoneHref}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
