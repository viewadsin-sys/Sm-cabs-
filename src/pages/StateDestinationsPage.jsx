import { useState } from 'react'
import {
  ArrowRight,
  Car,
  Check,
  ChevronRight,
  Compass,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import StateDestinationCard from '../components/StateDestinationCard.jsx'
import { company, waLink } from '../config/company.js'
import { stateDirectory, statePageSlugs } from '../data/statePages.js'

const journeyTypes = ['One Way', 'Round Trip', 'Local Sightseeing', 'Multi-Day']
const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']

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
    icon: RouteIcon,
    title: 'Outstation Cab Enquiries',
    text: 'Send your destination and travel date, and our team replies with the options.',
  },
  {
    icon: Compass,
    title: 'One-Way Travel Enquiries',
    text: 'Ask about a single journey from Hyderabad to your chosen place.',
  },
  {
    icon: Car,
    title: 'Round-Trip Travel Enquiries',
    text: 'Ask about a return journey with your own dates and stops.',
  },
  {
    icon: Landmark,
    title: 'Local Sightseeing Enquiries',
    text: 'Ask about local transport to the sights in and around a town.',
  },
  {
    icon: Users,
    title: 'Multiple Vehicle Categories',
    text: 'Ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus for your group.',
  },
  {
    icon: Phone,
    title: 'Direct WhatsApp Communication',
    text: 'Talk to our team on WhatsApp or by phone for the details of your journey.',
  },
]

const stepsFor = (stateName) => [
  {
    number: '01',
    title: 'Choose Your Destination',
    text: `Browse the ${stateName} destination cards and select your preferred location.`,
  },
  {
    number: '02',
    title: 'Share Your Travel Details',
    text: 'Provide your pickup location, travel date, journey type and vehicle preference.',
  },
  {
    number: '03',
    title: 'Confirm Your Booking',
    text: 'Discuss your requirements with our team and confirm the booking directly.',
  },
]

function errorText(id, errors, field) {
  if (!errors[field]) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
      {errors[field]}
    </p>
  )
}

function StateEnquiryForm({ state }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    destination: '',
    pickup: 'Hyderabad',
    travelDate: '',
    journeyType: '',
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
    if (!form.destination) next.destination = 'Please select a destination.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < new Date().toISOString().slice(0, 10))
      next.travelDate = 'Please select today or a later date.'
    if (!form.journeyType) next.journeyType = 'Please choose a journey type.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setStatus('Please check the highlighted fields and send the enquiry again.')
      document.getElementById(`state-dir-${firstError}`)?.focus()
      return
    }

    const lines = [
      `Hello SM Cabs & Tours,\n\nI would like to enquire about a ${state.name} trip from Hyderabad.`,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Destination: ${form.destination}`,
      `Pickup Location: ${form.pickup || 'Hyderabad'}`,
      `Travel Date: ${form.travelDate}`,
      `Journey Type: ${form.journeyType}`,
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
        <label className="label" htmlFor="state-dir-name">
          Full Name
        </label>
        <input
          id="state-dir-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'state-dir-name-error' : undefined}
        />
        {errorText('state-dir-name-error', errors, 'name')}
      </div>

      <div>
        <label className="label" htmlFor="state-dir-mobile">
          Mobile Number
        </label>
        <input
          id="state-dir-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'state-dir-mobile-error' : undefined}
        />
        {errorText('state-dir-mobile-error', errors, 'mobile')}
      </div>

      <div>
        <label className="label" htmlFor="state-dir-destination">
          Destination
        </label>
        <select
          id="state-dir-destination"
          value={form.destination}
          onChange={update('destination')}
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? 'state-dir-destination-error' : undefined}
        >
          <option value="">Select a destination</option>
          {state.destinations.map((place) => (
            <option key={place.href} value={place.name}>
              {place.name}
            </option>
          ))}
        </select>
        {errorText('state-dir-destination-error', errors, 'destination')}
      </div>

      <div>
        <label className="label" htmlFor="state-dir-pickup">
          Pickup Location
        </label>
        <input
          id="state-dir-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'state-dir-pickup-error' : undefined}
        />
        {errorText('state-dir-pickup-error', errors, 'pickup')}
      </div>

      <div>
        <label className="label" htmlFor="state-dir-travelDate">
          Travel Date
        </label>
        <input
          id="state-dir-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? 'state-dir-travelDate-error' : undefined}
        />
        {errorText('state-dir-travelDate-error', errors, 'travelDate')}
      </div>

      <div>
        <label className="label" htmlFor="state-dir-journeyType">
          Journey Type
        </label>
        <select
          id="state-dir-journeyType"
          value={form.journeyType}
          onChange={update('journeyType')}
          className={inputClass('journeyType')}
          aria-invalid={errors.journeyType ? 'true' : undefined}
          aria-describedby={errors.journeyType ? 'state-dir-journeyType-error' : undefined}
        >
          <option value="">Select journey type</option>
          {journeyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('state-dir-journeyType-error', errors, 'journeyType')}
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="state-dir-vehicle">
          Vehicle Preference
        </label>
        <select
          id="state-dir-vehicle"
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
        <label className="label" htmlFor="state-dir-requirements">
          Additional Requirements
        </label>
        <textarea
          id="state-dir-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="For example, a temple stop, a group of six pilgrims or extra luggage."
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

export default function StateDestinationsPage({ state }) {
  const whatsappNow = waLink(
    `Hello SM Cabs & Tours, I would like to enquire about a trip to ${state.name} from Hyderabad.`,
  )

  const relatedStates = stateDirectory.map((item) => ({
    ...item,
    available: statePageSlugs.includes(item.slug),
    current: item.slug === state.slug,
  }))
  const openStates = relatedStates.filter((item) => item.available).length
  const steps = stepsFor(state.name)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={state.heroImage}
          alt={state.heroAlt}
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/60 to-navy/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-navy/10 to-navy/30" />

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
              <li>
                <a href="/destinations" className="transition hover:text-orange">
                  Destinations
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">{state.name}</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-3xl">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              {state.name} Tour Destinations
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[44px] lg:text-[52px]"
              style={{ animationDelay: '130ms' }}
            >
              Explore {state.name} with SM Cabs &amp; Tours
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              {state.heroText}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '320ms' }}
            >
              <a href="#destinations" className="btn-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Destinations
              </a>
              <a href="#enquiry" className="btn-light">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab
              </a>
            </div>

            <div
              className="animate-fade-up mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85"
              style={{ animationDelay: '380ms' }}
            >
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 font-semibold transition hover:text-orange"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <span className="text-white/60">Your Journey, Our Responsibility.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            `${state.destinations.length} Destination Routes`,
            'Temple and Heritage Trips',
            'Hyderabad Pickup',
            'WhatsApp Booking Support',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">{state.name}, India</p>
            <h2 className="mt-3 display-title">{state.introTitle}</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              {state.introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}

              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {state.introHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-[13px] leading-relaxed text-slate">
                Route, travel time and fare depend on your pickup point, the stops you plan and the
                vehicle, so no distance, timing or price is fixed on this page.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#destinations" className="btn-primary">
                View Destinations
              </a>
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/15 px-5 py-3 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-mist"
              >
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={state.introImage}
                alt={state.introAlt}
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">
                  Destination Routes
                </p>
                <p className="mt-1 text-sm font-semibold text-navy">
                  {state.destinations.length} cab services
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

      {/* Destinations */}
      <section id="destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Destination Directory</p>
            <h2 className="mt-3 display-title">Popular Tourist Destinations in {state.name}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              {state.destinationsNote}
            </p>
          </Reveal>

          <div className={`mt-9 grid gap-5 sm:grid-cols-2 ${state.gridClass}`}>
            {state.destinations.map((destination, index) => (
              <Reveal key={destination.href} delay={index * 25}>
                <StateDestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12.5px] leading-relaxed text-slate">
              These are separate destinations, and each one has its own page. Temple timings, entry
              and the fare are managed by the authorities and by our team, so please confirm them
              during the enquiry.
            </p>
            <a
              href={whatsappNow}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask About a Destination
            </a>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Travel Your Way</p>
            <h2 className="mt-3 display-title">{state.whyTitle}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your plan with our team. These are the enquiry options you can ask about.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <Reveal key={reason.title} delay={index * 45}>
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

      {/* Hyderabad pickup */}
      <section id="pickup-locations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Pickup in Hyderabad</p>
            <h2 className="mt-3 display-title">Start Your {state.name} Journey from Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              You can enquire about pickup from your preferred Hyderabad location. These are common
              areas that travellers ask about. Tell us your street, your colony or a nearby landmark
              so the pickup point can be discussed.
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

          <div className="mt-5 flex flex-col gap-4 rounded-xl border border-orange/30 bg-orange/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12.5px] leading-relaxed text-navy">
              These areas are examples only. The exact pickup point and the pickup arrangements must
              be confirmed during the enquiry.
            </p>
            <a
              href={whatsappNow}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              Plan Your Journey
            </a>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose Your Travel Vehicle</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose a category while sending your enquiry. Our team confirms the vehicle options
              available for your travel dates.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 45}>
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
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={230}>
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
                    `Hello SM Cabs & Tours, I would like to enquire about vehicles for a trip to ${state.name} from Hyderabad.`,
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

      {/* How to book */}
      <section id="how-to-book" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">Book Your {state.name} Cab in Three Steps</h2>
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

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">WhatsApp Enquiry</p>
            <h2 className="mt-3 display-title">Plan Your {state.name} Trip</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Fill in your travel details and send the enquiry on WhatsApp. Our team replies with the
              available options, the fare and the next steps.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Choose a destination from the list of {state.destinations.length} places.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add a pickup landmark in Hyderabad for your journey.
              </li>
              <li className="flex items-start gap-2.5">
                <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell our team the places you want to see in and around the destination.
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
              <StateEnquiryForm state={state} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions About {state.name} Travel</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have another question about a destination? Send it to us on WhatsApp.
            </p>
            <a
              href={whatsappNow}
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
              {state.faqs.map((faq) => (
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

      {/* Related states */}
      <section id="related-states" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">More State Directories</p>
            <h2 className="mt-3 display-title">Explore More Destinations Across South India</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              {openStates === relatedStates.length
                ? 'All six state directories are open now. Choose a state to see its destinations.'
                : `${openStates} state directories are open now. The other state pages are in preparation, so they are marked as coming soon.`}
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedStates.map((item, index) => {
              const isCurrent = item.current
              const href = `/destinations/${item.slug}`
              const inner = (
                <>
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
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-[15.5px] font-bold text-navy">{item.name}</h3>
                      {isCurrent ? (
                        <span className="rounded-full bg-orange/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-slate">
                      {item.text}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue">
                      {item.available ? 'View state page' : 'Coming soon'}
                      {item.available ? (
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : null}
                    </span>
                  </div>
                </>
              )

              return (
                <Reveal key={item.slug} delay={index * 35}>
                  {item.available ? (
                    <a
                      href={href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-mist transition duration-300 hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-navy/20 bg-mist/60">
                      {inner}
                    </div>
                  )}
                </Reveal>
              )
            })}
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
          src={state.ctaImage}
          alt={state.ctaAlt}
          width="1184"
          height="880"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">{state.name} Travel</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Ready to Explore {state.name}?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Choose your destination and contact SM Cabs &amp; Tours to plan your journey from
              Hyderabad.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={company.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <a href="#destinations" className="btn-light">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Destinations
              </a>
              <a
                href={whatsappNow}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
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
