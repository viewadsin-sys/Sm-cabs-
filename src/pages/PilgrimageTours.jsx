import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const heroImage = '/images/pilgrimage-hero-south-india-temple.webp'
const ctaImage = '/images/pilgrimage-cta-temple-tank.webp'

const heroHighlights = [
  'Temple Tour Enquiries',
  'Family Pilgrimage Travel',
  'Multi-Destination Journeys',
  'Multiple Vehicle Options',
]

const pilgrimageServices = [
  {
    id: 'single-temple',
    tag: 'Service A',
    title: 'Plan a Visit to Your Favourite Temple',
    image: '/images/single-temple-pilgrimage.webp',
    alt: 'Colourful South Indian temple gopuram with a lamp tower in a quiet courtyard',
    paragraphs: [
      'Planning to visit one famous temple from Hyderabad? Enquire about a cab for your preferred pilgrimage destination.',
      'Share your destination, travel date, passenger count and preferred vehicle.',
    ],
    highlights: [
      'Single-destination pilgrimage enquiries.',
      'Family temple visits.',
      'Personal spiritual journeys.',
      'Multiple vehicle categories.',
    ],
    cta: 'Enquire About Temple Travel',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a single temple pilgrimage trip.',
  },
  {
    id: 'multi-temple',
    tag: 'Service B',
    title: 'Explore Multiple Temples in One Journey',
    image: '/images/multi-temple-pilgrimage.webp',
    alt: 'Temple towers seen across green fields from a road in South India',
    paragraphs: [
      'Planning to visit several temples during one trip? Share your preferred destinations and travel itinerary with our team.',
      'Discuss your route, travel dates and transportation requirements.',
    ],
    highlights: [
      'Multiple temple destinations.',
      'Custom travel itinerary enquiries.',
      'Family and group travel.',
      'Multi-stop journey planning.',
    ],
    cta: 'Plan a Multi-Temple Tour',
    message: 'Hello SM Cabs and Tours, I would like to plan a multi-temple pilgrimage tour from Hyderabad.',
  },
  {
    id: 'family',
    tag: 'Service C',
    title: 'Spiritual Journeys with Your Family',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Indian family in traditional clothes walking towards a temple entrance',
    paragraphs: [
      'Planning a temple visit with parents, children or other family members? Enquire about a suitable vehicle for your family pilgrimage journey.',
      'Share your passenger count, destinations and travel schedule.',
    ],
    highlights: [
      'Family pilgrimage enquiries.',
      'Multiple vehicle options.',
      'Custom journey requirements.',
      'WhatsApp booking assistance.',
    ],
    cta: 'Enquire About Family Pilgrimage Travel',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a family pilgrimage journey.',
  },
  {
    id: 'multi-day',
    tag: 'Service D',
    title: 'Plan Longer Spiritual Journeys',
    image: '/images/multi-day-pilgrimage-journey.webp',
    alt: 'White cab near a temple town at dawn with mist over the hills',
    paragraphs: [
      'Some pilgrimage journeys involve visiting several destinations over multiple days. Share your planned itinerary and travel dates with SM Cabs & Tours.',
      'Our team can discuss transportation requirements for your proposed journey.',
    ],
    highlights: [
      'Multi-day journey enquiries.',
      'Multiple destination planning.',
      'Return journey requirements.',
      'Custom vehicle enquiries.',
    ],
    cta: 'Discuss Your Pilgrimage Plan',
    message: 'Hello SM Cabs and Tours, I would like to discuss a multi-day pilgrimage journey plan.',
  },
]

const destinationGroups = [
  {
    id: 'pilgrimage-andhra-pradesh',
    region: 'Andhra Pradesh',
    destinations: [
      {
        name: 'Tirupati & Tirumala',
        text: 'Visit Sri Venkateswara Temple and explore nearby spiritual attractions such as Kanipakam and Kapila Theertham.',
        image: '/images/hyderabad-to-tirupati-cab-service.webp',
        alt: 'South Indian temple gopuram against a blue sky',
        href: '/hyderabad-to-tirupati-cab',
        linkLabel: 'Hyderabad to Tirupati cab service',
      },
      {
        name: 'Srisailam',
        text: 'Explore Mallikarjuna Swamy Temple, Bhramaramba Temple, Sakshi Ganapathi Temple and other nearby attractions.',
        image: '/images/srisailam-pilgrimage-tour.webp',
        alt: 'Temple and river views at Srisailam in Andhra Pradesh',
        href: '/hyderabad-to-srisailam-cab',
        linkLabel: 'Hyderabad to Srisailam cab service',
      },
      {
        name: 'Srikalahasti',
        text: 'Visit the famous Srikalahasteeswara Temple and nearby spiritual places.',
        image: '/images/srikalahasti-temple-tour.webp',
        alt: 'South Indian temple entrance with a tall white gopuram and lamp pillars',
        href: '/hyderabad-to-srikalahasti-cab',
        linkLabel: 'Hyderabad to Srikalahasti cab service',
      },
      {
        name: 'Annavaram',
        href: '/hyderabad-to-annavaram-cab',
        linkLabel: 'Hyderabad to Annavaram cab service',
        text: 'Plan a pilgrimage visit to Sri Satyanarayana Swamy Temple.',
        image: '/images/annavaram-temple-destination.webp',
        alt: 'Temple with a tall gopuram on a hill surrounded by palm trees',
      },
      {
        name: 'Yaganti',
        text: 'Explore Uma Maheshwara Temple and nearby attractions.',
        image: '/images/yaganti-temple-pilgrimage.webp',
        alt: 'Ancient stone temple among rocky hills at Yaganti',
        href: '/hyderabad-to-yaganti-cab',
        linkLabel: 'Hyderabad to Yaganti cab service',
      },
      {
        name: 'Mantralayam',
        text: 'Visit Sri Raghavendra Swamy Matha and other spiritual attractions.',
        image: '/images/mantralayam-pilgrimage.webp',
        alt: 'South Indian matha temple with a white tower and quiet courtyard',
        href: '/hyderabad-to-mantralayam-cab',
        linkLabel: 'Hyderabad to Mantralayam cab service',
      },
    ],
  },
  {
    id: 'pilgrimage-telangana',
    region: 'Telangana',
    destinations: [
      {
        name: 'Yadagirigutta',
        text: 'Visit Sri Lakshmi Narasimha Swamy Temple.',
        image: '/images/yadagirigutta-temple-destination.webp',
        alt: 'Hilltop temple complex with a white gopuram and rock hills around it',
        href: '/hyderabad-to-yadagirigutta-cab',
        linkLabel: 'Hyderabad to Yadagirigutta cab service',
      },
      {
        name: 'Basara',
        href: '/hyderabad-to-basara-cab',
        linkLabel: 'Hyderabad to Basara cab service',
        text: 'Explore Gnana Saraswati Temple.',
        image: '/images/basara-temple-godavari-destination.webp',
        alt: 'Temple beside a wide river with stone steps and palm trees',
      },
      {
        name: 'Bhadrachalam',
        href: '/hyderabad-to-bhadrachalam-cab',
        linkLabel: 'Hyderabad to Bhadrachalam cab service',
        text: 'Visit Sree Seetharamachandra Swamy Temple.',
        image: '/images/bhadrachalam-temple-destination.webp',
        alt: 'Colourful temple tower beside a river with green trees',
      },
      {
        name: 'Vemulawada',
        text: 'Visit Sri Rajarajeshwara Temple.',
        image: '/images/vemulawada-temple-pilgrimage.webp',
        alt: 'Colourful South Indian temple tower with carved figures beside a temple tank',
        href: '/hyderabad-to-vemulawada-cab',
        linkLabel: 'Hyderabad to Vemulawada cab service',
      },
      {
        name: 'Alampur',
        text: 'Explore Sree Jogulamba Ammavari Temple and Bala Brahmeswara Temple.',
        image: '/images/alampur-temple-pilgrimage.webp',
        alt: 'Ancient stone temple complex with carved pillars beside a river',
        href: '/hyderabad-to-jogulamba-cab',
        linkLabel: 'Hyderabad to Jogulamba cab service',
      },
      {
        name: 'Medaram',
        text: 'Plan a journey to the Sammakka Saralamma pilgrimage destination.',
        image: '/images/medaram-pilgrimage-destination.webp',
        alt: 'Village temple shrine decorated with prayer flags in rural Telangana',
        href: '/hyderabad-to-medaram-cab',
        linkLabel: 'Hyderabad to Medaram cab service',
      },
    ],
  },
  {
    id: 'pilgrimage-south-india',
    region: 'Other South Indian Pilgrimage Destinations',
    destinations: [
      {
        name: 'Udupi',
        text: 'Experience the spiritual atmosphere of Sri Krishna Matha.',
        image: '/images/udupi-krishna-matha-destination.webp',
        alt: 'Temple courtyard with a sacred tank and white pillared hall',
        href: '/hyderabad-to-udupi-cab',
        linkLabel: 'Hyderabad to Udupi cab service',
      },
      {
        name: 'Murudeshwar',
        text: 'Visit the Shiva temple and its coastal surroundings.',
        image: '/images/murudeshwar-temple-coast-destination.webp',
        alt: 'Tall Shiva statue beside a coastal temple and the blue Arabian Sea',
        href: '/hyderabad-to-murudeshwara-cab',
        linkLabel: 'Hyderabad to Murudeshwar cab service',
      },
      {
        name: 'Madurai',
        text: 'Visit Meenakshi Amman Temple and explore the city heritage.',
        image: '/images/madurai-tamil-nadu-temple.webp',
        alt: 'Tall colourful South Indian temple tower with painted sculptures',
        href: '/hyderabad-to-madurai-cab',
        linkLabel: 'Hyderabad to Madurai cab service',
      },
      {
        name: 'Kanchipuram',
        text: 'Explore the famous temples and traditional heritage.',
        image: '/images/kanchipuram-temple-destination.webp',
        alt: 'Ancient temple with a tall carved gopuram and stone corridor',
        href: '/hyderabad-to-kanchipuram-cab',
        linkLabel: 'Hyderabad to Kanchipuram cab service',
      },
      {
        name: 'Tiruvannamalai',
        text: 'Plan a visit to the temple town of Tiruvannamalai.',
        image: '/images/tiruvannamalai-temple-pilgrimage.webp',
        alt: 'Large South Indian temple gopuram with green hills behind',
        href: '/hyderabad-to-tiruvannamalai-cab',
        linkLabel: 'Hyderabad to Tiruvannamalai cab service',
      },
      {
        name: 'Kumbakonam',
        text: 'Explore temple town heritage and nearby shrines.',
        image: '/images/kumbakonam-temple-pilgrimage.webp',
        alt: 'Temple with a tall gopuram and a sacred temple tank with stone steps',
        href: '/hyderabad-to-kumbakonam-cab',
        linkLabel: 'Hyderabad to Kumbakonam cab service',
      },
      {
        name: 'Thanjavur',
        text: 'Discover Brihadeeswara Temple and historic landmarks.',
        image: '/images/thanjavur-brihadeeswara-destination.webp',
        alt: 'Great stone temple tower with tiered architecture and green lawns',
        href: '/hyderabad-to-thanjavur-cab',
        linkLabel: 'Hyderabad to Thanjavur cab service',
      },
      {
        name: 'Sabarimala',
        text: 'Plan your pilgrimage journey to the sacred Ayyappa Temple.',
        image: '/images/sabarimala-pilgrimage-destination.webp',
        alt: 'Pilgrimage hill temple surrounded by forested hills at sunrise',
        href: '/hyderabad-to-sabarimala-cab',
        linkLabel: 'Hyderabad to Sabarimala cab service',
      },
      {
        name: 'Ananthapadmanabha Temple',
        text: 'Enquire about a visit to Ananthapadmanabha Temple in Kerala.',
        image: '/images/ananthapadmanabha-temple-pilgrimage.webp',
        alt: 'Kerala style temple with a tall golden flagstaff and ornate roof',
        href: '/hyderabad-to-ananthapadmanabha-cab',
        linkLabel: 'Hyderabad to Ananthapadmanabha Temple cab service',
      },
    ],
  },
]

const routes = [
  {
    name: 'Hyderabad to Tirupati',
    text: 'Enquire about a temple journey for darshan at Tirumala.',
    image: '/images/hyderabad-to-tirupati-cab-service.webp',
    alt: 'South Indian temple gopuram against a blue sky',
    href: '/hyderabad-to-tirupati-cab',
    linkLabel: 'Hyderabad to Tirupati cab service',
  },
  {
    name: 'Hyderabad to Srisailam',
    text: 'Plan a visit to Mallikarjuna Swamy Temple and nearby shrines.',
    image: '/images/srisailam-pilgrimage-tour.webp',
    alt: 'Temple and river views at Srisailam in Andhra Pradesh',
    href: '/hyderabad-to-srisailam-cab',
    linkLabel: 'Hyderabad to Srisailam cab service',
  },
  {
    name: 'Hyderabad to Yadagirigutta',
    text: 'Discuss a journey to Sri Lakshmi Narasimha Swamy Temple.',
    image: '/images/yadagirigutta-temple-destination.webp',
    alt: 'Hilltop temple complex with a white gopuram and rock hills around it',
    href: '/hyderabad-to-yadagirigutta-cab',
    linkLabel: 'Hyderabad to Yadagirigutta cab service',
  },
  {
    name: 'Hyderabad to Basara',
    href: '/hyderabad-to-basara-cab',
    linkLabel: 'Hyderabad to Basara cab service',
    text: 'Enquire about a visit to Gnana Saraswati Temple.',
    image: '/images/basara-temple-godavari-destination.webp',
    alt: 'Temple beside a wide river with stone steps and palm trees',
  },
  {
    name: 'Hyderabad to Bhadrachalam',
    href: '/hyderabad-to-bhadrachalam-cab',
    linkLabel: 'Hyderabad to Bhadrachalam cab service',
    text: 'Plan a temple journey to Sree Seetharamachandra Swamy Temple.',
    image: '/images/bhadrachalam-temple-destination.webp',
    alt: 'Colourful temple tower beside a river with green trees',
  },
  {
    name: 'Hyderabad to Srikalahasti',
    text: 'Enquire about a visit to Srikalahasteeswara Temple.',
    image: '/images/srikalahasti-temple-tour.webp',
    alt: 'South Indian temple entrance with a tall white gopuram and lamp pillars',
    href: '/hyderabad-to-srikalahasti-cab',
    linkLabel: 'Hyderabad to Srikalahasti cab service',
  },
  {
    name: 'Hyderabad to Annavaram',
    href: '/hyderabad-to-annavaram-cab',
    linkLabel: 'Hyderabad to Annavaram cab service',
    text: 'Discuss a pilgrimage journey to Sri Satyanarayana Swamy Temple.',
    image: '/images/annavaram-temple-destination.webp',
    alt: 'Temple with a tall gopuram on a hill surrounded by palm trees',
  },
  {
    name: 'Hyderabad to Mantralayam',
    text: 'Plan a visit to Sri Raghavendra Swamy Matha.',
    image: '/images/mantralayam-pilgrimage.webp',
    alt: 'South Indian matha temple with a white tower and quiet courtyard',
    href: '/hyderabad-to-mantralayam-cab',
    linkLabel: 'Hyderabad to Mantralayam cab service',
  },
  {
    name: 'Hyderabad to Vemulawada',
    text: 'Enquire about a journey to Sri Rajarajeshwara Temple.',
    image: '/images/vemulawada-temple-pilgrimage.webp',
    alt: 'Colourful South Indian temple tower with carved figures beside a temple tank',
    href: '/hyderabad-to-vemulawada-cab',
    linkLabel: 'Hyderabad to Vemulawada cab service',
  },
  {
    name: 'Hyderabad to Medaram',
    text: 'Discuss a journey to the Sammakka Saralamma pilgrimage destination.',
    image: '/images/medaram-pilgrimage-destination.webp',
    alt: 'Village temple shrine decorated with prayer flags in rural Telangana',
    href: '/hyderabad-to-medaram-cab',
    linkLabel: 'Hyderabad to Medaram cab service',
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for short temple visits.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for a temple journey.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for luggage and family travel.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family pilgrimage trips.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle for group temple tours.',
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
    icon: MapPin,
    title: 'Multiple Pilgrimage Destinations',
    text: 'Enquire about journeys to popular temples across South India.',
  },
  {
    icon: RouteIcon,
    title: 'Multi-Temple Travel',
    text: 'Share multiple temple locations and discuss your travel itinerary.',
  },
  {
    icon: Users,
    title: 'Family Travel Enquiries',
    text: 'Explore vehicle options for family pilgrimage journeys.',
  },
  {
    icon: CalendarDays,
    title: 'Multi-Day Journey Enquiries',
    text: 'Discuss transportation for longer spiritual trips.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Enquire about different vehicle options.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    text: 'Share your travel requirements directly with our team.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Select Your Temple Destination',
    text: 'Choose your main temple or multiple pilgrimage destinations.',
  },
  {
    number: '02',
    title: 'Share Your Travel Dates',
    text: 'Provide your preferred journey and return dates.',
  },
  {
    number: '03',
    title: 'Select Your Vehicle',
    text: 'Choose a vehicle category based on your passenger and travel requirements.',
  },
  {
    number: '04',
    title: 'Confirm Your Booking',
    text: 'Discuss availability and applicable fares through WhatsApp before confirming your journey.',
  },
]

const faqs = [
  {
    q: 'Do you provide pilgrimage tour cab services from Hyderabad?',
    a: 'SM Cabs & Tours accepts enquiries for pilgrimage travel from Hyderabad to popular temples and spiritual destinations across South India.',
  },
  {
    q: 'Can I book a cab for Tirupati from Hyderabad?',
    a: 'You can enquire about a Hyderabad-to-Tirupati pilgrimage journey by sharing your travel dates, passenger count and preferred vehicle.',
  },
  {
    q: 'Can I book a cab for Srisailam?',
    a: 'Yes. Share your planned travel dates and requirements to enquire about a cab journey to Srisailam.',
  },
  {
    q: 'Can I visit multiple temples in one trip?',
    a: 'You can share your planned temple destinations and discuss a multi-temple travel itinerary with our team.',
  },
  {
    q: 'Do you accept family pilgrimage travel enquiries?',
    a: 'Yes. Families can share their passenger count, destinations and preferred vehicle category.',
  },
  {
    q: 'Can I enquire about multi-day pilgrimage journeys?',
    a: 'Yes. Share your itinerary, expected travel dates and destinations to discuss your transportation requirements.',
  },
  {
    q: 'Which vehicles can I enquire about?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
  },
  {
    q: 'Can I book a cab for temples outside Telangana and Andhra Pradesh?',
    a: 'You can share your destination in Karnataka, Tamil Nadu, Kerala or another state to confirm whether the journey can be accommodated.',
  },
  {
    q: 'How can I check pilgrimage cab prices?',
    a: 'Share your destinations, travel dates, passenger count and preferred vehicle through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'How do I confirm my pilgrimage cab booking?',
    a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
  },
]

const tripTypes = [
  'One-Way Trip',
  'Round Trip',
  'Multi-Temple Tour',
  'Multi-Day Pilgrimage Journey',
  'Custom Pilgrimage Trip',
]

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

function PilgrimageForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    start: '',
    destination: '',
    extraTemples: '',
    date: '',
    returnDate: '',
    passengers: '',
    tripType: '',
    vehicle: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const returnRequired =
    form.tripType === 'Round Trip' || form.tripType === 'Multi-Day Pilgrimage Journey'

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
    if (!form.start.trim()) next.start = 'Please enter your starting location.'
    if (!form.destination.trim()) next.destination = 'Please enter your main temple destination.'
    if (!form.date) next.date = 'Please select your travel date.'
    if (!form.tripType) next.tripType = 'Please choose a trip type.'
    if (returnRequired && !form.returnDate) next.returnDate = 'Please select your return date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`pilgrimage-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about a pilgrimage tour from Hyderabad.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Starting location: ${form.start}`,
      `Main destination: ${form.destination}`,
      form.extraTemples && `Additional temple destinations: ${form.extraTemples}`,
      `Travel date: ${form.date}`,
      form.returnDate && `Return date: ${form.returnDate}`,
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
      <p id={`pilgrimage-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="pilgrimage-name">
          Full Name
        </label>
        <input
          id="pilgrimage-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'pilgrimage-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-mobile">
          Mobile Number
        </label>
        <input
          id="pilgrimage-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'pilgrimage-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-start">
          Starting Location
        </label>
        <input
          id="pilgrimage-start"
          type="text"
          value={form.start}
          onChange={update('start')}
          placeholder="For example, Hyderabad"
          className={inputClass('start')}
          aria-invalid={errors.start ? 'true' : undefined}
          aria-describedby={errors.start ? 'pilgrimage-start-error' : undefined}
        />
        {errorText('start')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-destination">
          Main Destination
        </label>
        <input
          id="pilgrimage-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Tirupati"
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'pilgrimage-destination-error' : undefined}
        />
        {errorText('destination')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="pilgrimage-extraTemples">
          Additional Temple Destinations <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="pilgrimage-extraTemples"
          type="text"
          value={form.extraTemples}
          onChange={update('extraTemples')}
          placeholder="For example, Srikalahasti, Kanipakam"
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-date">
          Travel Date
        </label>
        <input
          id="pilgrimage-date"
          type="date"
          value={form.date}
          onChange={update('date')}
          className={inputClass('date')}
          aria-invalid={errors.date ? 'true' : undefined}
          aria-describedby={errors.date ? 'pilgrimage-date-error' : undefined}
        />
        {errorText('date')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="pilgrimage-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className={inputClass('returnDate')}
          aria-invalid={errors.returnDate ? 'true' : undefined}
          aria-describedby={errors.returnDate ? 'pilgrimage-returnDate-error' : undefined}
        />
        {errorText('returnDate')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-tripType">
          Trip Type
        </label>
        <select
          id="pilgrimage-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'pilgrimage-tripType-error' : undefined}
        >
          <option value="">Select trip type</option>
          {tripTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('tripType')}
      </div>

      <div>
        <label className="label" htmlFor="pilgrimage-passengers">
          Number of Passengers
        </label>
        <select
          id="pilgrimage-passengers"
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

      <div className="sm:col-span-2">
        <label className="label" htmlFor="pilgrimage-vehicle">
          Preferred Vehicle
        </label>
        <select
          id="pilgrimage-vehicle"
          value={form.vehicle}
          onChange={update('vehicle')}
          className="field"
        >
          <option value="">Select vehicle</option>
          {vehicleOptions.map((vehicle) => (
            <option key={vehicle}>{vehicle}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="pilgrimage-requirements">
          Additional Requirements
        </label>
        <textarea
          id="pilgrimage-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="Tell us about darshan plans, luggage or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Pilgrimage Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. No information is stored on this website.
          Vehicle availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function PilgrimageTours() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="South Indian temple gopuram at golden hour with carved stone towers and pilgrims"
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
              <li className="text-white/85">Pilgrimage Tours</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Pilgrimage Tour Services from Hyderabad
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]"
              style={{ animationDelay: '130ms' }}
            >
              Plan Your Spiritual Journey with Convenient Pilgrimage Cab Services
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Planning a temple visit with family or friends? SM Cabs &amp; Tours accepts enquiries for
              pilgrimage travel from Hyderabad to popular spiritual destinations across Telangana, Andhra
              Pradesh and other parts of South India.
            </p>

            <p
              className="animate-fade-up mt-3 max-w-xl text-base leading-relaxed text-white/70 sm:text-[17px]"
              style={{ animationDelay: '300ms' }}
            >
              From individual temple visits to multi-destination spiritual journeys, share your travel
              requirements and enquire about suitable cab options.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '340ms' }}
            >
              <a href="#pilgrimage-enquiry" className="btn-primary">
                Plan Your Pilgrimage Trip
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about a pilgrimage tour from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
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
      <section id="pilgrimage-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Pilgrimage Booking Enquiry</p>
            <h2 className="mt-3 display-title">Plan Your Temple Tour from Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us which temples you wish to visit and share your travel requirements.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your main temple and any other destinations.
              </li>
              <li className="flex items-start gap-2.5">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your travel dates and return plan.
              </li>
              <li className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell us your passenger count and preferred vehicle.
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
              <PilgrimageForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about-pilgrimage" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Our Pilgrimage Tours</p>
            <h2 className="mt-3 display-title">
              Make Your Spiritual Journey Easier with SM Cabs &amp; Tours
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                A pilgrimage journey is often a special experience shared with family and loved ones.
                Whether you are planning a visit to a famous temple, travelling for a religious occasion or
                exploring multiple spiritual destinations, arranging suitable transportation is an
                important part of the journey.
              </p>
              <p>
                SM Cabs &amp; Tours accepts enquiries for pilgrimage cab travel from Hyderabad to
                well-known religious destinations across South India.
              </p>
              <p>
                You can share your temple itinerary, travel dates, passenger count and preferred vehicle
                category with our team to discuss suitable transportation arrangements.
              </p>
              <p>
                From single-destination journeys to multi-temple travel plans, we make it easier to
                communicate your pilgrimage transportation requirements. You can also read about our{' '}
                <a
                  href="/services"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  cab services
                </a>
                ,{' '}
                <a
                  href="/local-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  local cabs
                </a>
                ,{' '}
                <a
                  href="/outstation-cabs-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  outstation journeys
                </a>
                ,{' '}
                <a
                  href="/airport-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  airport transfers
                </a>
                ,{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations
                </a>{' '}
                or{' '}
                <a
                  href="/about"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  about our company
                </a>
                .
              </p>
            </div>

            <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About Temple Travel
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/pilgrimage-temple-travel.webp"
                alt="South Indian temple gopuram seen through palm trees with a stone path in front"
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
      <section id="pilgrimage-services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Types of Pilgrimage Travel"
              title="Choose the Way You Want to Travel"
              intro="A single temple visit, a family journey or a longer multi-temple plan — share the details and we will discuss the options."
            />
          </Reveal>

          <div className="mt-10 space-y-6 lg:space-y-8">
            {pilgrimageServices.map((service, index) => {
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

      {/* Destinations */}
      <section id="destinations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Pilgrimage Destinations"
              title="Explore Famous Pilgrimage Destinations"
              intro="Discover popular temples and spiritual destinations that you can enquire about visiting from Hyderabad."
            />
          </Reveal>

          <div className="mt-10 space-y-12">
            {destinationGroups.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-28">
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-navy/12 pb-3">
                    <h3 className="font-display text-xl font-extrabold text-navy sm:text-2xl">
                      {group.region}
                    </h3>
                    <span className="rounded-full bg-mist px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                      {group.destinations.length} places
                    </span>
                  </div>
                </Reveal>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.destinations.map((destination, index) => (
                    <Reveal key={destination.name} delay={index * 35}>
                      <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                        <div className="overflow-hidden">
                          {destination.href ? (
                            <a href={destination.href} className="block overflow-hidden">
                              <img
                                src={destination.image}
                                alt={destination.alt}
                                width="1184"
                                height="880"
                                loading="lazy"
                                className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                              />
                            </a>
                          ) : (
                            <img
                              src={destination.image}
                              alt={destination.alt}
                              width="1184"
                              height="880"
                              loading="lazy"
                              className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="font-display text-base font-bold leading-snug text-navy">
                            {destination.href ? (
                              <a href={destination.href} className="transition hover:text-blue">
                                {destination.name}
                              </a>
                            ) : (
                              destination.name
                            )}
                          </h4>
                          <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate">
                            {destination.text}
                          </p>
                          {destination.href && (
                            <a
                              href={destination.href}
                              className="mt-4 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                            >
                              {destination.linkLabel}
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
              Destinations are shown for enquiries. Route and booking availability is confirmed by our team
              for each journey.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Temple Tour Routes"
              title="Popular Temple Tour Routes"
              intro="Choose a route and send your enquiry. We will discuss the travel details with you on WhatsApp."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {routes.map((route, index) => (
              <Reveal key={route.name} delay={index * 35}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_22px_46px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={route.image}
                      alt={route.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-32 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-[14px] font-bold leading-snug text-navy">
                      {route.href ? (
                        <a href={route.href} className="transition hover:text-blue">
                          {route.name}
                        </a>
                      ) : (
                        route.name
                      )}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-slate">{route.text}</p>
                    {route.href && (
                      <a
                        href={route.href}
                        className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-blue transition hover:gap-2 hover:text-navy"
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
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Vehicle Options"
              title="Choose a Suitable Vehicle for Your Pilgrimage"
              intro="Select a preferred vehicle category based on your travel requirements. Availability will be confirmed by our team."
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
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a pilgrimage journey.`,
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
                <Users className="h-6 w-6 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Travelling with a group?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Share your passenger count and luggage details so the team can discuss a suitable
                  category for the temple journey.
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
      <section id="why-us" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Why Choose SM Cabs & Tours"
              title="Plan Your Pilgrimage Travel with Confidence"
              intro="A clear itinerary and one conversation is often all it takes to start planning a spiritual journey."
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
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="How to Book"
              title="Four Steps to Your Pilgrimage Cab"
              intro="Share your temple plan and travel dates, then continue the conversation on WhatsApp."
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

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about a temple journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about pilgrimage cab services.')}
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
          alt="South Indian temple gopuram and temple tank at sunrise with soft mist"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Let&apos;s Plan Your Pilgrimage</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Begin Your Next Spiritual Journey with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Whether you are planning a single temple visit, a family pilgrimage or a multi-destination
              spiritual journey, share your travel requirements with our team.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Plan Your Pilgrimage Trip
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about a pilgrimage tour from Hyderabad.',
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
              <a href="#pilgrimage-enquiry" className="font-semibold text-orange underline underline-offset-4">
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
