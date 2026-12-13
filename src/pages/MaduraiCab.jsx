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

const heroImage = '/images/madurai-cab-hero-meenakshi-gopurams.webp'
const aboutImage = '/images/madurai-temple-pillared-corridor.webp'
const ctaImage = '/images/madurai-temple-skyline-dusk.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad to Madurai cab trip.',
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
  'Meenakshi Amman Temple',
  'Thirumalai Nayakkar Mahal',
  'Gandhi Memorial Museum',
  'Koodal Azhagar Temple',
]

const travelOptions = [
  {
    title: 'One-Way Cab',
    text: 'For travellers who need a single journey from Hyderabad to Madurai.',
    image: '/images/one-way-outstation-cab.webp',
    alt: 'White cab on an open highway during a one-way outstation journey',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a one-way cab from Hyderabad to Madurai.',
  },
  {
    title: 'Round-Trip Cab',
    text: 'For customers who need onward and return travel for the same temple visit.',
    image: '/images/round-trip-outstation-cab.webp',
    alt: 'Cab on a highway with fields on both sides on a return journey',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a round-trip cab between Hyderabad and Madurai.',
  },
  {
    title: 'Madurai Temple Pilgrimage',
    text: 'For families and devotees whose main plan is the Meenakshi Amman Temple and the city temples.',
    image: '/images/family-pilgrimage-travel.webp',
    alt: 'Family in traditional clothes walking towards a temple entrance',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Madurai temple pilgrimage trip from Hyderabad.',
  },
  {
    title: 'Customised Madurai Heritage and Sightseeing Trip',
    text: 'For travellers who want the palace, the museum and the temples added to the plan.',
    image: '/images/multi-city-outstation-travel.webp',
    alt: 'Cab on a long road through green countryside on a multi-stop journey',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a customised Madurai heritage and sightseeing trip from Hyderabad.',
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
    label: 'All Four Attractions in One Plan',
    text: 'Ask about the temple, the palace, the museum and the Vishnu temple.',
  },
  {
    label: 'Direct Team Communication',
    text: 'Discuss the timing and the fare on WhatsApp or by phone.',
  },
]

const attractions = [
  {
    name: 'Meenakshi Amman Temple',
    location: 'Temple city centre, near the Vaigai river',
    text: 'Meenakshi Amman Temple is the main pilgrimage attraction of Madurai. It is dedicated to Goddess Meenakshi, a form of Parvati, and to her consort Lord Sundareswarar, a form of Lord Shiva. The complex is a landmark of Dravidian architecture, with tall gopurams covered in brightly painted sculptures, long pillared halls and the Golden Lotus tank inside the walls. The temple sits at the centre of the old city, and the streets around it were laid out in rings that follow the temple walls.',
    image: '/images/meenakshi-amman-temple-gopuram.webp',
    alt: 'Colourful Meenakshi Amman Temple gopuram covered with painted sculptures of deities against a clear sky',
    note: 'This is an active temple with its own customs. Darshan timings, entry arrangements, dress rules and festival schedules are managed by the temple authorities, so please confirm those details with them.',
    cta: 'Enquire About the Temple Visit',
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a visit to Meenakshi Amman Temple in Madurai.',
  },
  {
    name: 'Thirumalai Nayakkar Mahal',
    location: 'Madurai city, close to the temple area',
    text: 'Thirumalai Nayakkar Mahal is a 17th-century palace built by King Thirumalai Nayak. Its best known hall is the Swarga Vilasam, where very tall pillars and wide arches carry a high decorated ceiling. The design combines Dravidian forms with other styles, and the palace is said to be only a part of the original building. Painted details, stone ribs and the courtyard make it one of the main heritage stops in the city.',
    image: '/images/thirumalai-nayakkar-mahal-pillars.webp',
    alt: 'Tall carved stone pillars and a decorated ceiling in the pillared hall of Thirumalai Nayakkar Mahal in Madurai',
    note: 'The palace is a protected monument. Visiting hours, entry arrangements and any light and sound show are managed by the authorities, so please check the current details before you plan the stop.',
    cta: 'Add the Palace',
    message:
      'Hello SM Cabs & Tours, I would like to include Thirumalai Nayakkar Mahal in a Madurai trip.',
  },
  {
    name: 'Gandhi Memorial Museum',
    location: 'Tamukkam, Madurai',
    text: 'The Gandhi Memorial Museum is housed in the old Tamukkam Palace, a building of the Nayak period. The museum records Mahatma Gandhi and the freedom movement through photographs, letters, books and objects from that period. Madurai has its own link with Gandhi, because the Meenakshi temple was opened to all worshippers here during the temple entry movement. The building and the grounds make the museum a quiet stop between the busy temple streets.',
    image: '/images/gandhi-memorial-museum-madurai.webp',
    alt: 'White arched palace building with a red tiled roof, green lawn and a thatched hut model at the Gandhi Memorial Museum in Madurai',
    note: 'Museum timings, entry arrangements and the display of any particular item are managed by the museum. Please check the current details with them before the visit.',
    cta: 'Include the Museum',
    message:
      'Hello SM Cabs & Tours, I would like to include the Gandhi Memorial Museum in a Madurai trip.',
  },
  {
    name: 'Koodal Azhagar Temple',
    location: 'Central Madurai',
    text: 'Koodal Azhagar Temple is a Vishnu temple in the centre of Madurai and one of the 108 Divya Desams, the holy abodes of Vishnu praised by the Alwars. The deity is worshipped here as Koodal Azhagar, with the goddess Madhuravalli as his consort. The temple is known for showing the Lord in three postures on three levels: seated, standing and reclining. Its eight-storeyed vimana and five-tiered gateway tower are part of its architectural interest.',
    image: '/images/koodal-azhagar-temple-madurai.webp',
    alt: 'Five-tiered painted gopuram of Koodal Azhagar Temple with a temple tank and brass lamps in front',
    note: 'This is an active temple. Timings, entry arrangements and any ritual are managed by the temple authorities. Please follow the temple customs and ask before you take photographs inside.',
    cta: 'Add Koodal Azhagar Temple',
    message:
      'Hello SM Cabs & Tours, I would like to include Koodal Azhagar Temple in a Madurai trip.',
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
    text: 'Share the passenger count, the luggage and the places you want to see.',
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
    q: 'How can I book a cab from Hyderabad to Madurai?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
  },
  {
    q: 'Can I book a one-way cab to Madurai?',
    a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
  },
  {
    q: 'Can I enquire about a round-trip taxi?',
    a: 'You can enquire about a round trip between Hyderabad and Madurai. Add your return date, and our team will discuss the arrangement and the time needed in the city.',
  },
  {
    q: 'What is Madurai famous for?',
    a: 'Madurai is famous for the Meenakshi Amman Temple and for its long history as a temple city. It is one of the oldest continuously settled cities in Tamil Nadu, and the old city is built in rings around the temple.',
  },
  {
    q: 'What are the main attractions in Madurai?',
    a: 'The places on this page are the Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, the Gandhi Memorial Museum and Koodal Azhagar Temple. They are separate places in the city, so each one needs its own time.',
  },
  {
    q: 'Can I visit Meenakshi Amman Temple and Thirumalai Nayakkar Mahal in one trip?',
    a: 'Yes. Both are in the city, so one trip can cover both. Tell our team your plan, and the order and the time needed can be discussed.',
  },
  {
    q: 'Can I include Koodal Azhagar Temple in my sightseeing plan?',
    a: 'Yes. The Koodal Azhagar Temple is in central Madurai and can be added to the plan. It is an active temple, so please check its timings with the temple authorities.',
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
    name: 'Hyderabad to Ooty Cab Service',
    text: 'Hill station travel enquiries to Ooty in the Nilgiris, Tamil Nadu.',
    image: '/images/ooty-cab-hero-tea-hills.webp',
    alt: 'Green tea gardens and hills at Ooty in the Nilgiris, Tamil Nadu',
    href: '/hyderabad-to-ooty-cab',
  },
  {
    name: 'Hyderabad to Kodaikanal Cab Service',
    text: 'Hill and lake travel enquiries to Kodaikanal in Tamil Nadu.',
    image: '/images/kodaikanal-cab-hero-lake-hills.webp',
    alt: 'Star-shaped lake with wooded hills around it at Kodaikanal',
    href: '/hyderabad-to-kodaikanal-cab',
  },
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Temple travel enquiries to the Tirumala hills in Andhra Pradesh.',
    image: '/images/tirupati-cab-hero-tirumala-hills.webp',
    alt: 'Temple gateway and hills at Tirumala near Tirupati',
    href: '/hyderabad-to-tirupati-cab',
  },
  {
    name: 'Hyderabad to Srikalahasti Cab Service',
    text: 'Temple travel enquiries to Srikalahasti in Andhra Pradesh.',
    image: '/images/srikalahasti-cab-hero-temple-gopuram.webp',
    alt: 'Temple tower and courtyard at Srikalahasti in Andhra Pradesh',
    href: '/hyderabad-to-srikalahasti-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about a Hyderabad to Madurai cab.'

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
    destination: 'Madurai, Tamil Nadu',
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
      document.getElementById(`hyd-mdu-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      `Pickup: ${form.pickup}`,
      `Drop: ${form.destination || 'Madurai, Tamil Nadu'}`,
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
        <label className="label" htmlFor="hyd-mdu-hero-pickup">
          Pickup
        </label>
        <input
          id="hyd-mdu-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-mdu-hero-pickup-error' : undefined}
        />
        {errorText('hyd-mdu-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-hero-destination">
          Destination
        </label>
        <input
          id="hyd-mdu-hero-destination"
          type="text"
          value="Madurai, Tamil Nadu"
          readOnly
          className="field bg-mist text-slate"
        />
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-hero-tripType">
          Journey Type
        </label>
        <select
          id="hyd-mdu-hero-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-mdu-hero-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-mdu-hero-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-hero-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-mdu-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-mdu-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-mdu-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-mdu-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-mdu-hero-passengers"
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

function MaduraiEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    drop: 'Madurai, Tamil Nadu',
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
    if (!form.drop.trim()) next.drop = 'Please keep Madurai as the destination.'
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
      document.getElementById(`hyd-mdu-${firstError}`)?.focus()
      return
    }

    const lines = [
      baseMessage,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Destination: ${form.drop || 'Madurai, Tamil Nadu'}`,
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
        <label className="label" htmlFor="hyd-mdu-name">
          Full Name
        </label>
        <input
          id="hyd-mdu-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-mdu-name-error' : undefined}
        />
        {errorText('hyd-mdu-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-mdu-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-mdu-mobile-error' : undefined}
        />
        {errorText('hyd-mdu-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-mdu-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-mdu-pickup-error' : undefined}
        />
        {errorText('hyd-mdu-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-drop">
          Destination
        </label>
        <input
          id="hyd-mdu-drop"
          type="text"
          value="Madurai, Tamil Nadu"
          readOnly
          className="field bg-mist text-slate"
          aria-describedby="hyd-mdu-drop-hint"
        />
        <p id="hyd-mdu-drop-hint" className="mt-1.5 text-[12px] text-slate">
          Destination is fixed for this route.
        </p>
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-tripType">
          Journey Type
        </label>
        <select
          id="hyd-mdu-tripType"
          value={form.tripType}
          onChange={update('tripType')}
          className={inputClass('tripType')}
          aria-invalid={errors.tripType ? 'true' : undefined}
          aria-describedby={errors.tripType ? 'hyd-mdu-tripType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-mdu-tripType-error', errors, 'tripType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-travelDate">
          Travel Date
        </label>
        <input
          id="hyd-mdu-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-mdu-travelDate-error' : undefined}
        />
        {errorText('hyd-mdu-travelDate-error', errors, 'travelDate')}
      </div>

      {form.tripType === 'Round Trip' && (
        <div>
          <label className="label" htmlFor="hyd-mdu-returnDate">
            Return Date
          </label>
          <input
            id="hyd-mdu-returnDate"
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? 'hyd-mdu-returnDate-error' : undefined}
          />
          {errorText('hyd-mdu-returnDate-error', errors, 'returnDate')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="hyd-mdu-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-mdu-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className={inputClass('passengers')}
          aria-invalid={errors.passengers ? 'true' : undefined}
          aria-describedby={errors.passengers ? 'hyd-mdu-passengers-error' : undefined}
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {errorText('hyd-mdu-passengers-error', errors, 'passengers')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-mdu-vehicle">
          Vehicle Category
        </label>
        <select
          id="hyd-mdu-vehicle"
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
                htmlFor={`hyd-mdu-sightseeing-${index}`}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-navy/15 bg-white px-3.5 py-3 text-[12.5px] leading-snug text-navy transition hover:border-blue/40"
              >
                <input
                  id={`hyd-mdu-sightseeing-${index}`}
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
            Select the places you want to include. They are separate stops in the city, so the final
            route and the time needed are confirmed by our team.
          </p>
        </fieldset>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-mdu-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-mdu-requirements"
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

export default function MaduraiCab() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Colourful gopuram of Meenakshi Amman Temple with the golden lotus tank in front at Madurai"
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
              <li className="text-white/85">Hyderabad to Madurai</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Madurai, Tamil Nadu
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[30px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad to Madurai Cab Service – Explore the Historic Temple City
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Discover the spiritual and cultural heritage of Madurai with SM Cabs &amp; Tours.
                Plan your journey from Hyderabad and explore its famous temples, historic palaces
                and museums.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad to Madurai cab trip.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Madurai Trip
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
                  Hyderabad to Madurai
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
            'Hyderabad to Madurai Route',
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
            <p className="section-label">Madurai, Tamil Nadu</p>
            <h2 className="mt-3 display-title">About Madurai, the Temple City</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Madurai is one of the historic cultural and religious destinations of Tamil Nadu. The
                city stands on the bank of the Vaigai river, and it is known as the temple city
                because the Meenakshi Amman Temple sits at its centre.
              </p>
              <p>
                The old city grew in rings around the temple, and the four main streets take their
                names from the temple towers. The temple is dedicated to Goddess Meenakshi and Lord
                Sundareswarar, and it is the reason most pilgrims come to Madurai. Its gopurams, its
                pillared halls and its water tank show the Dravidian style at full scale.
              </p>
              <p>
                Madurai is also a city of palaces and museums. Thirumalai Nayakkar Mahal records the
                rule of the Nayak kings, and the Gandhi Memorial Museum links the city with the
                freedom movement. The Koodal Azhagar Temple adds a Vaishnava stop to the same day.
                For pilgrims, families and heritage enthusiasts, the city offers the temple, the
                palace and the museum within a short distance.
              </p>
              <p>
                Our team arranges the cab travel only. Temple timings, darshan arrangements, museum
                hours and entry rules are managed by the temple and museum authorities, so please
                confirm those details with them.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad to Madurai cab enquiries',
                  'One-way and round-trip options',
                  'Family and devotee group travel',
                  'Temple and heritage travel planning',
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
                Madurai is a long-distance destination from Hyderabad. Route, travel time and fare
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
              Enquire About a Madurai Trip
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Long pillared corridor with carved columns, painted ceiling and brass lamps inside a Madurai temple"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Route</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad to Madurai</p>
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
            <p className="section-label">Temples, Palace and Museum</p>
            <h2 className="mt-3 display-title">Madurai Sightseeing Attractions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These four places sit in different parts of Madurai. The temple is in the old city
              centre, and the palace and the museum are a short drive away. Tell our team which ones
              you want, and the order and the time needed can be discussed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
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
              These are separate places in the city. Temple timings, darshan arrangements, museum
              hours and entry rules are managed by the temple and museum authorities, and our team
              cannot guarantee entry or a time slot.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Madurai temple and heritage trip.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Madurai Visit
            </a>
          </div>
        </div>
      </section>

      {/* Cab travel */}
      <section id="cab-travel" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="section-label">Private Cab Travel</p>
            <h2 className="mt-3 display-title">Hyderabad to Madurai Cab Travel</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Madurai is a long-distance destination from Hyderabad. The journey crosses a large
                part of the Deccan and enters Tamil Nadu, so travel planning makes a difference to
                the day.
              </p>
              <p>
                Share your pickup area, your travel dates and the number of passengers, and our team
                will discuss the plan with you. Pickup from your preferred Hyderabad location is
                arranged subject to confirmation. Tell us your street, colony or a nearby landmark so
                the pickup point can be agreed.
              </p>
              <p>
                You can also ask about one-way and round-trip options, choose a vehicle category that
                fits your group and include all four attractions in the plan. If you want a night
                halt on the way, discuss the stop with our team before you decide.
              </p>
              <p>
                Route, travel time and fare depend on your pickup point, the traffic, the stops you
                plan and the vehicle. Please discuss your preferred travel dates, the itinerary and
                the sights with our team, and confirm the details before you travel.
              </p>
            </div>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to discuss a Hyderabad to Madurai cab travel plan.',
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
            <h2 className="mt-3 display-title">Madurai Trip Options</h2>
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad to Madurai trip.`,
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
            <h2 className="mt-3 display-title">Hyderabad to Madurai Enquiry Form</h2>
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
                Select the temple, the palace and the museum for your plan.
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
              <MaduraiEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad to Madurai Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about this route? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad to Madurai cab booking.',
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
          alt="Madurai temple gopuram towers lit at dusk with palm trees and rooftops in front"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad to Madurai Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Planning Your Madurai Temple Visit?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Enquire about your Hyderabad to Madurai cab journey with SM Cabs &amp; Tours.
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
