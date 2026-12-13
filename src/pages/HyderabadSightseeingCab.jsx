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

const heroImage = '/images/hyderabad-sightseeing-cab-hero-city.webp'
const aboutImage = '/images/charminar-hyderabad.webp'
const ctaImage = '/images/hyderabad-sightseeing-cab-hero-city.webp'

const whatsappNow = waLink(
  'Hello SM Cabs & Tours, I would like to chat about a Hyderabad local sightseeing cab.',
)

const heroHighlights = [
  'Local Sightseeing and City Tours',
  'Temple and Heritage Visits',
  'Family and Group Outings',
  'Custom Pickup and Drop Requests',
]

const tourTypes = [
  'Local Sightseeing',
  'Temple Tour',
  'Heritage Tour',
  'Family Trip',
  'Entertainment Tour',
  'Custom Tour',
]
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']
const passengerOptions = [
  '1 passenger',
  '2 passengers',
  '3 to 4 passengers',
  '5 to 6 passengers',
  '7 to 12 passengers',
  'More than 12 passengers',
]

const categories = [
  {
    title: 'Heritage and Historical Places',
    filter: 'Heritage & Historical',
    text: 'Charminar, Golconda Fort, Chowmahalla Palace and Salar Jung Museum sit close to each other in the old city and the fort area, so they are often planned together.',
  },
  {
    title: 'Temple and Spiritual Destinations',
    filter: 'Temple & Spiritual',
    text: 'Yadagirigutta, Swarnagiri, Surendrapuri, Chilkur Balaji Temple, Statue of Equality and Birla Mandir are spread across the city and the wider region. Each one needs its own travel time.',
  },
  {
    title: 'Parks and Family Attractions',
    filter: 'Parks & Family',
    text: 'Lumbini Park and NTR Gardens are beside Hussain Sagar in the city, while Wonderla is outside the city and needs a longer visit.',
  },
  {
    title: 'Entertainment and Special Attractions',
    filter: 'Entertainment & Special',
    text: 'Ramoji Film City and the Shanthivanam / Nandanavanam forest parks lie on the eastern side of Hyderabad, away from the city centre.',
  },
]

const attractions = [
  {
    name: 'Yadagirigutta',
    area: 'Yadadri Bhuvanagiri district, outside the city',
    category: 'Temple & Spiritual',
    text: 'A well-known pilgrimage destination near Hyderabad, also called Yadadri, with the Sri Lakshmi Narasimha Swamy temple on a hill. It is outside the city and needs a planned half-day or full-day journey.',
    image: '/images/yadagirigutta-temple-destination.webp',
    alt: 'Sri Lakshmi Narasimha Swamy temple on the hill at Yadagirigutta near Hyderabad',
  },
  {
    name: 'Swarnagiri',
    area: 'Manepally Hills, Bhuvanagiri',
    category: 'Temple & Spiritual',
    text: 'A Venkateswara Swamy temple on Manepally Hills near Bhuvanagiri, east of Hyderabad. It is a separate spiritual destination outside the city, and the travel must be added to your plan.',
    image: '/images/swarnagiri-venkateswara-temple.webp',
    alt: 'Temple tower on a rocky hill at Swarnagiri in Bhuvanagiri, Telangana',
  },
  {
    name: 'Surendrapuri',
    area: 'Near Yadagirigutta, Yadadri district',
    category: 'Temple & Spiritual',
    text: 'A mythological theme park with large sculptures and displays from Indian epics and puranas, close to Yadagirigutta. It is often paired with a Yadadri temple visit on the same journey.',
    image: '/images/surendrapuri-yadagirigutta.webp',
    alt: 'Sculptures and displays at Surendrapuri near Yadagirigutta in Telangana',
  },
  {
    name: 'Charminar',
    area: 'Old City, Hyderabad',
    category: 'Heritage & Historical',
    text: 'The four-minaret monument at the heart of the old city, built in the Qutb Shahi period. It is the best known symbol of Hyderabad, with the Laad Bazaar around it.',
    image: '/images/charminar-hyderabad.webp',
    alt: 'Charminar monument with its four minarets in the old city of Hyderabad',
  },
  {
    name: 'Golconda Fort',
    area: 'Golconda, western Hyderabad',
    category: 'Heritage & Historical',
    text: 'A large hill fort with stone ramparts, gateways and old water systems. The fort is linked to the Qutb Shahi rulers and to the diamond trade of the region, and the climb inside takes time.',
    image: '/images/golconda-fort-hyderabad.webp',
    alt: 'Stone ramparts and gateway of Golconda Fort in Hyderabad',
  },
  {
    name: 'Chowmahalla Palace',
    area: 'Khilwat, old city',
    category: 'Heritage & Historical',
    text: 'The palace complex of the Nizams, with courtyards, arches and a clock tower. It is close to Charminar and is usually visited on the same city route.',
    image: '/images/chowmahalla-palace-hyderabad.webp',
    alt: 'White palace courtyard with arches and a fountain at Chowmahalla Palace in Hyderabad',
  },
  {
    name: 'Salar Jung Museum',
    area: 'Darulshifa, Hyderabad',
    category: 'Heritage & Historical',
    text: 'A museum with a large collection of art, textiles, manuscripts and objects from India and other countries. It is a short drive from Charminar and is mostly an indoor stop.',
    image: '/images/salar-jung-museum-hyderabad.webp',
    alt: 'Museum building with a columned white facade in Hyderabad',
  },
  {
    name: 'Lumbini Park',
    area: 'Beside Hussain Sagar, Hyderabad',
    category: 'Parks & Family',
    text: 'A city park beside Hussain Sagar lake with lawns, a fountain show and a boat jetty. It is a common evening stop for families, and the lake side is busy on weekends.',
    image: '/images/lumbini-park-hyderabad.webp',
    alt: 'Lawns, palms and a walking path at Lumbini Park beside Hussain Sagar in Hyderabad',
  },
  {
    name: 'NTR Gardens',
    area: 'Beside Hussain Sagar, Hyderabad',
    category: 'Parks & Family',
    text: 'Landscaped gardens beside Hussain Sagar with walking paths, lawns and play areas. They sit close to Lumbini Park, so both can be planned one after the other.',
    image: '/images/ntr-gardens-hyderabad.webp',
    alt: 'Landscaped lawns and pathways at NTR Gardens in Hyderabad',
  },
  {
    name: 'Chilkur Balaji Temple',
    area: 'Chilkur, western outskirts of Hyderabad',
    category: 'Temple & Spiritual',
    text: 'A well-known Balaji temple on the city outskirts, popular with devotees who come for vows. It is outside the main city area and is usually combined with a drive towards Moinabad.',
    image: '/images/chilkur-balaji-temple-hyderabad.webp',
    alt: 'Balaji temple tower with a temple tank in front at Chilkur near Hyderabad',
  },
  {
    name: 'Ramoji Film City',
    area: 'Abdullapurmet, eastern Hyderabad',
    category: 'Entertainment & Special',
    text: 'A large film studio and entertainment complex with sets, gardens and studio tours. It is outside the city and needs a full day, and the park manages its own entry tickets.',
    image: '/images/ramoji-film-city-hyderabad.webp',
    alt: 'Film sets, gardens and a fountain at a large film studio complex near Hyderabad',
  },
  {
    name: 'Shanthivanam / Nandanavanam',
    area: 'Medipally and Narapally, eastern outskirts',
    category: 'Entertainment & Special',
    text: 'Urban forest parks developed by the forest department on the eastern side of Hyderabad, with walking tracks, tree cover and play areas. Both parks are outside the main city area.',
    image: '/images/shanthivanam-nandanavanam-park.webp',
    alt: 'Forest park with tall trees and a walking track on the eastern outskirts of Hyderabad',
  },
  {
    name: 'Wonderla',
    area: 'Mallapur, near Hyderabad',
    category: 'Parks & Family',
    text: 'An amusement park with rides and water attractions on the city outskirts. Entry tickets, ride rules and timings are managed by the park, and a visit needs most of a day.',
    image: '/images/wonderla-hyderabad-park.webp',
    alt: 'Amusement park with colourful water slides and a ferris wheel near Hyderabad',
  },
  {
    name: 'Statue of Equality',
    area: 'Muchintal, near Shamshabad',
    category: 'Temple & Spiritual',
    text: 'A tall statue of the philosopher Ramanuja at Muchintal, with gardens and displays around it. It is outside the city on the airport side, so the drive must be planned.',
    image: '/images/statue-of-equality-muchintal.webp',
    alt: 'Tall golden statue of a seated saint on a stone pedestal at Muchintal near Hyderabad',
  },
  {
    name: 'Birla Mandir',
    area: 'Naubat Pahad, central Hyderabad',
    category: 'Temple & Spiritual',
    text: 'A white marble temple on a hill in the middle of the city, dedicated to Venkateswara. It is a common stop on city tours, with a view over the city and Hussain Sagar.',
    image: '/images/birla-mandir-hyderabad.webp',
    alt: 'White marble temple on a hill in central Hyderabad',
  },
]

const tourCategories = [
  {
    title: 'Hyderabad City Sightseeing',
    text: 'For visitors interested in exploring Charminar, Golconda Fort, Chowmahalla Palace, Salar Jung Museum and other city landmarks.',
    image: '/images/charminar-hyderabad.webp',
    alt: 'Charminar monument in the old city of Hyderabad',
    icon: MapPin,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a Hyderabad city sightseeing cab.',
  },
  {
    title: 'Hyderabad Temple Tour',
    text: 'For customers planning visits to Birla Mandir, Chilkur Balaji Temple, Yadagirigutta, Swarnagiri and other spiritual destinations.',
    image: '/images/birla-mandir-hyderabad.webp',
    alt: 'White marble temple on a hill in Hyderabad',
    icon: Camera,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a temple tour around Hyderabad.',
  },
  {
    title: 'Hyderabad Family Tour',
    text: 'For families interested in Lumbini Park, NTR Gardens, Wonderla and other recreational destinations.',
    image: '/images/lumbini-park-hyderabad.webp',
    alt: 'Lawns and walking paths at Lumbini Park beside Hussain Sagar',
    icon: Users,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a family sightseeing cab in Hyderabad.',
  },
  {
    title: 'Hyderabad Heritage Tour',
    text: 'For travellers interested in Charminar, Golconda Fort, Chowmahalla Palace and Salar Jung Museum.',
    image: '/images/golconda-fort-hyderabad.webp',
    alt: 'Stone ramparts of Golconda Fort in Hyderabad',
    icon: Compass,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about a heritage tour in Hyderabad.',
  },
  {
    title: 'Hyderabad Entertainment Tour',
    text: 'For visitors interested in Ramoji Film City and Wonderla.',
    image: '/images/ramoji-film-city-hyderabad.webp',
    alt: 'Film sets and gardens at a large studio complex near Hyderabad',
    icon: RouteIcon,
    message:
      'Hello SM Cabs & Tours, I would like to enquire about an entertainment trip to Ramoji Film City or Wonderla.',
  },
  {
    title: 'Customised Hyderabad Sightseeing',
    text: 'For travellers who want to select their own destinations and preferred stops.',
    image: '/images/ntr-gardens-hyderabad.webp',
    alt: 'Landscaped gardens beside Hussain Sagar in Hyderabad',
    icon: Car,
    message:
      'Hello SM Cabs & Tours, I would like to discuss a customised Hyderabad sightseeing plan.',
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

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact category for a small group and light luggage.',
    use: 'Good for a single traveller or a couple on a city tour.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    text: 'A comfortable category for a couple, a small family or a business trip.',
    use: 'Good for a city sightseeing day with light luggage.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    text: 'More room for passengers and luggage on a long day of travel.',
    use: 'Good for families with extra bags.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    text: 'A roomy category for family and group enquiries.',
    use: 'Good for a family outing with children and elders.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    text: 'A larger vehicle option for group travel enquiries.',
    use: 'Good for a group city tour with many bags.',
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
    title: 'Easy WhatsApp Enquiries',
    text: 'Send your journey details in one message and keep the whole conversation in one place.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Category Enquiries',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for your group.',
  },
  {
    icon: MapPin,
    title: 'Local Sightseeing Travel Enquiries',
    text: 'Share the city places you want to see so the route and the time can be discussed.',
  },
  {
    icon: Camera,
    title: 'Temple and Heritage Tour Planning',
    text: 'Tell our team which temples and heritage sites interest you, and the stops can be planned.',
  },
  {
    icon: Users,
    title: 'Family and Group Travel Enquiries',
    text: 'Share the passenger count and the luggage details so the right category can be discussed.',
  },
  {
    icon: RouteIcon,
    title: 'Custom Pickup and Drop Requests',
    text: 'Give a home, hotel or airport address in Hyderabad so the pickup point can be planned.',
  },
  {
    icon: Clock,
    title: 'Flexible Destination Selection',
    text: 'Choose the places you want from the list, and the plan can be built around your day.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Select Your Destinations',
    text: 'Choose the places you want to visit from the sightseeing list.',
  },
  {
    number: '02',
    title: 'Share Your Requirements',
    text: 'Enter your pickup location, travel date and the passenger details.',
  },
  {
    number: '03',
    title: 'Confirm Travel Options',
    text: 'Discuss the route planning, the vehicle options and the pricing with our team.',
  },
  {
    number: '04',
    title: 'Finalise Your Booking',
    text: 'Proceed after the team confirms the arrangements with you.',
  },
]

const faqs = [
  {
    q: 'How can I book a Hyderabad sightseeing cab?',
    a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup location, travel date, passenger count and the places you want to visit. Our team replies with the available options.',
  },
  {
    q: 'Can I customise my Hyderabad sightseeing itinerary?',
    a: 'Yes. Select the places you want in the form and add any stops in the additional requirements field. Our team will discuss the route and the time needed for your plan.',
  },
  {
    q: 'Can I visit Charminar and Golconda Fort in one trip?',
    a: 'You can add both places. They are in different parts of the city, so the route and the time at each stop are planned with our team before the trip.',
  },
  {
    q: 'Can I book a temple tour around Hyderabad?',
    a: 'Yes. Birla Mandir and Chilkur Balaji Temple are in and near the city, while Yadagirigutta, Swarnagiri and Surendrapuri need extra travel. Add the temples you want and the team will plan the route.',
  },
  {
    q: 'Can I include Yadagirigutta in my sightseeing plan?',
    a: 'You can include Yadagirigutta, which is also called Yadadri. It is outside Hyderabad and needs a planned half-day or full-day journey, so the travel time is confirmed with our team.',
  },
  {
    q: 'Can I visit Ramoji Film City by cab?',
    a: 'You can book a cab to Ramoji Film City. The park is outside the city and the visit takes most of a day. Entry tickets, timings and studio tour rules are managed by the park.',
  },
  {
    q: 'Can I enquire about a family trip to Wonderla?',
    a: 'Yes. Add Wonderla to your places to visit and share the passenger count. Entry tickets, ride rules and timings are managed by the park, and our team will confirm the cab arrangement.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your date are confirmed by our team during the enquiry.',
  },
  {
    q: 'How can I confirm the cab fare?',
    a: `Share your pickup location, travel date, passenger count, tour type and the places you want to visit. Our team can give a quote after checking your requirements, or call ${company.phoneDisplay}.`,
  },
  {
    q: 'How can I contact SM Cabs & Tours?',
    a: `Call ${company.phoneDisplay} or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.`,
  },
]

const relatedRoutes = [
  {
    name: 'Hyderabad to Yadagirigutta Cab Service',
    text: 'Temple travel enquiries to Yadadri, north of Hyderabad.',
    image: '/images/yadagirigutta-cab-hero-yadadri-temple.webp',
    alt: 'Yadadri temple on the hill at Yadagirigutta in Telangana',
    href: '/hyderabad-to-yadagirigutta-cab',
  },
  {
    name: 'Hyderabad to Medaram Cab Service',
    text: 'Jatara and shrine travel enquiries to Medaram in the forest region.',
    image: '/images/medaram-cab-hero-jatara-shrine-ground.webp',
    alt: 'Shrine ground and forest around Medaram in Telangana',
    href: '/hyderabad-to-medaram-cab',
  },
  {
    name: 'Hyderabad to Srisailam Cab Service',
    text: 'Temple and dam travel enquiries to Srisailam in the Nallamala forest.',
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    alt: 'Temple above the Krishna river near Srisailam in Andhra Pradesh',
    href: '/hyderabad-to-srisailam-cab',
  },
  {
    name: 'Hyderabad to Tirupati Cab Service',
    text: 'Temple travel enquiries to Tirupati and the Tirumala hills.',
    image: '/images/tirupati-cab-hero-tirumala-hills.webp',
    alt: 'Tirumala hills and temple town at Tirupati in Andhra Pradesh',
    href: '/hyderabad-to-tirupati-cab',
  },
]

const baseMessage =
  'Hello SM Cabs & Tours,\n\nI would like to enquire about Hyderabad local sightseeing.'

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
    travelDate: '',
    passengers: '',
    tourType: '',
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
    if (!form.tourType) next.tourType = 'Please choose a tour type.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`hyd-stg-hero-${firstError}`)?.focus()
      return
    }

    const lines = [
      `Pickup location: ${form.pickup}`,
      `Travel date: ${form.travelDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      `Tour type: ${form.tourType}`,
    ].filter((line) => Boolean(line))

    const message = `${baseMessage}\n\n${lines.join('\n')}\n\nPlease share suitable vehicle options and sightseeing arrangements.`

    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-stg-hero-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-stg-hero-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-stg-hero-pickup-error' : undefined}
        />
        {errorText('hyd-stg-hero-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-hero-travelDate">
          Sightseeing Date
        </label>
        <input
          id="hyd-stg-hero-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-stg-hero-travelDate-error' : undefined}
        />
        {errorText('hyd-stg-hero-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-hero-passengers">
          Passengers
        </label>
        <select
          id="hyd-stg-hero-passengers"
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
        <label className="label" htmlFor="hyd-stg-hero-tourType">
          Tour Type
        </label>
        <select
          id="hyd-stg-hero-tourType"
          value={form.tourType}
          onChange={update('tourType')}
          className={inputClass('tourType')}
          aria-invalid={errors.tourType ? 'true' : undefined}
          aria-describedby={errors.tourType ? 'hyd-stg-hero-tourType-error' : undefined}
        >
          <option value="">Select tour type</option>
          {tourTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-stg-hero-tourType-error', errors, 'tourType')}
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

function SightseeingEnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    travelDate: '',
    passengers: '',
    tourType: '',
    vehicle: '',
    visits: [],
    requirements: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setStatus('')
  }

  const toggleVisit = (place) => {
    setForm((prev) => ({
      ...prev,
      visits: prev.visits.includes(place)
        ? prev.visits.filter((item) => item !== place)
        : [...prev.visits, place],
    }))
    setStatus('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[6-9][0-9]{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (!form.tourType) next.tourType = 'Please choose a tour type.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`hyd-stg-${firstError}`)?.focus()
      return
    }

    const lines = [
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Travel Date: ${form.travelDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      `Tour Type: ${form.tourType}`,
      form.vehicle && `Vehicle Preference: ${form.vehicle}`,
      form.visits.length > 0 && `Places to Visit: ${form.visits.join(', ')}`,
      form.requirements && `Additional Requirements: ${form.requirements}`,
    ].filter((line) => Boolean(line))

    const message = `${baseMessage}\n\n${lines.join('\n')}\n\nPlease share suitable vehicle options and sightseeing arrangements.`

    window.open(waLink(message), '_blank', 'noopener,noreferrer')
    setStatus('Your enquiry is ready. Continue on WhatsApp to contact SM Cabs & Tours.')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="hyd-stg-name">
          Full Name
        </label>
        <input
          id="hyd-stg-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'hyd-stg-name-error' : undefined}
        />
        {errorText('hyd-stg-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-mobile">
          Mobile Number
        </label>
        <input
          id="hyd-stg-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'hyd-stg-mobile-error' : undefined}
        />
        {errorText('hyd-stg-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-pickup">
          Pickup Location
        </label>
        <input
          id="hyd-stg-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'hyd-stg-pickup-error' : undefined}
        />
        {errorText('hyd-stg-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-travelDate">
          Preferred Travel Date
        </label>
        <input
          id="hyd-stg-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'hyd-stg-travelDate-error' : undefined}
        />
        {errorText('hyd-stg-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-passengers">
          Number of Passengers
        </label>
        <select
          id="hyd-stg-passengers"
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
        <label className="label" htmlFor="hyd-stg-tourType">
          Tour Type
        </label>
        <select
          id="hyd-stg-tourType"
          value={form.tourType}
          onChange={update('tourType')}
          className={inputClass('tourType')}
          aria-invalid={errors.tourType ? 'true' : undefined}
          aria-describedby={errors.tourType ? 'hyd-stg-tourType-error' : undefined}
        >
          <option value="">Select tour type</option>
          {tourTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('hyd-stg-tourType-error', errors, 'tourType')}
      </div>

      <div>
        <label className="label" htmlFor="hyd-stg-vehicle">
          Preferred Vehicle Category
        </label>
        <select
          id="hyd-stg-vehicle"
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
          <legend className="label">Places to Visit</legend>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((place) => (
              <label
                key={place.name}
                className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-[13px] font-medium text-navy transition hover:border-blue/40"
              >
                <input
                  type="checkbox"
                  name="placesToVisit"
                  value={place.name}
                  checked={form.visits.includes(place.name)}
                  onChange={() => toggleVisit(place.name)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-navy/30 accent-[#0A53C2]"
                />
                {place.name}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-2 text-[12px] leading-relaxed text-slate">
          Select more than one place for a combined trip. The places are spread across the city and
          the wider region, so the route and the time are confirmed by our team.
        </p>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="hyd-stg-requirements">
          Additional Requirements
        </label>
        <textarea
          id="hyd-stg-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, a hotel pickup, a lunch stop, a child in the group or a return time."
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

export default function HyderabadSightseeingCab() {
  const [filter, setFilter] = useState('All')
  const visibleAttractions =
    filter === 'All' ? attractions : attractions.filter((place) => place.category === filter)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Charminar and the Hyderabad skyline at sunrise"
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
              <li className="text-white/85">Hyderabad Sightseeing</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Telangana Local Sightseeing
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[44px] lg:text-[48px]"
                style={{ animationDelay: '130ms' }}
              >
                Hyderabad Sightseeing Cab Service – Explore Hyderabad with Local Cabs
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Discover Hyderabad’s famous temples, historic monuments, gardens and family
                attractions with SM Cabs &amp; Tours. Enquire about local sightseeing cabs, family
                trips and customised city tour arrangements.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs & Tours, I would like to plan a Hyderabad local sightseeing tour.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Hyderabad Tour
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
                  Quick Sightseeing Enquiry
                </p>
                <h2 className="mt-2 font-display text-lg font-extrabold text-navy sm:text-xl">
                  Hyderabad Local Sightseeing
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
            'Hyderabad City Tours',
            'Temple and Heritage Stops',
            'Family and Group Travel',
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
            <p className="section-label">About Hyderabad Sightseeing</p>
            <h2 className="mt-3 display-title">Explore Hyderabad with SM Cabs &amp; Tours</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Hyderabad is known for its rich history, iconic monuments, spiritual destinations,
                gardens and modern entertainment attractions. From the historic Charminar and Golconda
                Fort to popular temples, lakes and family destinations, the city offers a wide variety
                of places to explore.
              </p>
              <p>
                SM Cabs &amp; Tours helps visitors and residents enquire about local sightseeing
                travel, temple visits, family outings and customised city journeys. Share the places
                you want to see and the date you have in mind, and the team will discuss a suitable
                plan.
              </p>
              <p>
                Some places sit in the middle of the city, and others are outside it. Yadagirigutta,
                Swarnagiri, Surendrapuri, Ramoji Film City and the Statue of Equality need extra
                travel time, so these are planned as separate journeys.
              </p>
              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {[
                  'Hyderabad local sightseeing enquiries',
                  'Temple visit travel',
                  'Family sightseeing trips',
                  'Heritage and historical tours',
                  'Custom pickup and drop arrangements',
                  'WhatsApp booking enquiries',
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
                  href="/local-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  local cab services
                </a>
                , the{' '}
                <a
                  href="/hyderabad-to-yadagirigutta-cab"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  Hyderabad to Yadagirigutta route
                </a>{' '}
                and our{' '}
                <a
                  href="/airport-cab-services-hyderabad"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  airport cab services
                </a>
                .
              </p>
              <p className="text-[13px] leading-relaxed text-slate">
                Fares and schedules depend on your pickup point, the places you choose and the
                vehicle. Attraction tickets, guides and darshan arrangements are separate, and the
                team will confirm what is possible for your date.
              </p>
            </div>

            <a
              href={waLink(baseMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About a City Tour
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Charminar monument in the old city of Hyderabad"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Area</p>
                <p className="mt-1 text-sm font-semibold text-navy">Hyderabad and nearby</p>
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
            <p className="section-label">Places to Visit</p>
            <h2 className="mt-3 display-title">15 Popular Places to Visit in and Around Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Some of these places are in the city, and some are in the wider region. Use the filter
              to see the heritage, temple, family and entertainment options, then ask our team about
              a route for your date.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {['All', ...categories.map((item) => item.filter)].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                  filter === item
                    ? 'border-navy bg-navy text-white'
                    : 'border-navy/15 bg-white text-navy hover:border-blue/50 hover:text-blue'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleAttractions.map((place, index) => (
              <Reveal key={place.name} delay={index * 30}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={place.image}
                      alt={place.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-blue">
                      {place.area}
                    </p>
                    <h3 className="mt-1.5 font-display text-[15.5px] font-bold leading-snug text-navy">
                      {place.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{place.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs & Tours, I would like to enquire about a visit to ${place.name} on a Hyderabad sightseeing trip.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 self-start text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire About Visit
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate">
              Admission tickets, rides, guided tours, darshan arrangements and special access are not
              included in the cab service. Each site follows its own entry rules and timings, so please
              check them with our team before your visit.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I would like to enquire about a Hyderabad sightseeing plan with multiple stops.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Plan a Sightseeing Trip
            </a>
          </div>
        </div>
      </section>

      {/* Tour categories */}
      <section id="tour-categories" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Sightseeing Tour Categories</p>
            <h2 className="mt-3 display-title">Choose a Hyderabad Tour Type</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the option that fits your day. Each card starts a WhatsApp enquiry, and our team
              replies with the travel options. No package price is fixed on this page.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tourCategories.map((item, index) => (
              <Reveal key={item.title} delay={index * 40}>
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

      {/* Collections */}
      <section id="collections" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Suggested Collections</p>
            <h2 className="mt-3 display-title">Plan by Place Type</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These groups help you pick the stops that fit your day. Select the ones you want in
              your enquiry, and our team will build the route.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {categories.map((group, index) => (
              <Reveal key={group.title} delay={index * 50}>
                <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{group.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate">{group.text}</p>
                  <ul className="mt-4 grid gap-2 text-[13px] text-navy">
                    {attractions
                      .filter((place) => place.category === group.filter)
                      .map((place) => (
                        <li key={place.name} className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                          {place.name}
                        </li>
                      ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-orange/30 bg-orange/5 p-4 text-[12.5px] leading-relaxed text-navy">
            These destinations are spread across different areas of the city and the wider region. All
            of them cannot be visited in one day. Please discuss your preferred stops and schedule
            with our team before booking.
          </p>
        </div>
      </section>

      {/* Pickup locations */}
      <section id="pickup-locations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Pickup in Hyderabad</p>
            <h2 className="mt-3 display-title">Hyderabad Pickup Locations</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are common areas that travellers ask about. Tell us your street, your hotel name
              or a nearby landmark so the pickup point can be discussed.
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
            You can enter a custom pickup location in the enquiry form. The exact pickup point and the
            pickup arrangements must be confirmed during the enquiry. This list is not a list of
            confirmed pickup points.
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
              available for your date.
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
                        `Hello SM Cabs & Tours, I would like to enquire about the ${vehicle.name} for a Hyderabad sightseeing trip.`,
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
            <h2 className="mt-3 display-title">Why Choose SM Cabs &amp; Tours for a City Tour?</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your plan with our team. We discuss the details before you decide.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 40}>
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
            <h2 className="mt-3 display-title">Book Your City Tour in Four Steps</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A booking is confirmed only after SM Cabs &amp; Tours verifies and accepts the
              enquiry.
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
            <h2 className="mt-3 display-title">Hyderabad Sightseeing Enquiry Form</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your travel details and send the enquiry on WhatsApp. Our team replies with
              suitable vehicle options and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your hotel, home or airport pickup point in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose a travel date for your sightseeing day.
              </li>
              <li className="flex items-start gap-2.5">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Select the places you want, and add any extra stop in the notes.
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
              <SightseeingEnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Hyderabad Sightseeing Cab – FAQs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about a city tour? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs & Tours, I have a question about a Hyderabad sightseeing cab booking.',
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
            <p className="section-label">Related Destinations</p>
            <h2 className="mt-3 display-title">Explore More Temple and Outstation Cabs</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Planning a journey outside the city? Explore these cab services with SM Cabs &amp;
              Tours.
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
              href="/local-cab-services-hyderabad"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Local cab services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Charminar and the Hyderabad skyline at sunrise"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Hyderabad City Tour</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Explore Hyderabad with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Planning a city tour, temple visit or family outing? Share your preferred destinations
              with SM Cabs &amp; Tours and enquire about suitable local sightseeing cab options.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now: {company.phoneDisplay}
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
