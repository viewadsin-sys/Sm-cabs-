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

const heroImage = '/images/kotilingeshwara-cab-hero-linga-nandi.webp'
const aboutImage = '/images/kotilingeshwara-temple-courtyard-evening.webp'
const ctaImage = '/images/kotilingeshwara-temple-grounds.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Kotilingeshwara Temple cab trip.',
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
  'Giant Shiva Linga',
  'Giant Nandi Statue',
  'Rows of Shiva Lingas',
  'Kolaramma Temple',
  'Someshwara Temple',
  'Antaragange',
  'Kolar Gold Fields',
]

const travelOptions = [
  {
    title: 'One-Way Cab',
    text: 'For travellers who need a single journey from Hyderabad to the temple.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad to Kotilingeshwara Temple.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers who need onward and return travel for the same temple visit.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Kotilingeshwara Temple.',
  },
  {
    title: 'Kotilingeshwara Temple Pilgrimage',
    text: 'For families and devotees whose main plan is the temple complex and its shrines.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Family in traditional clothes walking towards a temple entrance',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Kotilingeshwara Temple pilgrimage trip from Hyderabad.',
  },
  {
    title: 'Customised Kolar Temple and Heritage Trip',
    text: 'For travellers who want the temple visit and the Kolar district places added to the plan.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road through green countryside on a multi-stop journey',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a customised Kolar temple and heritage trip from Hyderabad.',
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
    text: 'One private vehicle for the whole temple journey.',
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
    label: 'Kolar Sightseeing in the Plan',
    text: 'Ask about the other temples and places in Kolar district.',
  },
  {
    label: 'Direct Team Communication',
    text: 'Discuss the timing and the fare on WhatsApp or by phone.',
  },
]

const templeAttractions = [
  {
    name: 'Giant Shiva Linga',
    location: 'Main courtyard of the temple complex',
    text: 'The giant Shiva Linga is the main landmark of Kotilingeshwara Temple and the reason most visitors stop here. Karnataka tourism information describes it as about 108 feet (33 metres) tall, and it stands on a tiered stone platform in the middle of the courtyard. The dark stone rises well above the surrounding shrines, so it can be seen from a distance as you approach the temple. Devotees walk around the platform, and a water tank near the linga is used for abhisheka.',
    image: '/images/kotilingeshwara-giant-shiva-linga.webp',
    alt: 'Tall dark stone Shiva linga on a tiered platform with garlands and brass lamps at Kotilingeshwara Temple',
    note: 'The linga stands inside a temple enclosure. Rituals, offerings and the arrangements for abhisheka are managed by the temple authorities, so please check with them before you plan a ritual.',
    cta: 'Enquire About the Temple Visit',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a visit to the giant Shiva Linga at Kotilingeshwara Temple.',
  },
  {
    name: 'Giant Nandi Statue',
    location: 'In front of the main Shiva Linga',
    text: 'A large Nandi statue faces the main Shiva Linga from the same courtyard. Nandi is the bull that carries Lord Shiva, and in Shiva temples the statue usually sits in front of the shrine, looking towards the deity. Karnataka tourism information describes this Nandi as about 35 feet (11 metres) tall, and it rests on a raised stone platform. The statue is one of the two structures that give the temple its outline, together with the linga behind it.',
    image: '/images/kotilingeshwara-giant-nandi-statue.webp',
    alt: 'Large seated stone Nandi bull statue with a flower garland on a raised platform at Kotilingeshwara Temple',
    note: 'The Nandi is part of the temple complex and not a separate monument. Please follow the temple customs and ask the staff before you take photographs close to the shrine.',
    cta: 'Ask About the Nandi Statue',
    message:
      'Hello SM Cabs & Tours, I would like to include the giant Nandi statue in a Kotilingeshwara Temple trip.',
  },
  {
    name: 'Rows of Shiva Lingas',
    location: 'Across the temple grounds',
    text: 'The temple grounds are covered with long, neat rows of small Shiva Lingas. The idols are of different sizes, and the rows run across the open courtyards around the main shrine. Many of them are installed by devotees as an offering, which is why the collection keeps growing. The name of the temple comes from the aim of installing one crore lingas, and the grounds today hold lakhs of them.',
    image: '/images/kotilingeshwara-rows-of-shiva-lingas.webp',
    alt: 'Long rows of small stone Shiva lingas on painted platforms across the temple grounds at Kotilingeshwara',
    note: 'The lingas are consecrated objects of worship. Please walk on the paths, do not step on the platforms and follow the instructions of the temple staff.',
    cta: 'Plan a Linga Darshan Visit',
    message:
      'Hello SM Cabs & Tours, I would like to plan a visit to see the rows of Shiva Lingas at Kotilingeshwara Temple.',
  },
  {
    name: 'Smaller Shrines Within the Complex',
    location: 'Inside the temple premises',
    text: 'The temple premises also hold a group of smaller shrines for other deities. Karnataka district information records eleven small temples inside the complex, and the shrines include a Brahma, Vishnu and Maheshwara temple, a Venkataramani Swamy temple, an Annapoorneshwari temple, a Panchamukha Ganapathy shrine and an Anjaneya temple. Visitors usually walk past these shrines on the way to the main courtyard, and many stop at each one.',
    image: '/images/kotilingeshwara-smaller-shrines.webp',
    alt: 'Row of small white South Indian shrines with terracotta tiled roofs, carved doors and brass bells in a temple courtyard',
    note: 'The shrines are active places of worship. Their opening arrangements and any ritual at a shrine are managed by the temple authorities, so please check with them on the day.',
    cta: 'Ask About the Shrines',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about the smaller shrines inside Kotilingeshwara Temple.',
  },
  {
    name: 'Temple Grounds and Architecture',
    location: 'Kammasandra village, Kolar district',
    text: 'The temple complex is large and open, and the layout is easy to follow. The shrines and the main courtyard sit at one end, and the rows of lingas spread across the grounds around them. The temple was started in 1980 by Swami Sambha Shiva Murthy, and it has grown over the years as more lingas were installed. The scale of the grounds is the part that most visitors remember, because the rows of lingas continue as far as you can see.',
    image: '/images/kotilingeshwara-temple-grounds.webp',
    alt: 'Open temple courtyard with a tall stone pillar, tiled-roof shrines, rows of lingas and rocky hills behind',
    note: 'The grounds are open to visitors, but facilities, crowd arrangements and access can change. We do not promise any facility inside the temple, and the temple authorities manage the premises.',
    cta: 'Discuss a Temple Grounds Visit',
    message:
      'Hello SM Cabs & Tours, I would like to discuss a visit to the Kotilingeshwara Temple grounds.',
  },
]

const kolarPlaces = [
  {
    name: 'Kolaramma Temple',
    location: 'Kolar town',
    text: 'The Kolaramma Temple is an old temple in Kolar town, dedicated to Goddess Kolaramma. The town takes its name from the goddess, and the temple is one of the historic places of the district. The shrine has stone walls, carved pillars and old inscriptions, and it is an active place of worship for local families. It is a separate stop in Kolar town, not part of the Kotilingeshwara Temple complex.',
    image: '/images/kolaramma-temple-kolar.webp',
    alt: 'Old dark stone temple gateway with carved figures, a pillared hall and a temple tank in Kolar town',
    note: 'This is an active temple in the town. Timings, rituals and access are managed by the temple authorities, so please check with them before you plan the stop.',
    cta: 'Add Kolaramma Temple',
    message:
      'Hello SM Cabs & Tours, I would like to include the Kolaramma Temple in a Kolar trip.',
  },
  {
    name: 'Someshwara Temple, Kolar',
    location: 'Kolar town',
    text: 'The Someshwara Temple is a historic Shiva temple in Kolar town. It shows the Dravidian style of temple building, with a tall gopura over the entrance and long pillared halls around the shrine. The temple has been added to over the centuries, and its carvings and inscriptions are the reason many heritage visitors include it in a Kolar trip. Like the Kolaramma Temple, it stands in the town and is separate from the Kotilingeshwara Temple complex.',
    image: '/images/someshwara-temple-kolar.webp',
    alt: 'Historic Dravidian style Shiva temple with a carved stone gopura and a long pillared corridor in Kolar',
    note: 'The temple is an active place of worship. Opening arrangements and any restoration work can change, so please check the current access before the visit.',
    cta: 'Add Someshwara Temple',
    message:
      'Hello SM Cabs & Tours, I would like to include the Someshwara Temple in Kolar in a trip.',
  },
  {
    name: 'Antaragange',
    location: 'Near Kolar town',
    text: 'Antaragange is a rocky hill near Kolar town with a temple at its base. The name refers to the Ganges that comes from within, and the place is known for a natural spring that flows through the rocks. Boulders and stone steps shape the site, and the setting is very different from the open grounds of Kotilingeshwara Temple. Visitors come for the temple and for the walk around the rocks.',
    image: '/images/antaragange-kolar-hill.webp',
    alt: 'Rocky granite hill with a small white temple, stone steps and a clear spring pool at Antaragange near Kolar',
    note: 'The rocks and the steps can be slippery, and access to the upper part of the hill can change. Please check the current conditions and safety on the day. We do not arrange or promise trekking, cave exploration or a guide.',
    cta: 'Ask About Antaragange',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about Antaragange on a Kolar trip.',
  },
  {
    name: 'Kolar Gold Fields (KGF)',
    location: 'Kolar district, a separate area',
    text: 'Kolar Gold Fields, usually called KGF, is a historic gold-mining region in Kolar district. Mining shaped the towns here for more than a century, and the area still has old mine buildings, chimneys and workers\u2019 quarters that record that history. It is a heritage landscape, not a temple, and it is a separate destination from the Kotilingeshwara Temple complex. Travellers who are interested in industrial history often ask about it.',
    image: '/images/kolar-gold-fields-heritage.webp',
    alt: 'Old stone mine buildings with a tall brick chimney and a rusted headgear frame at Kolar Gold Fields',
    note: 'The mines are not open for visits, and we do not arrange or promise a mine tour, a guided walk or entry to any mining site. Please check the current access with the local authorities.',
    cta: 'Ask About KGF',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about Kolar Gold Fields on a Kolar trip.',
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
    icon: Landmark,
    title: 'Travel Planning for Temple and Heritage Visits',
    text: 'Share the passenger count, the luggage and your plan for the temple and the Kolar stops.',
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
    q: 'Where is Kotilingeshwara Temple located?',
    a: 'The temple is in Kammasandra village in Kolar district, Karnataka. It is a long-distance destination from Hyderabad, so the route and the travel time depend on your pickup point and the stops you plan.',
  },
  {
    q: 'How can I book a cab from Hyderabad to Kotilingeshwara?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
  },
  {
    q: 'What is Kotilingeshwara Temple famous for?',
    a: 'The temple is known for its large collection of Shiva Lingas and for the giant Shiva Linga and Nandi statue in the main courtyard. The name comes from the aim of installing one crore lingas, and the grounds today hold lakhs of them.',
  },
  {
    q: 'How tall is the main Shiva Linga?',
    a: 'Karnataka tourism information describes the main Shiva Linga as about 108 feet (33 metres) tall. It stands on a tiered platform in the main courtyard of the temple complex.',
  },
  {
    q: 'Is there a large Nandi statue at the temple?',
    a: 'Yes. A large Nandi statue faces the main Shiva Linga from the same courtyard. Karnataka tourism information describes it as about 35 feet (11 metres) tall, and it rests on a raised stone platform.',
  },
  {
    q: 'Can I book a one-way cab to Kotilingeshwara?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Can I enquire about a round-trip taxi?',
    a: 'You can enquire about a round trip between Hyderabad and Kotilingeshwara Temple. Add your return date, and our team will discuss the arrangement and the time needed at the temple.',
  },
  {
    q: 'Can I include Kolar sightseeing in my trip?',
    a: 'You can ask about it. The Kolaramma Temple, the Someshwara Temple, Antaragange and Kolar Gold Fields are separate places in Kolar district, not part of the temple complex. Tell our team which places you want, and the plan and the time needed can be discussed.',
  },
  {
    q: 'Can I select my pickup location in Hyderabad?',
    a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
  },
  {
    q: 'How do I confirm my cab booking?',
    a: `Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call ${company.phoneDisplay}.`,
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Karkala Cab Service',
    text: 'Jain heritage travel enquiries to the Gomateshwara statue and the Karkala basadis.',
    image: '/images/karkala-cab-hero-gomateshwara-statue.webp',
    alt: 'Granite Bahubali statue on a rocky hill with palms and green hills at Karkala in Karnataka',
    href: '/hyderabad-to-karkala-cab',
  },
  {
    name: 'Hyderabad to Gokarna Cab Service',
    text: 'Temple and coastal travel enquiries to Gokarna in Karnataka.',
    image: '/images/gokarna-cab-hero-om-beach.webp',
    alt: 'Curved beach with clear water, rocks and green hills on the Gokarna coast in Karnataka',
    href: '/hyderabad-to-gokarna-cab',
  },
  {
    name: 'Hyderabad to Murudeshwara Cab Service',
    text: 'Coastal temple travel enquiries to the Murudeshwara Temple and Shiva statue.',
    image: '/images/murudeshwara-cab-hero-temple-shiva-statue.webp',
    alt: 'Murudeshwara temple tower and the giant Shiva statue above the Arabian Sea',
    href: '/hyderabad-to-murudeshwara-cab',
  },
  {
    name: 'Hyderabad to Udupi Cab Service',
    text: 'Temple travel enquiries to Sri Krishna Matha and the Udupi temples.',
    image: '/images/udupi-sri-krishna-matha-temple.webp',
    alt: 'White temple building with a tiled roof and gold flagstaff at the Udupi Sri Krishna Matha',
    href: '/hyderabad-to-udupi-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Kotilingeshwara Temple cab.'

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
    destination: 'Kotilingeshwara Temple, Kolar',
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
      document.getElementById(`hyd-ktl-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Kotilingeshwara Temple, Kolar'}`,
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
        <label className="label" htmlFor="hyd-ktl-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-ktl-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-ktl-hero-pickup-error' : undefined}
        />
        {errorText('hyd-ktl-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-hero-destination">
          Destination
        </label>
        <input
          id="hyd-ktl-hero-destination"
          type="text"
          value="Kotilingeshwara Temple, Kolar"
          readOnly
          className="field bg-mist text-slate"
        />
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-ktl-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-ktl-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-ktl-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-ktl-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-ktl-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-ktl-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-ktl-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-ktl-hero-passengers"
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

function KotilingeshwaraEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Kotilingeshwara Temple, Kammasandra, Kolar, Karnataka',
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
    if (!form.drop.trim()) next.drop = 'Please keep the temple as the destination.'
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
      document.getElementById(`hyd-ktl-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Kotilingeshwara Temple, Kammasandra, Kolar, Karnataka'}`,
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
        <label className="label" htmlFor="hyd-ktl-name">
          Full Name
        </label>
        <input
          id="hyd-ktl-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-ktl-name-error' : undefined}
        />
        {errorText('hyd-ktl-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-ktl-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-ktl-mobile-error' : undefined}
        />
        {errorText('hyd-ktl-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-ktl-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-ktl-pickup-error' : undefined}
        />
        {errorText('hyd-ktl-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-drop">
          Destination
        </label>
        <input
          id="hyd-ktl-drop"
          type="text"
          value="Kotilingeshwara Temple, Kammasandra, Kolar, Karnataka"
          readOnly
          className="field bg-mist text-slate"
          aria-describedby="hyd-ktl-drop-hint"
        />
        <p id="hyd-ktl-drop-hint" className="mt-1.5 text-[12px] text-slate">
          Destination is fixed for this route.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-tripType">
          Journey Type
        </label>
        <select
          id="hyd-ktl-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-ktl-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-ktl-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-ktl-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-ktl-travelDate-error' : undefined}
        />
        {errorText('hyd-ktl-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-ktl-returnDate">
            Return Date
          </label>
          <input
            id="hyd-ktl-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-ktl-returnDate-error' : undefined}
          />
          {errorText('hyd-ktl-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-ktl-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-ktl-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className={inputClass('passengers')}
          aria-invalid={errors.passengers ? 'true' : undefined}
          aria-describedby={errors.passengers ? 'hyd-ktl-passengers-error' : undefined}
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('hyd-ktl-passengers-error', errors, 'passengers')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktl-vehicle">
          Vehicle Category
        </label>
        <select
          id="hyd-ktl-vehicle"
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
                htmlFor={`hyd-ktl-sightseeing-${index}`}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-navy/15 bg-white px-3.5 py-3 text-[12.5px] leading-snug text-navy transition hover:border-blue/40"
              >
                <input
                  id={`hyd-ktl-sightseeing-${index}`}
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
            Select the places you want to include. The temple attractions are inside the temple
            complex, and the Kolar places are separate stops. The final route and the time needed are
            confirmed by our team.
          </p>
        </fieldset>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-ktl-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-ktl-requirements"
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

export default function KotilingeshwaraCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Giant dark stone Shiva linga with a large Nandi bull statue in front of it, surrounded by rows of small lingas at Kotilingeshwara Temple in Karnataka"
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
              <li className="text-white/85">Hyderabad to Kotilingeshwara</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Kotilingeshwara Temple, Kolar District
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Kotilingeshwara Cab Service – Visit the Famous Shiva Linga Temple
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Plan your spiritual journey from Hyderabad to the famous Kotilingeshwara Temple in
                Karnataka with SM Cabs &amp; Tours. Enquire about a private cab for your temple
                visit.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad to Kotilingeshwara Temple cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Kotilingeshwara Trip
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
                  Hyderabad to Kotilingeshwara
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
            'Hyderabad to Kolar Route',
            'One-Way and Round Trip',
            'Temple and Heritage Trips',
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
            <p className="section-label">Kammasandra, Kolar District, Karnataka</p>
            <h2 className="mt-3 display-title">About Kotilingeshwara Temple</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Kotilingeshwara Temple is a major Shiva temple in Kammasandra village, Kolar
                district, Karnataka. The presiding deity is Lord Shiva, and the temple is one of the
                best known pilgrimage places in this part of Karnataka.
              </p>
              <p>
                The name explains the idea behind the temple. &lsquo;Koti&rsquo; means one crore, and
                Kotilingeshwara refers to the devotional vision of installing one crore Shiva Lingas
                at this site. The work started in 1980 under Swami Sambha Shiva Murthy, and devotees
                have continued to install lingas since then. The grounds today hold lakhs of lingas,
                and the count is still growing, so the temple does not claim that the full one crore
                has been reached.
              </p>
              <p>
                The most recognisable structures are the giant Shiva Linga and the large Nandi statue
                in front of it. Around them, long rows of smaller lingas cover the open courtyards.
                The complex also has a group of smaller shrines for other deities, so a visit covers
                both the main courtyard and the surrounding temples.
              </p>
              <p>
                Our team arranges the cab travel only. Temple timings, entry arrangements, rituals,
                offerings and facilities are managed by the temple authorities, so please confirm
                those details with them.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Kotilingeshwara cab enquiries',
                  'One-way and round-trip options',
                  'Family and devotee group travel',
                  'Temple and Kolar heritage planning',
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
                Kotilingeshwara Temple is a long-distance destination from Hyderabad. Route, travel
                time and fare depend on your pickup point, the stops you plan and the vehicle, so no
                distance, timing or price is fixed on this page.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About a Temple Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Temple courtyard at golden hour with carved stone lamp pillars, tiled-roof shrines and rows of lingas at Kotilingeshwara Temple"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  Hyderabad to Kotilingeshwara
                </p>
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

      {/* Temple attractions */}
      <section id="sightseeing" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Inside the Temple Complex</p>
            <h2 className="mt-3 display-title">Kotilingeshwara Temple Attractions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These five places are inside the Kotilingeshwara Temple premises in Kammasandra. Tell
              our team which ones matter most to you, and the plan and the time needed can be
              discussed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {templeAttractions.map((place, index) => (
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
              All five places above are inside the temple premises. Temple timings, entry
              arrangements, rituals and offerings are not part of a cab enquiry, and our team cannot
              guarantee entry or a time slot.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Kotilingeshwara Temple visit.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Temple Visit
            </a>
          </div>
        </div>
      </section>

      {/* Nearby Kolar places */}
      <section id="nearby-places" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Optional Stops in Kolar District</p>
            <h2 className="mt-3 display-title">Places to Explore Around Kolar</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These places are outside the Kotilingeshwara Temple complex. They are optional stops in
              Kolar district, and each one needs its own time. Tell our team which places you want,
              and the route can be discussed. We do not include all of them in one trip by default.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {kolarPlaces.map((place, index) => (
              <Reveal key={place.name} delay={index * 35}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-mist transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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

          <p className="mt-6 rounded-xl border border-orange/30 bg-orange/5 p-4 text-[12.5px] leading-relaxed text-navy">
            These four places are separate from the temple. We do not arrange or promise trekking,
            cave exploration, guided tours, mine visits or entry to any restricted site. Please check
            the current access and the local conditions before you plan a stop.
          </p>
        </div>
      </section>

      {/* Cab travel */}
      <section id="cab-travel" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-label">Private Cab Travel</p>
            <h2 className="mt-3 display-title">Hyderabad to Kotilingeshwara Cab Travel</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Kotilingeshwara Temple is in Kolar district, Karnataka, and it is a long-distance
                destination from Hyderabad. The journey crosses a large part of the Deccan, so travel
                planning makes a difference to the day.
              </p>
              <p>
                Share your pickup area, your travel dates and the number of passengers, and our team
                will discuss the plan with you. Pickup from your preferred Hyderabad location is
                arranged subject to confirmation. Tell us your street, colony or a nearby landmark so
                the pickup point can be agreed.
              </p>
              <p>
                You can also ask about one-way and round-trip options, choose a vehicle category that
                fits your group and include the Kolar places in the plan. If you want a night halt on
                the way, discuss the stop with our team before you decide.
              </p>
              <p>
                Route, travel time and fare depend on your pickup point, the traffic, the stops you
                plan and the vehicle. Please discuss your preferred travel dates, the itinerary and
                the stops with our team, and confirm the details before you travel.
              </p>
            </div>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to discuss a Hyderabad to Kotilingeshwara Temple cab travel plan.',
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
                <li key={item.label} className="rounded-xl border border-navy/10 bg-white p-4">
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
      <section id="travel-options" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Trip Options</p>
            <h2 className="mt-3 display-title">Kotilingeshwara Trip Options</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your plan. Each option starts a WhatsApp enquiry, and our
              team replies with the travel options. No price or package inclusion is fixed on this
              page.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {travelOptions.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-mist transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]">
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
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-mist transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Kotilingeshwara trip.`,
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
      <section id="why-us" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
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
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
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
            <p className="section-label">Booking Enquiry</p>
            <h2 className="mt-3 display-title">Hyderabad to Kotilingeshwara Enquiry Form</h2>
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
                Select the temple attractions and the Kolar places you want to include.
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
              <KotilingeshwaraEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Kotilingeshwara Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Kotilingeshwara cab booking.',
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
          alt="Open courtyard of Kotilingeshwara Temple with a tall stone pillar, shrines and rows of lingas"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Kotilingeshwara Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Kotilingeshwara Temple Visit?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Enquire about your Hyderabad to Kotilingeshwara cab journey with SM Cabs &amp; Tours.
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
