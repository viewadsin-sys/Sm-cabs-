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

const heroImage = '/images/kottayam-cab-hero-kumarakom-backwaters.webp'
const aboutImage = '/images/kottayam-backwater-village.webp'
const ctaImage = '/images/kottayam-houseboat-evening.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Kottayam cab trip.',
)

const heroHighlights = [
  'One-Way and Round-Trip Enquiries',
  'Hyderabad Pickup Requests',
  'Kumarakom and Backwater Trips',
  'WhatsApp Booking Support',
]

const journeyTypes = ['One Way', 'Round Trip', 'Local Sightseeing', 'Multi-Day']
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
    text: 'For customers travelling from Hyderabad to Kottayam on one journey.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad to Kottayam.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers planning a return journey on their own dates.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Kottayam.',
  },
  {
    title: 'Multi-Day Travel',
    text: 'For customers planning an extended Kerala visit from Kottayam.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Family in traditional clothes walking towards a temple entrance',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a multi-day Hyderabad to Kottayam travel plan.',
  },
  {
    title: 'Local Sightseeing',
    text: 'For customers who need local transport around Kottayam and its attractions.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road through green countryside on a multi-stop journey',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about local sightseeing by cab in Kottayam.',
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
    label: 'Drop-off in Kottayam',
    text: 'Tell us your hotel, your host or a landmark in the town.',
  },
  {
    label: 'One-Way and Round-Trip Enquiries',
    text: 'Ask for a single journey or a return trip on your own dates.',
  },
  {
    label: 'Planning Around Your Schedule',
    text: 'Share your dates and the time you want to reach Kottayam.',
  },
  {
    label: 'Breaks and Stopovers',
    text: 'Ask for a meal break or a stop on the way, as agreed during booking.',
  },
  {
    label: 'Direct Team Communication',
    text: 'Discuss the timing and the fare on WhatsApp or by phone.',
  },
]

const attractions = [
  {
    name: 'Kumarakom',
    location: 'Kumarakom, near Kottayam',
    text: 'Kumarakom is a village on the edge of the Vembanad lake in Kottayam district, and it is the best known backwater destination of the area. Narrow canals, paddy fields and coconut palms surround the village, and country boats and houseboats move along the water. The Kumarakom Bird Sanctuary is a short way from the village, and migratory birds are seen there in season. Many travellers use Kumarakom as a quiet stop on a Kerala trip, and the drive from Kottayam town is short.',
    image: '/images/kottayam-kumarakom-backwaters.webp',
    alt: 'Narrow backwater canal at Kumarakom lined with coconut palms and paddy fields with a wooden canoe',
    note: 'Boat rides, bird sanctuary entry and houseboat trips are managed by separate operators and the forest department. Please confirm the current arrangements with them.',
    cta: 'Add Kumarakom to the Plan',
    message:
      'Hello SM Cabs & Tours, I would like to include Kumarakom in a Kottayam trip.',
  },
  {
    name: 'Malarikkal Tourism Water View Point',
    location: 'Malarikkal, in Thiruvarppu, near Kottayam',
    text: 'Malarikkal is a hamlet on the Kumarakom side of Kottayam, and it is known for its water lilies. After the paddy harvest, the fields fill with water in the monsoon, and pink water lilies cover them for some weeks. Visitors come early in the morning, when the flowers are open, and small country boats take people into the fields. The village has a water view point that the local tourism group maintains, and tea stalls and flower sellers gather near it in the season.',
    image: '/images/malarikkal-water-lily-fields.webp',
    alt: 'Flooded paddy fields covered with pink water lilies at sunrise with coconut palms along the bank in Kerala',
    note: 'The lily bloom is seasonal and depends on the monsoon and on the harvest. Boat rides and the view point arrangements are run by the local community, so please confirm them before your visit.',
    cta: 'Ask About Malarikkal',
    message:
      'Hello SM Cabs & Tours, I would like to include Malarikkal in a Kottayam trip.',
  },
  {
    name: 'Juma Masjid',
    location: 'Thazhathangady, on the Meenachil river bank',
    text: 'The Juma Masjid at Thazhathangady is one of the oldest mosques in India, and it stands on the bank of the Meenachil river in an old heritage street of Kottayam. The building follows the traditional carpentry style of Kerala, and it is made mostly of wood, with a carved gabled roof, latticed windows and an inner courtyard. It has no domes or minarets, so it looks very different from most mosques in the country. The lane around it holds other old houses and is part of a heritage zone of the state.',
    image: '/images/thazhathangady-juma-masjid.webp',
    alt: 'Old Kerala style wooden Juma Masjid with a carved sloping tiled roof and latticed windows beside a river',
    note: 'This is an active place of worship. Entry, the dress code and the times when visitors may go inside are set by the mosque authorities, so please ask them before you enter.',
    cta: 'Include Juma Masjid',
    message:
      'Hello SM Cabs & Tours, I would like to include the Juma Masjid at Thazhathangady in a Kottayam trip.',
  },
  {
    name: 'Thirunakkara Shree Mahadeva Temple',
    location: 'Heart of Kottayam town',
    text: 'Thirunakkara Shree Mahadeva Temple is a Shiva temple in the centre of Kottayam, and it was built by the Thekkumkoor raja in about the sixteenth century. The temple follows the Kerala style of temple building, with a two-storeyed sanctum and a copper-gold finial, and its walls carry old murals of Shiva and of the ten avatars of Vishnu. It also has a koothambalam, the traditional temple theatre used for performances, which is one of the best known in the state. The ten-day festival in the Malayalam month of Meenam ends with the Arattu procession.',
    image: '/images/thirunakkara-mahadeva-temple.webp',
    alt: 'Traditional Kerala Shiva temple with a two-storeyed sanctum, tiled roofs, carved pillars and a flag mast in Kottayam',
    note: 'This is an active temple with a dress code and its own customs. Darshan timings and entry to the inner shrines are managed by the temple authorities, so please confirm those details with them.',
    cta: 'Enquire About the Temple',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a visit to Thirunakkara Shree Mahadeva Temple in Kottayam.',
  },
  {
    name: 'Bay Island Driftwood Museum',
    location: 'Kumarakom, in Kottayam district',
    text: 'The Bay Island Driftwood Museum holds a collection of driftwood sculptures in Kumarakom. The pieces were collected from the shores of the Andaman and Nicobar islands over many years by Raji Punnoose, a retired teacher, and the museum opened in 2001. The wood is shaped and polished so that roots and trunks read as animals, birds, figures and scenes, and many pieces are very old. It is a small museum, and it is a quiet indoor stop on a backwater day.',
    image: '/images/bay-island-driftwood-museum.webp',
    alt: 'Large polished driftwood root sculptures shaped into natural forms on stands inside a museum in Kerala',
    note: 'The museum is privately run. Opening days, ticket details and the rules for photography are set by the museum, so please confirm them before you plan the stop.',
    cta: 'Add the Driftwood Museum',
    message:
      'Hello SM Cabs & Tours, I would like to include the Bay Island Driftwood Museum in a Kottayam trip.',
  },
  {
    name: 'Poonjar Palace',
    location: 'Poonjar, in the eastern part of Kottayam district',
    text: 'Poonjar Palace was the seat of the Poonjar kingdom, and the building is about six hundred years old. It is built mostly of wood, in the old Kerala style, with granite and laterite in the lower parts, and it now holds a museum of the royal collection. Visitors see a palanquin, a treatment bed carved from a single piece of wood, chandeliers, palm-leaf engravings, jewel boxes, lamps, weapons and sculptures. A replica of the Madurai Meenakshi temple and a Sastha temple with rock-cut lamps stand near the palace.',
    image: '/images/poonjar-palace.webp',
    alt: 'Old Kerala palace of wood and laterite with a sloping tiled roof, carved pillars and a wide verandah',
    note: 'The palace is a protected heritage building with a museum. Visiting hours and ticket details are managed by the palace and the archaeology department, so please confirm them before you travel.',
    cta: 'Include Poonjar Palace',
    message:
      'Hello SM Cabs & Tours, I would like to include Poonjar Palace in a Kottayam trip.',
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
    title: 'Share Your Travel Details',
    text: 'Add your Hyderabad pickup area, your travel date and the number of passengers.',
  },
  {
    number: '02',
    title: 'Discuss Your Vehicle and Journey Requirements',
    text: 'Talk with our team about the vehicle category, the stops and the timing of the trip.',
  },
  {
    number: '03',
    title: 'Confirm Your Booking Directly with Our Team',
    text: 'Confirm the final details with SM Cabs & Tours. An enquiry is not a confirmed booking.',
  },
]

const faqs = [
  {
    q: 'How can I book a cab from Hyderabad to Kottayam?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way taxi to Kottayam?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Can I arrange a round-trip cab?',
    a: 'You can enquire about a round trip between Hyderabad and Kottayam. Add your return date, and our team will discuss the arrangement and the time needed in the area.',
  },
  {
    q: 'Can I visit Kumarakom from Kottayam by cab?',
    a: 'Yes. Kumarakom is near Kottayam town, so it can be part of a local sightseeing plan. Tell our team the places you want there, and the plan and the time needed can be discussed.',
  },
  {
    q: 'Can I enquire about Malarikkal sightseeing?',
    a: 'Yes. Malarikkal can be added to a local sightseeing enquiry. The water lilies are seasonal, so please ask about the bloom and the boat arrangements before you plan the stop.',
  },
  {
    q: 'Can I visit the temples and heritage attractions around Kottayam?',
    a: 'You can ask for the Thirunakkara Shree Mahadeva Temple, the Juma Masjid at Thazhathangady, the Bay Island Driftwood Museum and Poonjar Palace in the plan. Each place is separate, and the order and the time needed can be discussed with our team.',
  },
  {
    q: 'Can I choose my preferred vehicle?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
  },
  {
    q: 'Does submitting the enquiry form confirm my booking?',
    a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Kumbakonam Cab Service',
    text: 'Temple town travel enquiries to the Chola temples and the Kaveri delta.',
    image: '/images/kumbakonam-cab-hero-temple-town.webp',
    alt: 'Temple gopuram and temple tank in the Kumbakonam temple town at golden hour with palm trees',
    href: '/hyderabad-to-kumbakonam-cab',
  },
  {
    name: 'Hyderabad to Madurai Cab Service',
    text: 'Temple and heritage travel enquiries to Meenakshi Amman Temple and the city.',
    image: '/images/madurai-cab-hero-meenakshi-gopurams.webp',
    alt: 'Colourful gopuram of Meenakshi Amman Temple with the golden lotus tank in front at Madurai',
    href: '/hyderabad-to-madurai-cab',
  },
  {
    name: 'Hyderabad to Tiruvannamalai Cab Service',
    text: 'Temple and ashram travel enquiries to Arunachaleswarar Temple and the hill.',
    image: '/images/tiruvannamalai-cab-hero-arunachala-hill.webp',
    alt: 'Arunachaleswarar Temple gopuram beside the bare rocky Arunachala hill at golden hour',
    href: '/hyderabad-to-tiruvannamalai-cab',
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
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Kottayam cab.'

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
    destination: 'Kottayam, Kerala',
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
      document.getElementById(`hyd-ktm-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Kottayam, Kerala'}`,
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
        <label className="label" htmlFor="hyd-ktm-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-ktm-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-ktm-hero-pickup-error' : undefined}
        />
        {errorText('hyd-ktm-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-hero-destination">
          Destination
        </label>
        <input
          id="hyd-ktm-hero-destination"
          type="text"
          value="Kottayam, Kerala"
          readOnly
          className="field bg-mist text-slate"
        />
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-ktm-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-ktm-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-ktm-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-ktm-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-ktm-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-ktm-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-ktm-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-ktm-hero-passengers"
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

function KottayamEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Kottayam, Kerala',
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
    if (!form.drop.trim()) next.drop = 'Please keep Kottayam as the destination.'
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
      document.getElementById(`hyd-ktm-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Kottayam, Kerala'}`,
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
        <label className="label" htmlFor="hyd-ktm-name">
          Full Name
        </label>
        <input
          id="hyd-ktm-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-ktm-name-error' : undefined}
        />
        {errorText('hyd-ktm-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-ktm-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-ktm-mobile-error' : undefined}
        />
        {errorText('hyd-ktm-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-ktm-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-ktm-pickup-error' : undefined}
        />
        {errorText('hyd-ktm-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-drop">
          Destination
        </label>
        <input
          id="hyd-ktm-drop"
          type="text"
          value="Kottayam, Kerala"
          readOnly
          className="field bg-mist text-slate"
          aria-describedby="hyd-ktm-drop-hint"
        />
        <p id="hyd-ktm-drop-hint" className="mt-1.5 text-[12px] text-slate">
          Destination is fixed for this route.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-tripType">
          Journey Type
        </label>
        <select
          id="hyd-ktm-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-ktm-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-ktm-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-ktm-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-ktm-travelDate-error' : undefined}
        />
        {errorText('hyd-ktm-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-ktm-returnDate">
            Return Date
          </label>
          <input
            id="hyd-ktm-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-ktm-returnDate-error' : undefined}
          />
          {errorText('hyd-ktm-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-ktm-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-ktm-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className={inputClass('passengers')}
          aria-invalid={errors.passengers ? 'true' : undefined}
          aria-describedby={errors.passengers ? 'hyd-ktm-passengers-error' : undefined}
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('hyd-ktm-passengers-error', errors, 'passengers')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-ktm-vehicle">
          Vehicle Preference
        </label>
        <select
          id="hyd-ktm-vehicle"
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
        <label className="label" htmlFor="hyd-ktm-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-ktm-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, an early pickup, a Kumarakom stop, a houseboat plan or extra luggage."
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

export default function KottayamCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Country boat on the Kumarakom backwaters at sunrise with coconut palms and paddy fields in Kerala"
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
              <li className="text-white/85">Hyderabad to Kottayam</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Kottayam, Kerala
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Kottayam Cab Service
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Explore the scenic beauty and cultural attractions of Kottayam with SM Cabs &amp;
                Tours. Plan your journey from Hyderabad and enquire about convenient outstation cab
                and local sightseeing options.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a href="#enquiry" className="btn-primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Cab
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
                  Hyderabad to Kottayam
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
            'Hyderabad to Kottayam Route',
            'One-Way and Round Trip',
            'Backwater and Heritage Trips',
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
            <p className="section-label">Kottayam, Kerala</p>
            <h2 className="mt-3 display-title">
              Explore Kottayam – Kerala's Scenic and Cultural Destination
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Kottayam is a district town in central Kerala, between the Vembanad lake and the
                rubber and tea country of the eastern hills. The town is known for its waterways,
                and the backwaters of Kumarakom begin a short drive from the centre. Paddy fields
                below the water level, narrow canals and coconut palms shape the look of the place.
              </p>
              <p>
                The town also has a strong cultural side. It was an early centre of printing and
                publishing in Kerala, and it has old churches, temples and a mosque in its heritage
                streets. Thirunakkara Shree Mahadeva Temple stands in the middle of the town, the
                Juma Masjid at Thazhathangady sits on the bank of the Meenachil river, and the
                Poonjar Palace and its museum are in the eastern part of the district.
              </p>
              <p>
                Travellers come for different reasons. Some come for the backwaters and a houseboat
                day, some for the water lilies at Malarikkal in the monsoon, and some for the
                temples, the museum and the old streets. The district is compact, so a cab can link
                the town, Kumarakom and the nearby villages in one plan.
              </p>
              <p>
                A planned cab journey helps here. The sights are spread across the town and the
                villages, and local transport takes time. For families, couples and small groups,
                one cab can cover the arrival, the local sightseeing and the return trip. Our team
                arranges the cab travel only. Boat rides, museum tickets, temple timings and entry
                rules are managed by the operators and the institutions, so please confirm those
                details with them.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Kottayam cab enquiries',
                  'One-way and round-trip options',
                  'Kumarakom and backwater travel',
                  'Heritage and temple town visits',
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
                Kottayam is a long-distance destination from Hyderabad. Route, travel time and fare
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
              Enquire About a Kottayam Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Lane through a Kerala backwater village near Kottayam with coconut palms, paddy fields and a small canal"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Kottayam</p>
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
            <p className="section-label">Backwaters, Temples and Heritage</p>
            <h2 className="mt-3 display-title">Popular Places to Visit in Kottayam</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These places are in Kottayam town, in the nearby villages and in the district. Tell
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
              These are separate places in the district. Temple and mosque timings, museum hours and
              boat arrangements are managed by the institutions and the operators, and our team
              cannot guarantee entry or a time slot.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Kottayam sightseeing trip.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Kottayam Visit
            </a>
          </div>
        </div>
      </section>

      {/* Cab travel */}
      <section id="cab-travel" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-label">Private Cab Travel</p>
            <h2 className="mt-3 display-title">Hyderabad to Kottayam – Plan Your Journey</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Kottayam is a long-distance destination from Hyderabad. The journey crosses the
                Deccan, the Western Ghats and the Kerala plains, so travel planning makes a
                difference to the day.
              </p>
              <p>
                Pickup from your preferred Hyderabad location can be arranged, subject to
                confirmation. Tell us your street, colony or a nearby landmark so the pickup point
                can be agreed. Drop-off is at the place you choose in Kottayam, such as your hotel,
                your host or a landmark in the town.
              </p>
              <p>
                You can ask about a one-way journey or a round trip, and the plan is based on your
                schedule. Share your dates, the time you want to reach and the places you want to
                see. Meal breaks and stopovers can be agreed during booking.
              </p>
              <p>
                Route, travel time and fare depend on your pickup point, the traffic, the stops you
                plan and the vehicle. Please discuss your travel dates and the itinerary with our
                team, and confirm the details before you travel.
              </p>
            </div>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to discuss a Hyderabad to Kottayam cab travel plan.',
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
            <h2 className="mt-3 display-title">Choose Your Kottayam Travel Plan</h2>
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
            <h2 className="mt-3 display-title">Choose a Vehicle for Your Journey</h2>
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Kottayam trip.`,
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
                    'Hello SM Cabs & Tours, I would like to enquire about vehicles for a Hyderabad to Kottayam trip.',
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
            <h2 className="mt-3 display-title">How to Book Your Hyderabad to Kottayam Cab</h2>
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
            <h2 className="mt-3 display-title">Book Your Kottayam Cab</h2>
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
                Add the places you want, such as Kumarakom and the town.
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
              <KottayamEnquiryForm />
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
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Kottayam cab booking.',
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
          alt="Traditional Kerala houseboat with warm lamps on the backwaters at dusk with coconut palms"
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Kottayam Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Ready to Plan Your Kottayam Journey?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Contact SM Cabs &amp; Tours to discuss your Hyderabad to Kottayam cab requirements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={company.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-light">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book on WhatsApp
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
