import { useState } from 'react'
import { ArrowRight, ChevronRight, MapPin, MessageCircle, Phone, Plus } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import ReturnRouteGroup from '../components/ReturnRouteGroup.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { inr, startingFareNote, routeFares } from '../data/routeFares.js'

const heroImage = '/images/destinations-hero-south-india.webp'
const ctaImage = '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp'

const categories = [
  {
    title: 'Pilgrimage Destinations',
    text: 'Temple towns and sacred places across South India.',
    image: '/images/srikalahasti-temple-tour.webp',
    alt: 'South Indian temple entrance with a tall white gopuram and lamp pillars',
    href: '#tirupati',
  },
  {
    title: 'Hill Stations',
    text: 'Green valleys, plantations and cool hill views.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in a South Indian valley',
    href: '#araku-valley',
  },
  {
    title: 'Beaches & Coastal Trips',
    text: 'Quiet beaches and coastal temple towns.',
    image: '/images/gokarna-beach-destination.webp',
    alt: 'Golden sand beach with palm trees and a calm sea at sunset',
    href: '#gokarna',
  },
  {
    title: 'Heritage & Historical Places',
    text: 'Ancient monuments, forts and temple architecture.',
    image: '/images/hampi-karnataka-travel-destination.webp',
    alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
    href: '#hampi',
  },
  {
    title: 'Family Holiday Destinations',
    text: 'Places that suit a family road trip together.',
    image: '/images/about-travellers-road-trip-hyderabad.webp',
    alt: 'Family of four inside a car looking out at green hills during a road trip',
    href: '#vijayawada',
  },
  {
    title: 'Weekend Getaways',
    text: 'Short breaks in hills and peaceful surroundings.',
    image: '/images/ananthagiri-hills-destination.webp',
    alt: 'Green hills and trees with light morning mist near Ananthagiri',
    href: '#ananthagiri-hills',
  },
]

const states = [
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    intro: 'Temple towns, valleys and river cities across Andhra Pradesh.',
    destinations: [
      {
        id: 'tirupati',
        name: 'Tirupati & Tirumala',
        text: 'Visit the sacred Sri Venkateswara Temple and nearby spiritual attractions.',
        image: '/images/hyderabad-to-tirupati-cab-service.webp',
        alt: 'South Indian temple gopuram against a blue sky',
        href: '/hyderabad-to-tirupati-cab',
        linkLabel: 'Hyderabad to Tirupati cab service',
      },
      {
        id: 'srisailam',
        name: 'Srisailam',
        text: 'Explore Mallikarjuna Swamy Temple, Bhramaramba Temple, Srisailam Dam and Pathala Ganga.',
        image: '/images/srisailam-pilgrimage-tour.webp',
        alt: 'Temple and river views at Srisailam in Andhra Pradesh',
        href: '/hyderabad-to-srisailam-cab',
        linkLabel: 'Hyderabad to Srisailam cab service',
      },
      {
        id: 'araku-valley',
        name: 'Araku Valley',
        text: 'Discover scenic valleys, coffee plantations, waterfalls and Borra Caves.',
        image: '/images/araku-valley-tour-destination.webp',
        alt: 'Green coffee plantation hills with light mist in the Araku Valley',
        href: '/hyderabad-to-araku-cab',
        linkLabel: 'Hyderabad to Araku Valley cab service',
      },
      {
        id: 'vijayawada',
        name: 'Vijayawada',
        text: 'Explore Kanaka Durga Temple, Prakasam Barrage and nearby attractions.',
        image: '/images/vijayawada-tour-destination.webp',
        alt: 'City and river views at Vijayawada in Andhra Pradesh',
        href: '/hyderabad-to-vijayawada-cab',
        linkLabel: 'Hyderabad to Vijayawada cab service',
      },
      {
        id: 'srikalahasti',
        name: 'Srikalahasti',
        text: 'Visit the famous Srikalahasteeswara Temple and surrounding attractions.',
        image: '/images/srikalahasti-temple-tour.webp',
        alt: 'Ancient South Indian temple entrance with a tall white gopuram and lamp pillars',
        href: '/hyderabad-to-srikalahasti-cab',
        linkLabel: 'Hyderabad to Srikalahasti cab service',
      },
      {
        id: 'annavaram',
        name: 'Annavaram',
        text: 'Experience the spiritual destination of Sri Satyanarayana Swamy Temple.',
        image: '/images/annavaram-temple-destination.webp',
        alt: 'Temple with a tall gopuram on a hill surrounded by palm trees',
        href: '/hyderabad-to-annavaram-cab',
        linkLabel: 'Hyderabad to Annavaram cab service',
      },
      {
        id: 'mantralayam',
        name: 'Mantralayam',
        text: 'Visit Sri Raghavendra Swamy Mutt and the Tungabhadra river.',
        image: '/images/raghavendra-swamy-mutt-mantralayam.webp',
        alt: 'White mutt and temple complex with a carved gopuram at Mantralayam',
        href: '/hyderabad-to-mantralayam-cab',
        linkLabel: 'Hyderabad to Mantralayam cab service',
      },
    ],
  },
  {
    id: 'telangana',
    name: 'Telangana',
    intro: 'Heritage sites, hill views and pilgrimage places across Telangana.',
    destinations: [
      {
        id: 'yadagirigutta',
        name: 'Yadagirigutta',
        text: 'Visit the famous Lakshmi Narasimha Swamy Temple.',
        image: '/images/yadagirigutta-temple-destination.webp',
        alt: 'Hilltop temple complex with a white gopuram and rock hills around it',
        href: '/hyderabad-to-yadagirigutta-cab',
        linkLabel: 'Hyderabad to Yadagirigutta cab service',
      },
      {
        id: 'warangal',
        name: 'Warangal',
        text: 'Explore Warangal Fort, Thousand Pillar Temple and Bhadrakali Temple.',
        image: '/images/warangal-fort-destination.webp',
        alt: 'Ancient stone fort ruins with carved pillars and arches',
              href: '/hyderabad-to-warangal-cab',
        linkLabel: 'Hyderabad to Warangal cab service',
},
      {
        id: 'basara',
        href: '/hyderabad-to-basara-cab',
        linkLabel: 'Hyderabad to Basara cab service',
        name: 'Basara',
        text: 'Visit Gnana Saraswati Temple on the banks of the Godavari.',
        image: '/images/basara-temple-godavari-destination.webp',
        alt: 'Temple beside a wide river with stone steps and palm trees',
      },
      {
        id: 'bhadrachalam',
        name: 'Bhadrachalam',
        text: 'Explore the famous Sree Seetharamachandra Swamy Temple.',
        image: '/images/bhadrachalam-temple-destination.webp',
        alt: 'Colourful temple tower beside a river with green trees',
        href: '/hyderabad-to-bhadrachalam-cab',
        linkLabel: 'Hyderabad to Bhadrachalam cab service',
      },
      {
        id: 'vemulawada',
        name: 'Vemulawada',
        text: 'Visit Sri Raja Rajeshwara Swamy Temple and the sacred temple tank.',
        image: '/images/raja-rajeshwara-swamy-temple-vemulawada.webp',
        alt: 'South Indian Shiva temple with a tall ornate gopuram at Vemulawada',
        href: '/hyderabad-to-vemulawada-cab',
        linkLabel: 'Hyderabad to Vemulawada cab service',
      },
      {
        id: 'ananthagiri-hills',
        name: 'Vikarabad & Ananthagiri Hills',
        text: 'Enjoy scenic hill views, nature and peaceful surroundings.',
        image: '/images/ananthagiri-hills-destination.webp',
        alt: 'Green hills and trees with light morning mist near Ananthagiri',
              href: '/hyderabad-to-vikarabad-cab',
        linkLabel: 'Hyderabad to Vikarabad cab service',
},
      {
        id: 'medaram',
        name: 'Medaram',
        text: 'Explore the Sammakka Saralamma pilgrimage destination.',
        image: '/images/medaram-pilgrimage-destination.webp',
        alt: 'Village temple shrine decorated with prayer flags in rural Telangana',
        href: '/hyderabad-to-medaram-cab',
        linkLabel: 'Hyderabad to Medaram cab service',
      },
    ],
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    intro: 'Heritage ruins and coastal towns in Karnataka.',
    destinations: [
      {
        id: 'hampi',
        name: 'Hampi',
        text: 'Discover ancient temples, historical monuments and architectural heritage.',
        image: '/images/hampi-karnataka-travel-destination.webp',
        alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
              href: '/hyderabad-to-hampi-cab',
        linkLabel: 'Hyderabad to Hampi cab service',
},
      {
        id: 'gokarna',
        name: 'Gokarna',
        text: 'Explore beautiful beaches and peaceful coastal surroundings.',
        image: '/images/gokarna-beach-destination.webp',
        alt: 'Golden sand beach with palm trees and a calm sea at sunset',
              href: '/hyderabad-to-gokarna-cab',
        linkLabel: 'Hyderabad to Gokarna cab service',
},
      {
        id: 'murudeshwar',
        name: 'Murudeshwar',
        text: 'Visit the famous Shiva temple and enjoy coastal views.',
        image: '/images/murudeshwar-temple-coast-destination.webp',
        alt: 'Tall Shiva statue beside a coastal temple and the blue Arabian Sea',
              href: '/hyderabad-to-murudeshwara-cab',
        linkLabel: 'Hyderabad to Murudeshwar cab service',
},
      {
        id: 'udupi',
        name: 'Udupi',
        text: 'Experience the spiritual atmosphere of Sri Krishna Matha.',
        image: '/images/udupi-krishna-matha-destination.webp',
        alt: 'Temple courtyard with a sacred tank and white pillared hall',
              href: '/hyderabad-to-udupi-cab',
        linkLabel: 'Hyderabad to Udupi cab service',
},
      {
        id: 'bangalore',
        name: 'Bangalore',
        text: 'A city journey to Bengaluru for work, family or a short stay.',
        image: '/images/bangalore-palace.webp',
        alt: 'Bangalore Palace with its towers and gardens in Bengaluru, Karnataka',
        href: '/hyderabad-to-bangalore-cab',
        linkLabel: 'Hyderabad to Bangalore cab service',
      },
    ],
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    intro: 'Temple cities and the southern coastline of Tamil Nadu.',
    destinations: [
      {
        id: 'madurai',
        name: 'Madurai',
        text: "Visit Meenakshi Amman Temple and explore the city's heritage.",
        image: '/images/madurai-tamil-nadu-temple.webp',
        alt: 'Tall colourful South Indian temple tower with painted sculptures',
              href: '/hyderabad-to-madurai-cab',
        linkLabel: 'Hyderabad to Madurai cab service',
},
      {
        id: 'kanyakumari',
        name: 'Kanyakumari',
        text: 'Discover Vivekananda Rock Memorial and the southern coastline.',
        image: '/images/kanyakumari-coast-destination.webp',
        alt: 'Rocky southern coastline with a memorial on an island rock at golden hour',
              href: '/hyderabad-to-kanyakumari-cab',
        linkLabel: 'Hyderabad to Kanyakumari cab service',
},
      {
        id: 'kanchipuram',
        name: 'Kanchipuram',
        text: 'Explore the famous temples and traditional heritage.',
        image: '/images/kanchipuram-temple-destination.webp',
        alt: 'Ancient temple with a tall carved gopuram and stone corridor',
              href: '/hyderabad-to-kanchipuram-cab',
        linkLabel: 'Hyderabad to Kanchipuram cab service',
},
      {
        id: 'thanjavur',
        name: 'Thanjavur',
        text: 'Discover Brihadeeswara Temple and historic landmarks.',
        image: '/images/thanjavur-brihadeeswara-destination.webp',
        alt: 'Great stone temple tower with tiered architecture and green lawns',
              href: '/hyderabad-to-thanjavur-cab',
        linkLabel: 'Hyderabad to Thanjavur cab service',
},
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    intro: 'Backwaters, temple towns and pilgrimage hills in Kerala.',
    destinations: [
      {
        id: 'kottayam',
        name: 'Kottayam',
        text: 'Explore Kumarakom and beautiful backwater surroundings.',
        image: '/images/kerala-backwaters-travel-destination.webp',
        alt: 'Traditional wooden houseboat on calm backwaters lined with palm trees',
              href: '/hyderabad-to-kottayam-cab',
        linkLabel: 'Hyderabad to Kottayam cab service',
},
      {
        id: 'thrissur',
        name: 'Thrissur',
        text: 'Visit Vadakkumnathan Temple and nearby attractions.',
        image: '/images/thrissur-temple-destination.webp',
        alt: 'Kerala style temple with a wooden roof and stone lamps among coconut palms',
              href: '/hyderabad-to-thrissur-cab',
        linkLabel: 'Hyderabad to Thrissur cab service',
},
      {
        id: 'sabarimala',
        name: 'Sabarimala',
        text: 'Plan your pilgrimage journey to the sacred Ayyappa Temple.',
        image: '/images/sabarimala-pilgrimage-destination.webp',
        alt: 'Pilgrimage hill temple surrounded by forested hills at sunrise',
              href: '/hyderabad-to-sabarimala-cab',
        linkLabel: 'Hyderabad to Sabarimala cab service',
},
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    intro: 'Beaches, forts, churches and coastal drives in Goa.',
    destinations: [
      {
        id: 'goa',
        name: 'Goa',
        text: 'Explore beaches, heritage churches, forts and coastal attractions.',
        image: '/images/goa-destinations-cab-hero.webp',
        alt: 'Palm lined beach and calm sea in Goa at sunset',
        href: '/destinations/goa',
        linkLabel: 'Explore Goa destinations',
      },
    ],
  },
]

const routes = [
  {
    name: 'Hyderabad to Tirupati Cab',
    href: '/hyderabad-to-tirupati-cab',
    linkLabel: 'Hyderabad to Tirupati cab service',
    text: 'Enquire about a cab journey for darshan at Tirumala and nearby temple visits.',
    image: '/images/hyderabad-to-tirupati-cab-service.webp',
    alt: 'South Indian temple gopuram against a blue sky',
  },
  {
    name: 'Hyderabad to Srisailam Cab',
    href: '/hyderabad-to-srisailam-cab',
    linkLabel: 'Hyderabad to Srisailam cab service',
    text: 'Discuss a journey to Mallikarjuna Swamy Temple and the Srisailam Dam.',
    image: '/images/srisailam-pilgrimage-tour.webp',
    alt: 'Temple and river views at Srisailam in Andhra Pradesh',
  },
  {
    name: 'Hyderabad to Vijayawada Cab',
    text: 'Plan a trip to Kanaka Durga Temple and Prakasam Barrage.',
    image: '/images/vijayawada-tour-destination.webp',
    alt: 'City and river views at Vijayawada in Andhra Pradesh',
    href: '/hyderabad-to-vijayawada-cab',
    linkLabel: 'Hyderabad to Vijayawada cab service',
  },
  {
    name: 'Hyderabad to Araku Cab',
    text: 'Enquire about a hill journey to Araku Valley, Borra Caves and coffee plantations.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in the Araku Valley',
    href: '/hyderabad-to-araku-cab',
    linkLabel: 'Hyderabad to Araku Valley cab service',
  },
  {
    name: 'Hyderabad to Yadagirigutta Cab',
    href: '/hyderabad-to-yadagirigutta-cab',
    linkLabel: 'Hyderabad to Yadagirigutta cab service',
    text: 'Discuss a temple journey to the Lakshmi Narasimha Swamy Temple.',
    image: '/images/yadagirigutta-temple-destination.webp',
    alt: 'Hilltop temple complex with a white gopuram and rock hills around it',
  },
  {
    name: 'Hyderabad to Warangal Cab',
    text: 'Plan a heritage trip to Warangal Fort, Thousand Pillar Temple and Bhadrakali Temple.',
    image: '/images/warangal-fort-destination.webp',
    alt: 'Ancient stone fort ruins with carved pillars and arches',
    href: '/hyderabad-to-warangal-cab',
    linkLabel: 'Hyderabad to Warangal cab service',
  },
  {
    name: 'Hyderabad to Bhadrachalam Cab',
    href: '/hyderabad-to-bhadrachalam-cab',
    linkLabel: 'Hyderabad to Bhadrachalam cab service',
    text: 'Enquire about a journey to the Sree Seetharamachandra Swamy Temple.',
    image: '/images/bhadrachalam-temple-destination.webp',
    alt: 'Colourful temple tower beside a river with green trees',
  },
  {
    name: 'Hyderabad to Annavaram Cab',
    href: '/hyderabad-to-annavaram-cab',
    linkLabel: 'Hyderabad to Annavaram cab service',
    text: 'Discuss a pilgrimage journey to Sri Satyanarayana Swamy Temple.',
    image: '/images/annavaram-temple-destination.webp',
    alt: 'Temple with a tall gopuram on a hill surrounded by palm trees',
  },
  {
    name: 'Hyderabad to Bangalore Cab',
    href: '/hyderabad-to-bangalore-cab',
    linkLabel: 'Hyderabad to Bangalore cab service',
    text: 'An intercity journey to Bengaluru for work, family or a city visit.',
    image: '/images/hyderabad-bangalore-highway-journey.webp',
    alt: 'Highway between Hyderabad and Bangalore with trees on both sides',
  },
]

const stateCards = [
  {
    name: 'Andhra Pradesh',
    image: '/images/hyderabad-to-tirupati-cab-service.webp',
    alt: 'South Indian temple gopuram against a blue sky',
    href: '/destinations/andhra-pradesh',
  },
  {
    name: 'Telangana',
    image: '/images/hyderabad-sightseeing-tour.webp',
    alt: 'Historic monument with four tall minarets and large arches in Hyderabad',
    href: '/destinations/telangana',
  },
  {
    name: 'Karnataka',
    image: '/images/hampi-karnataka-travel-destination.webp',
    alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
    href: '/destinations/karnataka',
  },
  {
    name: 'Tamil Nadu',
    image: '/images/madurai-tamil-nadu-temple.webp',
    alt: 'Tall colourful South Indian temple tower with painted sculptures',
    href: '/destinations/tamil-nadu',
  },
  {
    name: 'Kerala',
    image: '/images/kerala-backwaters-travel-destination.webp',
    alt: 'Traditional wooden houseboat on calm backwaters lined with palm trees',
    href: '/destinations/kerala',
  },
  {
    name: 'Goa',
    image: '/images/goa-destinations-cab-hero.webp',
    alt: 'Palm lined beach and calm sea in Goa at sunset',
    href: '/destinations/goa',
  },
]

const reasons = [
  {
    number: '01',
    title: 'Convenient Travel Enquiries',
    text: 'Send your destination and travel date in one message and keep the details together.',
  },
  {
    number: '02',
    title: 'Local and Outstation Cab Options',
    text: 'Ask about city trips within Hyderabad or journeys to other towns and states.',
  },
  {
    number: '03',
    title: 'Pilgrimage Travel Assistance',
    text: 'Discuss temple visits at Tirupati, Srisailam, Yadagirigutta and other sacred places.',
  },
  {
    number: '04',
    title: 'Family and Group Travel Options',
    text: 'Share your passenger count so a suitable vehicle category can be discussed.',
  },
  {
    number: '05',
    title: 'Flexible Travel Enquiries',
    text: 'Ask about one-way, round-trip and multi-day plans for your chosen destinations.',
  },
  {
    number: '06',
    title: 'Easy WhatsApp Booking',
    text: 'Confirm your journey after the travel arrangements and fare are agreed.',
  },
]

const faqs = [
  {
    q: 'Which destinations can I visit from Hyderabad by cab?',
    a: 'You can enquire about cab journeys from Hyderabad to destinations such as Tirupati, Srisailam, Araku Valley, Vijayawada, Hampi, Gokarna and other places across South India. Share your destination and travel date to discuss arrangements.',
  },
  {
    q: 'Can I book a cab for Tirupati and Srisailam?',
    a: 'Yes. You can enquire about pilgrimage journeys to Tirupati, Srisailam and other popular temple destinations. Share your travel date, pickup location and passenger details through WhatsApp.',
  },
  {
    q: 'Do you provide outstation one-way and round-trip cab options?',
    a: 'You can enquire about both one-way and round-trip travel arrangements by sharing your pickup and drop-off locations.',
  },
  {
    q: 'Can families book cabs for pilgrimage tours?',
    a: 'Yes. Families and groups can share their passenger count and preferred vehicle category to discuss a suitable travel arrangement.',
  },
  {
    q: 'Can I enquire about multi-day trips?',
    a: 'Yes. Share your preferred destinations, travel dates and itinerary to discuss multi-day travel arrangements.',
  },
  {
    q: 'How can I book a cab with SM Cabs & Tours?',
    a: 'Send your pickup location, destination, travel date and passenger details through the enquiry form on this page or message us directly on WhatsApp.',
  },
]

function SectionHeading({ label, title, intro }) {
  return (
    <div className="max-w-2xl">
      <p className="section-label">{label}</p>
      <h2 className="mt-3 display-title">{title}</h2>
      {intro && <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p>}
    </div>
  )
}

function DestinationCard({ destination }) {
  return (
    <article
      id={destination.id}
      className="zoom-parent group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]"
    >
      {destination.href ? (
        <a href={destination.href} className="block overflow-hidden">
          <img
            src={destination.image}
            alt={destination.alt}
            width="1184"
            height="880"
            loading="lazy"
            className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-48"
          />
        </a>
      ) : (
        <div className="overflow-hidden">
          <img
            src={destination.image}
            alt={destination.alt}
            width="1184"
            height="880"
            loading="lazy"
            className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-48"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        {destination.href ? (
          <a
            href={destination.href}
            className="font-display text-lg font-bold text-navy transition hover:text-blue"
          >
            {destination.name}
          </a>
        ) : (
          <h3 className="font-display text-lg font-bold text-navy">{destination.name}</h3>
        )}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{destination.text}</p>
        {routeFares[destination.href] && (
          <p className="mt-3 text-[13px] font-semibold text-navy">
            Starting fare{' '}
            <span className="font-display text-[16px] font-extrabold text-navy">
              {inr(routeFares[destination.href])}
            </span>
          </p>
        )}
        {destination.href && (
          <a
            href={destination.href}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
          >
            {destination.linkLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

function EnquiryForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    from: '',
    destination: '',
    date: '',
    passengers: '',
    message: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (!form.from.trim()) next.from = 'Please enter your starting location.'
    if (!form.destination.trim()) next.destination = 'Please enter your destination.'
    if (!form.date) next.date = 'Please select your travel date.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`enquiry-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about a destination cab journey.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Starting location: ${form.from}`,
      `Destination: ${form.destination}`,
      `Travel date: ${form.date}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  const errorText = (field) =>
    errors[field] ? (
      <p id={`enquiry-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="enquiry-name">
          Your Name
        </label>
        <input
          id="enquiry-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="enquiry-mobile">
          Mobile Number
        </label>
        <input
          id="enquiry-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'enquiry-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor="enquiry-from">
          Starting Location
        </label>
        <input
          id="enquiry-from"
          type="text"
          value={form.from}
          onChange={update('from')}
          placeholder="For example, Hyderabad"
          className={inputClass('from')}
          aria-invalid={errors.from ? 'true' : undefined}
          aria-describedby={errors.from ? 'enquiry-from-error' : undefined}
        />
        {errorText('from')}
      </div>

      <div>
        <label className="label" htmlFor="enquiry-destination">
          Destination
        </label>
        <input
          id="enquiry-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Tirupati"
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'enquiry-destination-error' : undefined}
        />
        {errorText('destination')}
      </div>

      <div>
        <label className="label" htmlFor="enquiry-date">
          Travel Date
        </label>
        <input
          id="enquiry-date"
          type="date"
          value={form.date}
          onChange={update('date')}
          className={inputClass('date')}
          aria-invalid={errors.date ? 'true' : undefined}
          aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
        />
        {errorText('date')}
      </div>

      <div>
        <label className="label" htmlFor="enquiry-passengers">
          Number of Passengers
        </label>
        <select
          id="enquiry-passengers"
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
        <label className="label" htmlFor="enquiry-message">
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows="3"
          value={form.message}
          onChange={update('message')}
          placeholder="Tell us about your trip, preferred vehicle or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. Travel arrangements and fares are
          confirmed at the time of booking.
        </p>
      </div>
    </form>
  )
}

export default function Destinations() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Scenic South Indian destination with a temple gopuram, green hills and a road at golden hour"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-transparent to-navy/45" />

        <div className="container-x pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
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
              <li className="text-white/85">Destinations</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Explore South India
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]"
              style={{ animationDelay: '130ms' }}
            >
              Discover Amazing Destinations With SM Cabs &amp; Tours
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              From sacred temples and peaceful hill stations to beautiful beaches and heritage
              destinations, explore memorable journeys with convenient cab travel from Hyderabad.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a href="#destination-categories" className="btn-light">
                Explore Destinations
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Journey
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="destination-categories" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Find Your Kind of Trip"
              title="Destination Categories"
              intro="Choose the type of journey you have in mind, then jump to the places that fit it."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.title} delay={index * 50}>
                <a
                  href={category.href}
                  className="zoom-parent group relative block h-64 overflow-hidden rounded-3xl sm:h-72"
                >
                  <img
                    src={category.image}
                    alt={category.alt}
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-display text-lg font-extrabold text-white sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">{category.text}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-orange">
                      View destinations
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations by state */}
      <section id="popular-destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Popular Destinations"
              title="Tourist Places You Can Enquire About from Hyderabad"
              intro="Temple towns, hill stations, beaches and heritage places across South India. Share your destination and travel date to discuss a suitable plan."
            />
          </Reveal>

          <div className="mt-12 space-y-14">
            {states.map((state) => (
              <div key={state.id} id={state.id} className="scroll-mt-28">
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-navy/12 pb-4">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-navy sm:text-[28px]">
                        {state.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate">{state.intro}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue">
                      {state.destinations.length} places
                    </span>
                  </div>
                </Reveal>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {state.destinations.map((destination, index) => (
                    <Reveal key={destination.id} delay={index * 40}>
                      <DestinationCard destination={destination} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Reveal delay={80}>
            <p className="mt-10 text-[13px] leading-relaxed text-slate">
              Destinations are shown as places you can enquire about. Travel arrangements are confirmed at
              the time of booking. {startingFareNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Popular routes */}
      <section id="routes" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Outstation Routes"
              title="Popular Outstation Cab Routes from Hyderabad"
              intro="Tell us the route you have in mind and we will discuss the travel arrangements with you on WhatsApp."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {routes.map((route, index) => (
              <Reveal key={route.name} delay={index * 40}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_22px_46px_-30px_rgba(2,34,90,0.45)]">
                  {route.href ? (
                    <a href={route.href} className="block overflow-hidden">
                      <img
                        src={route.image}
                        alt={route.alt}
                        width="1184"
                        height="880"
                        loading="lazy"
                        className="h-36 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                    </a>
                  ) : (
                    <div className="overflow-hidden">
                      <img
                        src={route.image}
                        alt={route.alt}
                        width="1184"
                        height="880"
                        loading="lazy"
                        className="h-36 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {route.href ? (
                      <a
                        href={route.href}
                        className="font-display text-[15px] font-bold leading-snug text-navy transition hover:text-blue"
                      >
                        {route.name}
                      </a>
                    ) : (
                      <h3 className="font-display text-[15px] font-bold leading-snug text-navy">
                        {route.name}
                      </h3>
                    )}
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{route.text}</p>
                    {route.href && (
                      <a
                        href={route.href}
                        className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                      >
                        {route.linkLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Return journeys to Hyderabad */}
      <ReturnRouteGroup
        label="Routes That End in Hyderabad"
        intro="Planning the trip home? These pages cover journeys from a city or temple town back to Hyderabad, with the same enquiry process as every other route."
        tone="white"
      />

      {/* Explore by state */}
      <section id="explore-by-state" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Explore by State"
              title="Choose a State to Plan Your Journey"
              intro="Six states, many kinds of journeys. Open a state to see the places you can enquire about."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {stateCards.map((state, index) => (
              <Reveal key={state.name} delay={index * 50}>
                <a
                  href={state.href}
                  className="zoom-parent group relative block h-64 overflow-hidden rounded-2xl sm:h-72 lg:h-80"
                >
                  <img
                    src={state.image}
                    alt={state.alt}
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-display text-base font-extrabold text-white">{state.name}</h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-orange">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why travel with us */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Travel With Us"
              title="Why Travel With SM Cabs & Tours?"
              intro="Every journey starts with a clear conversation about where you want to go and how you want to travel."
            />
          </Reveal>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => (
              <Reveal key={reason.number} delay={index * 50}>
                <div className="group border-t-2 border-navy/10 pt-5 transition hover:border-orange">
                  <span className="font-display text-2xl font-extrabold text-orange/80">
                    {reason.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{reason.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <p className="mt-10 text-[15px] leading-relaxed text-slate">
              Want to compare travel options first? Read more on our{' '}
              <a
                href="/services"
                className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
              >
                cab services page
              </a>{' '}
              or get to know{' '}
              <a
                href="/about"
                className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
              >
                SM Cabs &amp; Tours
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Destination Enquiry</p>
            <h2 className="mt-3 display-title">Planning Your Next Journey?</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us where you want to travel. Contact SM Cabs &amp; Tours to enquire about your
              destination and cab requirements.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your starting location and destination.
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your travel date and passenger count.
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Continue the conversation on WhatsApp.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-45px_rgba(2,34,90,0.6)] sm:p-8">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about a place? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about a destination.')}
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
                    <Plus
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue transition group-open:rotate-45"
                      aria-hidden="true"
                    />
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
              Your Next Destination Is Just a Journey Away.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Explore new places, visit your favourite temples and create memorable travel experiences
              with SM Cabs &amp; Tours.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab on WhatsApp
              </a>
              <a href="#enquiry" className="btn-light">
                Send an Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href={company.phoneHref}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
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
