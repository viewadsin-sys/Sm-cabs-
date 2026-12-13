import {
  ArrowRight,
  Car,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Route as RouteIcon,
  Send,
  Sparkles,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import ReturnRouteGroup from '../components/ReturnRouteGroup.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { localCabAreas } from '../data/localCabAreas.js'
import { airportAreas } from '../data/airportAreas.js'

const heroImage = '/images/services-hero-premium-cab-highway.webp'

const serviceSections = [
  {
    id: 'local-cabs',
    tag: 'Service 01',
    title: 'Local Cab Services in Hyderabad',
    image: '/images/local-cab-service-hyderabad-city.webp',
    alt: 'White hatchback cab on a Hyderabad city road with office buildings and trees behind',
    paragraphs: [
      'Looking for a local cab or taxi service in Hyderabad? SM Cabs & Tours accepts enquiries for local transportation, city travel, appointments, shopping trips and everyday journeys.',
      'Whether you need a cab for a short trip or want to discuss a longer city journey, share your pickup location, destination and travel schedule.',
    ],
    keywords: [
      'Cab Service Near Me',
      'Taxi Service Near Me',
      'Local Cabs in Hyderabad',
      'Cab Booking in Hyderabad',
      'Local Taxi Service',
      'City Cab Services',
      'Car Rental Near Me',
      'Call Taxi Near Me',
    ],
    cta: 'Enquire for Local Cabs',
    message: 'Hello SM Cabs and Tours, I would like to enquire about local cab services in Hyderabad.',
    more: {
      label: 'Read more about local cab services in Hyderabad',
      href: '/local-cab-services-hyderabad',
    },
    areas: localCabAreas,
    areasLabel: 'Local cab service pages',
  },
  {
    id: 'outstation-cabs',
    tag: 'Service 02',
    title: 'Outstation Cabs from Hyderabad',
    image: '/images/outstation-trip-scenic-indian-highway.webp',
    alt: 'White SUV travelling on a wide highway with palm trees and hills in the distance',
    paragraphs: [
      'Planning a trip outside Hyderabad? Enquire about outstation cab services for family travel, weekend getaways, business journeys and long-distance trips.',
      'Share your destination, travel dates, passenger count and preferred vehicle to discuss suitable arrangements.',
    ],
    keywords: [
      'Outstation Cabs from Hyderabad',
      'Outstation Taxi Near Me',
      'Hyderabad Outstation Taxi',
      'One Way Cab Services',
      'Round Trip Cab Booking',
      'Intercity Cab Services',
      'Outstation Car Rental',
    ],
    cta: 'Enquire for Outstation Trips',
    message: 'Hello SM Cabs and Tours, I would like to enquire about outstation cabs from Hyderabad.',
    more: {
      label: 'Read more about outstation cabs from Hyderabad',
      href: '/outstation-cabs-hyderabad',
    },
    routes: [
      { name: 'Hyderabad to Bangalore', href: '/hyderabad-to-bangalore-cab' },
      { name: 'Bangalore to Hyderabad', href: '/bangalore-to-hyderabad-cab' },
    ],
    routesLabel: 'Bangalore route pages',
  },
  {
    id: 'airport-transfers',
    tag: 'Service 03',
    title: 'Airport Pickup and Drop Services',
    image: '/images/airport-transfer-premium-car.webp',
    alt: 'Black sedan parked outside a modern airport terminal entrance',
    paragraphs: [
      'Planning an airport journey? Enquire about airport pickup and drop-off transportation based on your flight schedule and travel requirements.',
      'Share your pickup location, flight details and preferred travel time to discuss arrangements.',
    ],
    keywords: [
      'Airport Cab Near Me',
      'Hyderabad Airport Taxi',
      'Airport Transfer Services Hyderabad',
      'Airport Pickup and Drop',
      'Cab to Hyderabad Airport',
      'Airport Drop Taxi',
    ],
    cta: 'Enquire for Airport Transfers',
    message: 'Hello SM Cabs and Tours, I would like to enquire about airport pickup and drop services.',
    more: {
      label: 'Read more about airport cabs in Hyderabad',
      href: '/airport-cab-services-hyderabad',
    },
    areas: airportAreas,
    areasLabel: 'Airport cab service pages',
  },
]

const pilgrimagePlaces = [
  'Tirupati',
  'Srisailam',
  'Srikalahasti',
  'Mantralayam',
  'Yadagirigutta',
  'Annavaram',
  'Bhadrachalam',
  'Basara',
  'Vemulawada',
  'Mahanandi',
]

const holidayPlaces = [
  'Araku Valley',
  'Hampi',
  'Gokarna',
  'Udupi',
  'Madurai',
  'Kanyakumari',
  'Kumarakom',
  'Athirappilly',
  'Thanjavur',
]

const corporatePlaces = [
  'HITEC City',
  'Madhapur',
  'Gachibowli',
  'Financial District',
  'Kondapur',
  'Nanakramguda',
  'Raidurg',
  'Kukatpally',
  'Begumpet',
  'Banjara Hills',
  'Jubilee Hills',
  'Secunderabad',
]

const reasons = [
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Enquiries',
    text: 'Send your pickup point, destination and travel date in one message, and keep the conversation in one place.',
  },
  {
    icon: Sparkles,
    title: 'Multiple Travel Options',
    text: 'Choose between local cab enquiries, outstation trips, airport transfers, pilgrimage journeys and holidays.',
  },
  {
    icon: RouteIcon,
    title: 'Flexible Journey Planning',
    text: 'Discuss one-way, round-trip and multi-day travel plans based on your own schedule.',
  },
  {
    icon: Car,
    title: 'Preferred Vehicle Categories',
    text: 'Ask for a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus that fits your group and luggage.',
  },
  {
    icon: MapPin,
    title: 'Popular Destination Coverage',
    text: 'Enquire about journeys to well-known destinations across Telangana, Andhra Pradesh and South India.',
  },
  {
    icon: Send,
    title: 'Direct Booking Communication',
    text: 'Talk about fares, vehicle availability and pickup details directly with our team before you confirm.',
  },
]

const vehicles = [
  {
    name: 'Mini',
    href: '/hatchback-cab-hyderabad',
    rate: 12,
    text: 'A compact choice for short city trips and small groups.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    href: '/sedan-cab-hyderabad',
    rate: 14,
    text: 'Comfortable seating for city travel and airport transfers.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    href: '/suv-cab-hyderabad',
    rate: 18,
    text: 'More space for longer journeys and extra luggage.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    href: '/innova-cab-hyderabad',
    rate: 20,
    text: 'A roomy option for family travel and group outstation trips.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    href: '/tempo-traveller-cab-hyderabad',
    rate: 28,
    text: 'A larger vehicle for group journeys and multi-day tours.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
  },
  {
    name: 'Bus',
    href: '/bus-hire-hyderabad',
    rate: 38,
    text: 'A larger option for group travel, functions and events. Ask about 22, 40 and 45-50 seater buses.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Journey Details',
    text: 'Share your pickup point, destination, travel date and passenger details.',
    icon: MapPin,
  },
  {
    number: '02',
    title: 'Discuss Your Requirements',
    text: 'Discuss your travel requirements and estimated fare through WhatsApp.',
    icon: MessageCircle,
  },
  {
    number: '03',
    title: 'Confirm Your Booking',
    text: 'Confirm your booking after agreeing on the travel arrangements.',
    icon: Clock,
  },
]

const faqs = [
  {
    q: 'How can I book a cab with SM Cabs & Tours?',
    a: 'You can send your pickup location, destination, travel date and preferred vehicle through our WhatsApp enquiry option.',
  },
  {
    q: 'Do you provide local cab services in Hyderabad?',
    a: 'You can contact us to enquire about local cab booking and city travel arrangements in Hyderabad.',
  },
  {
    q: 'Can I enquire about outstation cabs?',
    a: 'Yes. Share your destination and travel requirements to discuss outstation cab arrangements.',
  },
  {
    q: 'Do you provide airport pickup and drop services?',
    a: 'You can enquire about airport transfers by sharing your pickup location and flight schedule.',
  },
  {
    q: 'Can I book a cab for Tirupati or Srisailam?',
    a: 'You can enquire about pilgrimage journeys to Tirupati, Srisailam and other popular temple destinations.',
  },
  {
    q: 'Can I request a one-way cab?',
    a: 'You can enquire about one-way travel arrangements by sharing your pickup and drop-off locations.',
  },
  {
    q: 'Which vehicles can I choose?',
    a: 'You can specify Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus as your preferred vehicle category, subject to availability.',
  },
  {
    q: 'How can I check the fare?',
    a: 'Share your journey details through WhatsApp to discuss the estimated fare.',
  },
]

function SectionLabel({ children, light = false }) {
  return <p className={`section-label ${light ? 'text-orange' : ''}`}>{children}</p>
}

function ServiceBlock({ service, index }) {
  const reversed = index % 2 === 1

  return (
    <div className="border-t border-navy/10 py-14 first:border-t-0 first:pt-0 sm:py-16 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className={reversed ? 'lg:order-2' : ''}>
          <figure className="zoom-parent group relative overflow-hidden rounded-[28px] border border-navy/10">
            <img
              src={service.image}
              alt={service.alt}
              width="1184"
              height="880"
              loading="lazy"
              className="h-[260px] w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-[360px] lg:h-[420px]"
            />
            <span className="absolute left-5 top-5 rounded-full bg-navy/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
              {service.tag}
            </span>
          </figure>
        </Reveal>

        <Reveal delay={100} className={reversed ? 'lg:order-1' : ''}>
          <h2 className="display-title">{service.title}</h2>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate sm:text-base">
            {service.paragraphs.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${service.title} enquiry types`}>
            {service.keywords.map((keyword) => (
              <li
                key={keyword}
                className="rounded-full border border-navy/12 bg-mist px-3 py-1.5 text-[11.5px] font-medium text-navy/75"
              >
                {keyword}
              </li>
            ))}
          </ul>

          <a
            href={waLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-7"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {service.cta}
          </a>

          {service.more && (
            <p className="mt-4 text-sm">
              <a
                href={service.more.href}
                className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
              >
                {service.more.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          )}

          {service.routes && (
            <div className="mt-5 rounded-2xl border border-navy/10 bg-mist px-4 py-3.5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
                {service.routesLabel || 'Route pages'}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5">
                {service.routes.map((route) => (
                  <li key={route.href}>
                    <a
                      href={route.href}
                      className="text-[13px] font-medium text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
                    >
                      {route.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {service.areas && (
            <div className="mt-5 rounded-2xl border border-navy/10 bg-mist px-4 py-3.5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
                {service.areasLabel || 'Local cab service pages'}
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5">
                {service.areas.map((area) => (
                  <li key={area.slug}>
                    <a
                      href={area.href}
                      className="text-[13px] font-medium text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
                    >
                      {area.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  )
}

function DestinationCard({ tag, title, intro, image, alt, places, cta, message, reverse, more }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
      <Reveal className={reverse ? 'lg:order-2' : ''}>
        <figure className="zoom-parent group relative overflow-hidden rounded-[28px] border border-navy/10">
          <img
            src={image}
            alt={alt}
            width="1184"
            height="880"
            loading="lazy"
            className="h-[280px] w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-[380px]"
          />
          <span className="absolute left-5 top-5 rounded-full bg-navy/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            {tag}
          </span>
        </figure>
      </Reveal>

      <Reveal delay={100}>
        <h2 className="display-title">{title}</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p>

        <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-5">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
            Popular destinations
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {places.map((place) => (
              <li
                key={place}
                className="rounded-full bg-mist px-3 py-1.5 text-[12px] font-medium text-navy"
              >
                {place}
              </li>
            ))}
          </ul>
        </div>

        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {cta}
        </a>

        {more && (
          <p className="mt-4 text-sm">
            <a
              href={more.href}
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
            >
              {more.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
        )}
      </Reveal>
    </div>
  )
}

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Premium white SUV with a driver on a palm-lined South Indian highway at golden hour"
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
              <li className="text-white/85">Services</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Our Travel Services
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[60px]"
              style={{ animationDelay: '130ms' }}
            >
              Cab Services Designed Around Your Journey
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Explore convenient travel options with SM Cabs &amp; Tours. From local cab booking and airport
              transfers to outstation journeys, pilgrimage tours and holiday packages, enquire about travel
              arrangements that suit your requirements.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab
              </a>
              <a href="#service-list" className="btn-light">
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service list: local, outstation, airport */}
      <section id="service-list" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionLabel>What We Offer</SectionLabel>
            <h2 className="mt-3 display-title max-w-3xl">Travel Options for Every Kind of Journey</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate sm:text-base">
              Choose the service that matches your trip. Each option starts with a simple WhatsApp enquiry, so
              you can discuss the details before you decide. To know more about the company, read{' '}
              <a href="/about" className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy">
                about SM Cabs &amp; Tours
              </a>{' '}
              or return to the{' '}
              <a href="/" className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy">
                home page
              </a>
              .
            </p>
          </Reveal>

          <div className="mt-10">
            {serviceSections.map((service, index) => (
              <ServiceBlock key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Pilgrimage tours */}
      <section id="pilgrimage-tours" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <DestinationCard
            tag="Service 04"
            title="Pilgrimage Cab Services for Spiritual Journeys"
            intro="Plan your temple visits and spiritual journeys with SM Cabs & Tours. Enquire about travel arrangements to popular pilgrimage destinations across Andhra Pradesh and Telangana."
            image="/images/srikalahasti-temple-tour.webp"
            alt="South Indian temple gopuram with carved pillars and a stone courtyard"
            places={pilgrimagePlaces}
            cta="Plan Your Pilgrimage Trip"
            message="Hello SM Cabs and Tours, I would like to plan a pilgrimage cab journey."
            more={{
              label: 'Read more about pilgrimage tours from Hyderabad',
              href: '/pilgrimage-tour-packages-hyderabad',
            }}
          />
        </div>
      </section>

      {/* Holiday packages */}
      <section id="holiday-packages" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <DestinationCard
            tag="Service 05"
            title="Explore Holiday Destinations Across South India"
            intro="Discover scenic destinations, hill stations, beaches, historical landmarks and family holiday locations. Enquire about travel arrangements for destinations such as these, and share your preferred destinations and travel schedule to discuss a holiday itinerary."
            image="/images/araku-valley-tour-destination.webp"
            alt="Green coffee plantation hills with light mist in the Araku Valley"
            places={holidayPlaces}
            cta="Enquire About Holiday Travel"
            message="Hello SM Cabs and Tours, I would like to enquire about a holiday trip in South India."
            more={{
              label: 'Read more about holiday packages from Hyderabad',
              href: '/holiday-packages-from-hyderabad',
            }}
            reverse
          />
        </div>
      </section>

      {/* Corporate cab services */}
      <section id="corporate-cabs" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <DestinationCard
            tag="Service 06"
            title="Corporate Cab Services for Offices and Teams"
            intro="Enquire about transportation for your company. SM Cabs & Tours accepts corporate cab enquiries for employee pickup and drop, daily office commuting, guest travel and business meeting journeys in Hyderabad and nearby business areas."
            image="/images/corporate-office-campus-cab.webp"
            alt="White cab waiting outside a modern glass office campus"
            places={corporatePlaces}
            cta="Request Corporate Enquiry"
            message="Hello SM Cabs and Tours, I would like to enquire about corporate cab services for our company."
            more={{
              label: 'Read more about corporate cab services in Hyderabad',
              href: '/corporate-cab-services-hyderabad',
            }}
          />
        </div>
      </section>

      {/* Why choose our services */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionLabel>Why Choose Our Services</SectionLabel>
            <h2 className="mt-3 display-title max-w-3xl">
              Travel Planning That Starts With Your Requirements
            </h2>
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

      {/* Return journeys to Hyderabad */}
      <ReturnRouteGroup
        label="One-Way Routes Into Hyderabad"
        intro="Some journeys end in Hyderabad. These route pages cover the return direction, for travel from a nearby city or temple town back to the city."
        tone="mist"
      />

      {/* Vehicle preferences */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionLabel>Vehicle Preferences</SectionLabel>
            <h2 className="mt-3 display-title max-w-3xl">Choose Your Preferred Vehicle</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate sm:text-base">
              Tell us the category you prefer for your journey. Vehicle availability and suitability are
              subject to confirmation at the time of booking.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal
                key={vehicle.name}
                delay={index * 60}
                className={index < 2 ? 'lg:col-span-1' : ''}
              >
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <a href={vehicle.href} className="block overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-48"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-navy">
                      <a href={vehicle.href} className="transition hover:text-blue">
                        {vehicle.name}
                      </a>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{vehicle.text}</p>
                    <p className="mt-2 text-[13px] font-semibold text-blue">
                      Starting rate ₹{vehicle.rate} / km
                    </p>
                    <a
                      href={vehicle.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      View {vehicle.name} cab page
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <p className="mt-auto" />
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to check availability for the ${vehicle.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      Check availability
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={300}>
              <div className="flex h-full flex-col justify-center rounded-2xl bg-navy p-6">
                <Users className="h-6 w-6 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Not sure which vehicle fits?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Share your passenger count and luggage details. We will help you discuss a suitable
                  category for your journey.
                </p>
                <a
                  href={waLink(defaultEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 self-start"
                >
                  Check Vehicle Availability
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section id="how-it-works" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionLabel>How Booking Works</SectionLabel>
            <h2 className="mt-3 display-title max-w-3xl">Book Your Journey in Three Simple Steps</h2>
          </Reveal>

          <div className="relative mt-10">
            <div className="absolute left-0 top-[27px] hidden h-px w-full bg-navy/20 md:block" aria-hidden="true" />

            <ol className="grid gap-0 md:grid-cols-3 md:gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <Reveal
                    as="li"
                    key={step.number}
                    delay={index * 90}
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
                      <h3 className="flex items-start gap-2 font-display text-lg font-bold text-navy sm:text-xl md:items-center">
                        <Icon className="mt-1 h-4 w-4 shrink-0 text-blue md:hidden" aria-hidden="true" />
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </ol>
          </div>

          <Reveal delay={120}>
            <div className="mt-10">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-navy">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Start Your Booking Enquiry
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionLabel>Questions</SectionLabel>
            <h2 className="mt-3 display-title">Frequently Asked Questions About Our Cab Services</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question? Send it to us on WhatsApp and we will reply with the details.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about your cab services.')}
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
          src="/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp"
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
            <SectionLabel light>Let&apos;s Plan Your Journey</SectionLabel>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Wherever You Want to Go, Let&apos;s Plan Your Journey.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              From nearby cab bookings to long-distance journeys, SM Cabs &amp; Tours is ready to hear about
              your travel requirements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab on WhatsApp
              </a>
              <a href="/about" className="btn-light">
                Learn About Us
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
