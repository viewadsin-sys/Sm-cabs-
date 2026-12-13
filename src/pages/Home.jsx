import { useState } from 'react'
import {
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  Landmark,
  MapPin,
  MessageCircle,
  Repeat,
  Route,
  ShieldCheck,
  Sparkles,
  Users,
  Bus,
  Phone,
} from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { destinationPaths } from '../data/links.js'

const trust = ['Outstation Travel', 'Pilgrimage Journeys', 'Sightseeing Trips', 'One-Way & Round Trips']

const services = [
  {
    icon: Route,
    title: 'Outstation Cab Services',
    text: 'Planning a journey outside Hyderabad? Enquire about outstation cab services for intercity travel, family trips, weekend getaways and long-distance journeys.',
    href: '/outstation-cabs-hyderabad',
    linkLabel: 'View outstation cab services',
  },
  {
    icon: Landmark,
    title: 'Pilgrimage Tour Services',
    text: 'Plan spiritual journeys to popular pilgrimage destinations such as Tirupati, Srisailam, Srikalahasti, Yadagirigutta, Mantralayam and other important temples.',
    href: '/pilgrimage-tour-packages-hyderabad',
    linkLabel: 'View pilgrimage tour services',
  },
  {
    icon: Compass,
    title: 'Local Sightseeing Services',
    text: 'Explore popular tourist attractions, historical landmarks, temples and sightseeing destinations with a planned local travel itinerary.',
    href: '/hyderabad-sightseeing-cab',
    linkLabel: 'View local sightseeing services',
  },
  {
    icon: ArrowRight,
    title: 'One-Way Cab Services',
    text: 'Need a cab for a one-direction journey? Enquire about one-way cab booking for your preferred pickup and drop-off locations.',
    href: '/one-way-cab-services-hyderabad',
    linkLabel: 'View one-way cab services',
  },
  {
    icon: Repeat,
    title: 'Round-Trip Cab Services',
    text: 'Planning to return to your starting location? Enquire about round-trip cab services for family visits, pilgrimages and outstation travel.',
    href: '/round-trip-cab-services-hyderabad',
    linkLabel: 'View round-trip cab services',
  },
  {
    icon: CalendarDays,
    title: 'Multi-Day Tour Services',
    text: 'Planning a trip across multiple destinations? Discuss your travel schedule and enquire about multi-day cab arrangements.',
    href: '/multi-day-tour-packages-hyderabad',
    linkLabel: 'View multi-day tour services',
  },
]

const destinations = [
  {
    name: 'Tirupati & Tirumala',
    image: '/images/hyderabad-to-tirupati-cab-service.webp',
    alt: 'South Indian temple gopuram against a blue sky, a pilgrimage destination near Tirupati',
    text: 'Plan a spiritual journey to Tirumala, Tirupati, Kanipakam, Kapila Theertham, Chandragiri and nearby attractions.',
    page: 'Tirupati',
    linkLabel: 'Hyderabad to Tirupati cab service',
  },
  {
    name: 'Srisailam',
    image: '/images/srisailam-pilgrimage-tour.webp',
    alt: 'A dam across a wide river with forested hills, the setting of Srisailam',
    text: 'Explore the spiritual and natural attractions of Srisailam, including Mallikarjuna Swamy Temple, Bhramaramba Temple, Pathala Ganga and Srisailam Dam.',
    page: 'Srisailam',
    linkLabel: 'Hyderabad to Srisailam cab service',
  },
  {
    name: 'Araku Valley',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in a valley near Araku',
    text: 'Discover the scenic beauty of Araku Valley, Borra Caves, Katiki Waterfalls, Ananthagiri and coffee plantations.',
    page: 'Araku Valley',
    linkLabel: 'Hyderabad to Araku Valley cab service',
  },
  {
    name: 'Vijayawada',
    image: '/images/vijayawada-tour-destination.webp',
    alt: 'A river barrage with water flowing over the gates and hills behind, near Vijayawada',
    text: 'Visit Kanaka Durga Temple, Prakasam Barrage, Mangalagiri and nearby destinations around Vijayawada.',
    page: 'Vijayawada',
    linkLabel: 'Hyderabad to Vijayawada cab service',
  },
  {
    name: 'Hyderabad',
    image: '/images/hyderabad-sightseeing-tour.webp',
    alt: 'A historic Indian monument with four tall minarets and large arches in Hyderabad',
    text: 'Explore Charminar, Golconda Fort, Chowmahalla Palace, Ramoji Film City, Statue of Equality and other popular attractions.',
    page: 'Hyderabad',
    linkLabel: 'Hyderabad sightseeing cab service',
  },
  {
    name: 'Srikalahasti',
    image: '/images/srikalahasti-temple-tour.webp',
    alt: 'An ancient South Indian temple entrance with a tall white gopuram and lamp pillars',
    text: 'Plan a spiritual visit to Srikalahasteeswara Temple and nearby attractions.',
    page: 'Srikalahasti',
    linkLabel: 'Hyderabad to Srikalahasti cab service',
  },
]

const otherDestinations = [
  'Yadagirigutta',
  'Mantralayam',
  'Annavaram',
  'Bhadrachalam',
  'Basara',
  'Warangal',
  'Vemulawada',
  'Mahanandi',
  'Gokarna',
  'Hampi',
  'Udupi',
  'Madurai',
  'Kanyakumari',
  'Thanjavur',
  'Kumarakom',
  'Athirappilly',
]

// These three places share a page with a nearby place. Say so on the chip.
const sharedPageNotes = {
  Mahanandi: 'Mahanandi is covered on the Hyderabad to Yaganti cab page.',
  Kumarakom: 'Kumarakom is covered on the Hyderabad to Kottayam cab page.',
  Athirappilly: 'Athirappilly is covered on the Hyderabad to Thrissur cab page.',
}

const routes = [
  'Tirupati',
  'Srisailam',
  'Vijayawada',
  'Srikalahasti',
  'Araku',
  'Mantralayam',
  'Bhadrachalam',
  'Warangal',
  'Yadagirigutta',
  'Rajahmundry',
  'Bangalore',
  'Kurnool',
  'Khammam',
  'Mancherial',
]

const whyUs = [
  {
    icon: Compass,
    title: 'Travel Options for Different Needs',
    text: 'Enquire about local sightseeing, outstation trips, pilgrimage journeys and multi-day travel.',
  },
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Booking',
    text: 'Share your trip details directly through WhatsApp without a complicated booking process.',
  },
  {
    icon: Repeat,
    title: 'Flexible Trip Enquiries',
    text: 'Discuss one-way, round-trip and multi-destination travel requirements.',
  },
  {
    icon: MapPin,
    title: 'Popular Destination Coverage',
    text: 'Plan journeys to popular tourist and pilgrimage destinations across Telangana, Andhra Pradesh and South India.',
  },
  {
    icon: Car,
    title: 'Vehicle Preferences',
    text: 'Specify your preferred vehicle category based on your passengers and travel requirements.',
  },
  {
    icon: Clock,
    title: 'Journey Planning Assistance',
    text: 'Share your pickup location, destination and travel schedule to discuss your travel arrangements.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Travel Details',
    text: 'Tell us your pickup location, destination, travel date, number of passengers and preferred vehicle.',
  },
  {
    number: '02',
    title: 'Connect Through WhatsApp',
    text: 'Your enquiry will open directly in WhatsApp so you can discuss your travel requirements with our team.',
  },
  {
    number: '03',
    title: 'Confirm Your Travel Arrangements',
    text: 'Discuss vehicle availability, pricing, pickup details and other trip requirements before confirming your booking.',
  },
]

const vehicles = [
  {
    icon: Car,
    title: 'Mini',
    rate: 12,
    text: 'A compact vehicle preference for smaller groups and suitable travel requirements.',
  },
  {
    icon: Car,
    title: 'Sedan',
    rate: 14,
    text: 'A comfortable vehicle category for individual travellers and small families.',
  },
  {
    icon: Bus,
    title: 'SUV Ertiga',
    rate: 18,
    text: 'A vehicle preference for families and groups requiring additional passenger space.',
  },
  {
    icon: Car,
    title: 'Innova Crysta',
    rate: 20,
    text: 'An option to enquire about for family and group travel requirements.',
  },
  {
    icon: Bus,
    title: 'Tempo Traveller',
    rate: 28,
    text: 'A vehicle category to consider for larger groups and group tour enquiries.',
  },
  {
    icon: Bus,
    title: 'Bus',
    rate: 38,
    text: 'A larger option for group travel, functions and events. Ask about 22, 40 and 45-50 seater buses.',
  },
]

const faqs = [
  {
    q: 'Does SM Cabs and Tours provide outstation cab services from Hyderabad?',
    a: 'SM Cabs and Tours accepts enquiries for outstation journeys from Hyderabad to popular destinations across Telangana, Andhra Pradesh and other parts of South India. Contact us through WhatsApp to discuss your travel requirements.',
  },
  {
    q: 'Can I book a cab from Hyderabad to Tirupati?',
    a: 'You can enquire about a cab journey from Hyderabad to Tirupati and Tirumala. Share your travel date, pickup location, passenger count and trip type through WhatsApp.',
  },
  {
    q: 'Do you provide Hyderabad to Srisailam cab services?',
    a: 'You can contact SM Cabs and Tours to enquire about travel arrangements from Hyderabad to Srisailam, including your preferred travel schedule.',
  },
  {
    q: 'Can I book a one-way cab?',
    a: 'You can enquire about one-way cab services by sharing your pickup and drop-off locations along with your preferred travel date.',
  },
  {
    q: 'Do you offer round-trip cab booking?',
    a: 'You can enquire about round-trip cab arrangements for pilgrimage visits, family trips and outstation journeys.',
  },
  {
    q: 'Can I plan a multi-day tour?',
    a: 'Yes, you can share your preferred destinations, travel dates and itinerary to discuss multi-day travel arrangements.',
  },
  {
    q: 'Which types of vehicles can I enquire about?',
    a: 'You can specify Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus as your preferred vehicle category. Availability will need to be confirmed.',
  },
  {
    q: 'How can I book a cab with SM Cabs and Tours?',
    a: "You can book by sending your travel details through our website's WhatsApp enquiry form or by contacting us directly at +91 80082 38450.",
  },
  {
    q: 'How can I know the cab fare?',
    a: 'Share your pickup location, destination, travel date, trip type and preferred vehicle. The fare can be discussed based on your journey requirements.',
  },
  {
    q: 'Can I book a cab for temple sightseeing?',
    a: 'You can enquire about pilgrimage and temple sightseeing journeys to destinations such as Tirupati, Srisailam, Srikalahasti, Yadagirigutta and Mantralayam.',
  },
]

function SectionHeading({ eyebrow, title, intro, light = false, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${light ? 'text-orange' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-3 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[34px] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-[15px] leading-relaxed ${light ? 'text-white/75' : 'text-slate'}`}>{intro}</p>
      )}
    </div>
  )
}

export default function Home() {
  const [form, setForm] = useState({
    pickup: '',
    destination: '',
    date: '',
    passengers: '',
    tripType: '',
    vehicle: '',
  })

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about a cab booking.',
      form.pickup && `Pickup location: ${form.pickup}`,
      form.destination && `Destination: ${form.destination}`,
      form.date && `Travel date: ${form.date}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.tripType && `Trip type: ${form.tripType}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <img
          src="/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp"
          alt="White SUV cab on a highway through green hills at sunrise"
          className="absolute inset-0 h-full w-full object-cover"
          width="1392"
          height="752"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />

        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              SM Cabs and Tours | Your Travel Partner
            </p>

            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Your Journey Begins With Us.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-[17px]">
              Discover comfortable and convenient travel with SM Cabs and Tours. From outstation cab
              services and spiritual journeys to sightseeing trips and family holidays, we help you plan
              your journeys across Hyderabad, Telangana, Andhra Pradesh and South India.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/75 sm:text-[17px]">
              Whether you are planning a temple visit, a weekend getaway or a long-distance journey, get in
              touch with us to plan your next trip.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab on WhatsApp
              </a>
              <a href="#destinations" className="btn-light">
                Explore Destinations
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[13px] font-medium text-white/85">
                  <Check className="h-4 w-4 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 max-w-3xl rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
            <p className="text-[13px] leading-relaxed text-white/70">
              Looking for outstation cabs from Hyderabad? SM Cabs and Tours helps you enquire about cab
              bookings for popular destinations across Telangana, Andhra Pradesh and South India. Share your
              pickup location, destination and travel date to receive a booking response through WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Quick booking enquiry */}
      <section id="booking" className="relative z-10 -mt-8 pb-16 sm:-mt-10 sm:pb-20">
        <div className="container-x">
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(12,42,91,0.6)] sm:p-8">
            <div className="max-w-2xl">
              <p className="eyebrow">Plan Your Journey</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                Tell us where you want to go.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate">
                Send your travel details and enquire about your cab booking directly through WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="label" htmlFor="pickup">
                  Pickup Location
                </label>
                <input
                  id="pickup"
                  type="text"
                  value={form.pickup}
                  onChange={update('pickup')}
                  placeholder="For example, Hyderabad"
                  className="field"
                />
              </div>
              <div>
                <label className="label" htmlFor="destination">
                  Destination
                </label>
                <input
                  id="destination"
                  type="text"
                  value={form.destination}
                  onChange={update('destination')}
                  placeholder="For example, Tirupati"
                  className="field"
                />
              </div>
              <div>
                <label className="label" htmlFor="date">
                  Travel Date
                </label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={update('date')}
                  className="field"
                />
              </div>
              <div>
                <label className="label" htmlFor="passengers">
                  Number of Passengers
                </label>
                <select
                  id="passengers"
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
                <label className="label" htmlFor="tripType">
                  Trip Type
                </label>
                <select
                  id="tripType"
                  value={form.tripType}
                  onChange={update('tripType')}
                  className="field"
                >
                  <option value="">Select trip type</option>
                  <option>One way</option>
                  <option>Round trip</option>
                  <option>Multi-day tour</option>
                  <option>Local sightseeing</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="vehicle">
                  Preferred Vehicle
                </label>
                <select
                  id="vehicle"
                  value={form.vehicle}
                  onChange={update('vehicle')}
                  className="field"
                >
                  <option value="">Select vehicle</option>
                  <option>Mini</option>
                  <option>Sedan</option>
                  <option>SUV Ertiga</option>
                  <option>Innova Crysta</option>
                  <option>Tempo Traveller</option>
                  <option>22 Seater Bus</option>
                  <option>40 Seater Bus</option>
                  <option>45-50 Seater Bus</option>
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </button>
              </div>
            </form>

            <p className="mt-5 border-t border-navy/10 pt-5 text-[13px] leading-relaxed text-slate">
              Planning an outstation trip, pilgrimage or sightseeing journey? Send your requirements to SM
              Cabs and Tours and discuss your travel arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 bg-mist py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow="Who We Are" title="Making Every Journey Easier to Plan" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate">
              <p>
                At SM Cabs and Tours, we focus on making travel planning simple and convenient. We help
                individuals, families and groups enquire about cab services for local travel, outstation
                journeys, pilgrimage visits and sightseeing tours.
              </p>
              <p>
                From the spiritual destinations of Andhra Pradesh and Telangana to the scenic locations of
                South India, we help you plan journeys according to your travel requirements.
              </p>
              <p>
                Whether you are travelling for a temple visit, a family vacation, a business trip or a
                weekend escape, SM Cabs and Tours is here to help you plan your next journey.
              </p>
            </div>
            <a href="#services" className="btn-navy mt-7">
              Discover Our Travel Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
            <p className="eyebrow">Where we help you travel</p>
            <ul className="mt-4 space-y-3">
              {[
                'Hyderabad city travel and local sightseeing',
                'Telangana pilgrimage and weekend journeys',
                'Andhra Pradesh temple and hill destinations',
                'South India tour and multi-day travel',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={waLink(defaultEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-between rounded-2xl bg-navy px-5 py-4 text-sm font-semibold text-white transition hover:bg-ink"
            >
              Discuss your travel plan
              <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Offer"
            title="Cab Services for Every Kind of Journey"
            intro="Explore cab booking options for different travel needs with SM Cabs and Tours."
            center
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <a
                  key={service.title}
                  href={service.href}
                  className="card card-hover group flex h-full flex-col"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{service.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition group-hover:gap-2.5 group-hover:text-navy">
                    {service.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              )
            })}
          </div>

          <div className="mt-9 text-center">
            <a
              href={waLink('Hello SM Cabs and Tours, I would like to enquire about your cab services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About Cab Services
            </a>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="scroll-mt-20 bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Explore With Us"
            title="Discover Popular Travel Destinations Across South India"
            intro="From sacred temples and historic places to scenic hill stations and relaxing holiday destinations, explore some of the popular places you can plan to visit with SM Cabs and Tours."
            center
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((place) => {
              const href = destinationPaths[place.page]
              return (
              <article key={place.name} className="card card-hover flex flex-col overflow-hidden p-0">
                <a href={href} className="block overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.alt}
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-48 w-full object-cover"
                  />
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                    <a
                      href={href}
                      className="flex items-center gap-2 transition hover:text-blue"
                    >
                      <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                      {place.name}
                    </a>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{place.text}</p>
                  <a
                    href={href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                  >
                    {place.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
              )
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-navy/10 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-ink">Other Popular Destinations</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {otherDestinations.map((place) => (
                <li key={place}>
                  <a
                    href={destinationPaths[place]}
                    title={sharedPageNotes[place]}
                    className="inline-flex items-center rounded-full border border-navy/12 bg-mist px-3.5 py-1.5 text-[13px] font-medium text-navy transition hover:border-blue/40 hover:bg-white"
                  >
                    {place}
                  </a>
                </li>
              ))}
            </ul>
            <a href="/destinations" className="btn-navy mt-6">
              Explore More Destinations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Plan Your Outstation Journey" title="Popular Cab Routes from Hyderabad" />
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Looking for outstation cab booking from Hyderabad? Explore popular travel routes and enquire
              about your preferred journey with SM Cabs and Tours.
            </p>
            <p className="mt-5 rounded-2xl bg-mist p-5 text-[14px] leading-relaxed text-slate">
              Looking for a Hyderabad to Tirupati cab, Hyderabad to Srisailam taxi or an outstation cab for
              another destination? Share your travel date, pickup point and trip requirements to enquire
              about your journey.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I would like to enquire about an outstation cab route.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About Your Route
            </a>
          </div>

          <ul className="grid gap-2.5 sm:grid-cols-2">
            {routes.map((place) => (
              <li key={place}>
                <a
                  href={destinationPaths[place]}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy transition hover:border-blue/40 hover:bg-mist"
                >
                  <span className="flex items-center gap-2.5">
                    <Route className="h-4 w-4 text-blue" aria-hidden="true" />
                    Hyderabad to {place}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate/50 transition group-hover:text-blue"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why" className="scroll-mt-20 bg-navy py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why Travel With Us?"
            title="Your Travel Plans Deserve the Right Attention"
            intro="We understand that every journey has different requirements. Our booking enquiry process is designed to help you communicate your travel plans clearly and discuss suitable arrangements."
            light
            center
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="rounded-2xl border border-white/12 bg-white/[0.06] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange/15">
                    <Icon className="h-5 w-5 text-orange" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section id="how-it-works" className="scroll-mt-20 bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Simple Booking Process"
            title="Book Your Journey in Three Easy Steps"
            center
          />

          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number} className="card relative">
                <span className="font-display text-3xl font-extrabold text-orange/80">{step.number}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-9 text-center">
            <a
              href={waLink(defaultEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Start Your Booking Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-20 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Choose Your Preferred Vehicle"
            title="Find a Vehicle That Matches Your Journey"
            intro="Choose your preferred vehicle category when submitting your travel enquiry. The starting rate for each category is shown below. Vehicle availability and suitability can be discussed during booking."
            center
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => {
              const Icon = vehicle.icon
              return (
                <article key={vehicle.title} className="card card-hover flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-ink">{vehicle.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                    <p className="mt-2 text-[13px] font-semibold text-blue">
                      Starting rate ₹{vehicle.rate} / km
                    </p>
                  </div>
                </article>
              )
            })}

            <article className="card flex flex-col justify-between bg-mist">
              <p className="text-sm leading-relaxed text-slate">
                Not sure which vehicle suits your group? Share your passenger count and travel plan and we
                will discuss the options.
              </p>
              <a
                href={waLink('Hello SM Cabs and Tours, I would like to enquire about vehicle availability.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire About Vehicle Availability
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 bg-mist py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading
            eyebrow="Have Questions?"
            title="Frequently Asked Questions About Cab Booking"
            center
          />

          <div className="mt-9 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-navy/10 bg-white px-5 py-4 open:border-navy/20"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-[15px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-blue transition group-open:rotate-45">
                    <span aria-hidden="true" className="text-lg leading-none">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 pr-10 text-sm leading-relaxed text-slate">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="scroll-mt-20 bg-navy py-16 sm:py-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.05] px-6 py-12 sm:px-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange/15 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="eyebrow text-orange">Your Next Journey Starts Here</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[34px]">
                Ready to Explore Somewhere New?
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                Whether it is a pilgrimage, an outstation journey, a family holiday or a sightseeing trip,
                let us help you plan your next travel experience.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                Share your destination and travel details with SM Cabs and Tours. Connect with us through
                WhatsApp to discuss your booking.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={waLink(defaultEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Your Cab Now
                </a>
                <a
                  href={waLink(defaultEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <a
                href={company.phoneHref}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-t border-navy/10 py-10">
        <div className="container-x grid gap-5 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Clear trip details', text: 'Share your plan and discuss the arrangements before you book.' },
            { icon: MapPin, title: 'Popular destinations', text: 'Telangana, Andhra Pradesh and South India travel enquiries.' },
            { icon: Users, title: 'Family and group travel', text: 'Vehicle preferences for small and large groups.' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
