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
import { localCabAreas } from '../data/localCabAreas.js'

const heroImage = '/images/local-cab-hero-hyderabad-city.webp'
const ctaImage = '/images/local-cab-cta-hyderabad-skyline.webp'

const heroHighlights = [
  'Point-to-Point Rides',
  'Hourly Cab Rentals',
  'Full-Day Cab Rentals',
  'Corporate Travel',
]

const localServices = [
  {
    id: 'point-to-point',
    tag: 'Service A',
    title: 'Convenient Point-to-Point City Travel',
    image: '/images/point-to-point-city-cab.webp',
    alt: 'White sedan cab waiting beside a city street with modern buildings behind it',
    paragraphs: [
      'Need a cab to travel between two locations in Hyderabad? Enquire about point-to-point cab services for personal visits, shopping, appointments, business meetings and everyday transportation.',
    ],
    highlights: [
      'Pickup and drop location selection.',
      'Travel date and time preferences.',
      'Multiple vehicle categories.',
      'WhatsApp booking enquiries.',
    ],
    cta: 'Book a Point-to-Point Cab',
    message:
      'Hello SM Cabs and Tours, I would like to book a point-to-point local cab in Hyderabad.',
  },
  {
    id: 'hourly',
    tag: 'Service B',
    title: 'Book a Cab by the Hour',
    image: '/images/hourly-cab-rental-city-stops.webp',
    alt: 'Silver sedan cab parked outside a shopping mall entrance in the city',
    paragraphs: [
      'Need a vehicle for multiple stops or several hours of city travel? Enquire about hourly cab rental options in Hyderabad.',
      'Whether you have appointments at different locations, shopping plans or multiple city visits, share your expected booking duration and travel requirements with our team.',
    ],
    highlights: [
      'Hourly booking enquiries.',
      'Multiple-stop travel requirements.',
      'Flexible travel schedule enquiries.',
      'Different vehicle categories.',
    ],
    cta: 'Enquire About Hourly Rentals',
    message: 'Hello SM Cabs and Tours, I would like to enquire about hourly cab rentals in Hyderabad.',
  },
  {
    id: 'full-day',
    tag: 'Service C',
    title: 'Full-Day Cab Rentals in Hyderabad',
    image: '/images/full-day-cab-family-city.webp',
    alt: 'White SUV cab waiting on a tree-lined avenue with a family and bags beside it',
    paragraphs: [
      'Planning a complete day of city travel? Enquire about full-day cab rental options for personal commitments, family outings, shopping, meetings and multiple-location visits.',
      'Share your preferred date, expected duration, pickup location and travel plan to discuss the available options.',
    ],
    highlights: [
      'Full-day rental enquiries.',
      'Multiple-location city travel.',
      'Family and personal travel.',
      'Vehicle selection.',
    ],
    cta: 'Book a Full-Day Cab',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a full-day cab rental in Hyderabad.',
  },
  {
    id: 'corporate',
    tag: 'Service D',
    title: 'Corporate Cab Services for Business Travel',
    image: '/images/corporate-cab-business-travel.webp',
    alt: 'Business traveller stepping into a sedan cab outside a modern office building',
    paragraphs: [
      'Businesses and professionals may require convenient transportation for office visits, meetings, client appointments and other work-related journeys.',
      'SM Cabs & Tours accepts enquiries for corporate transportation requirements across Hyderabad and surrounding areas.',
    ],
    highlights: [
      'Business meeting transportation.',
      'Office-related travel enquiries.',
      'Individual employee travel requirements.',
      'Corporate booking discussions.',
      'Custom transportation enquiries.',
    ],
    cta: 'Enquire About Corporate Cabs',
    message: 'Hello SM Cabs and Tours, I would like to discuss a corporate cab requirement in Hyderabad.',
  },
]

const vehicles = [
  {
    name: 'Mini',
    rate: 12,
    text: 'A compact option for short city trips and smaller groups.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    rate: 14,
    text: 'A comfortable choice for city travel and airport journeys.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    rate: 18,
    text: 'More room for luggage and longer days of travel.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a mountain road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    rate: 20,
    text: 'A roomy category for family or group travel.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    rate: 28,
    text: 'A larger vehicle for group bookings.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
  },
  {
    name: 'Bus',
    rate: 38,
    text: 'A larger option for group travel, functions and events. Ask about 22, 40 and 45-50 seater buses.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const benefits = [
  {
    icon: RouteIcon,
    title: 'Multiple Booking Options',
    text: 'Enquire about point-to-point, hourly and full-day rentals.',
  },
  {
    icon: Building2,
    title: 'Corporate Travel Enquiries',
    text: 'Discuss transportation needs for business travel.',
  },
  {
    icon: Car,
    title: 'Multiple Vehicle Categories',
    text: 'Explore available vehicle options for your journey.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad and Surrounding Areas',
    text: 'Send pickup and destination details for coverage confirmation.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    text: 'Connect with the team directly through WhatsApp.',
  },
  {
    icon: Users,
    title: 'Personalised Travel Enquiries',
    text: 'Share your specific journey requirements with our team.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Choose Your Booking Type',
    text: 'Select point-to-point, hourly, full-day or corporate travel.',
  },
  {
    number: '02',
    title: 'Share Your Journey Details',
    text: 'Provide pickup, destination, date, time and other requirements.',
  },
  {
    number: '03',
    title: 'Select Your Vehicle',
    text: 'Choose your preferred vehicle category.',
  },
  {
    number: '04',
    title: 'Confirm Through WhatsApp',
    text: 'Discuss availability and applicable fares with the team before confirming your booking.',
  },
]

const faqs = [
  {
    q: 'Do you provide local cab services in Hyderabad?',
    a: 'SM Cabs & Tours accepts enquiries for local cab transportation across Hyderabad and surrounding areas.',
  },
  {
    q: 'Can I book a cab for point-to-point travel?',
    a: 'Yes. Share your pickup and drop locations, preferred travel date and vehicle preference to enquire about a point-to-point ride.',
  },
  {
    q: 'Do you offer hourly cab rentals in Hyderabad?',
    a: 'You can enquire about hourly cab rental options by sharing your expected booking duration and travel requirements.',
  },
  {
    q: 'Can I book a cab for a full day?',
    a: 'Yes. You can enquire about full-day cab rental requirements and discuss the applicable booking details with our team.',
  },
  {
    q: 'Do you provide corporate cab services?',
    a: 'You can contact SM Cabs & Tours to discuss corporate and business transportation requirements.',
  },
  {
    q: 'Which vehicle options are available?',
    a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability is subject to confirmation.',
  },
  {
    q: 'Do you provide cab services outside Hyderabad?',
    a: 'SM Cabs & Tours accepts enquiries for Hyderabad and surrounding areas. Share your locations to confirm service coverage.',
  },
  {
    q: 'How can I check local cab rental prices?',
    a: 'Send your booking type, pickup location, destination, travel date and vehicle preference through WhatsApp to enquire about the applicable fare.',
  },
  {
    q: 'Can I book a cab for multiple stops?',
    a: 'Share your planned stops and expected duration with our team to discuss a suitable booking option.',
  },
  {
    q: 'How do I confirm my booking?',
    a: 'Contact our team through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
  },
]

const bookingTypes = [
  'Point-to-Point Ride',
  'Hourly Rental',
  'Full-Day Rental',
  'Corporate Travel',
  'Other Requirements',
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

function LocalCabForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: '',
    drop: '',
    date: '',
    time: '',
    passengers: '',
    bookingType: '',
    vehicle: '',
    duration: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const needsDuration = form.bookingType === 'Hourly Rental' || form.bookingType === 'Full-Day Rental'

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
    if (!form.drop.trim()) next.drop = 'Please enter your drop location.'
    if (!form.date) next.date = 'Please select your travel date.'
    if (!form.time) next.time = 'Please select your pickup time.'
    if (!form.bookingType) next.bookingType = 'Please choose a booking type.'
    if (needsDuration && !form.duration.trim())
      next.duration = 'Please share the expected booking duration.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`local-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about local cab services in Hyderabad.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Pickup location: ${form.pickup}`,
      `Drop location: ${form.drop}`,
      `Travel date: ${form.date}`,
      `Pickup time: ${form.time}`,
      form.bookingType && `Booking type: ${form.bookingType}`,
      needsDuration && `Expected booking duration: ${form.duration}`,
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
      <p id={`local-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="local-name">
          Full Name
        </label>
        <input
          id="local-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'local-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="local-mobile">
          Mobile Number
        </label>
        <input
          id="local-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'local-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor="local-pickup">
          Pickup Location
        </label>
        <input
          id="local-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Gachibowli"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? 'local-pickup-error' : undefined}
        />
        {errorText('pickup')}
      </div>

      <div>
        <label className="label" htmlFor="local-drop">
          Drop Location
        </label>
        <input
          id="local-drop"
          type="text"
          value={form.drop}
          onChange={update('drop')}
          placeholder="For example, Secunderabad"
          className={inputClass('drop')}
          aria-invalid={errors.drop ? 'true' : undefined}
          aria-describedby={errors.drop ? 'local-drop-error' : undefined}
        />
        {errorText('drop')}
      </div>

      <div>
        <label className="label" htmlFor="local-date">
          Travel Date
        </label>
        <input
          id="local-date"
          type="date"
          value={form.date}
          onChange={update('date')}
          className={inputClass('date')}
          aria-invalid={errors.date ? 'true' : undefined}
          aria-describedby={errors.date ? 'local-date-error' : undefined}
        />
        {errorText('date')}
      </div>

      <div>
        <label className="label" htmlFor="local-time">
          Pickup Time
        </label>
        <input
          id="local-time"
          type="time"
          value={form.time}
          onChange={update('time')}
          className={inputClass('time')}
          aria-invalid={errors.time ? 'true' : undefined}
          aria-describedby={errors.time ? 'local-time-error' : undefined}
        />
        {errorText('time')}
      </div>

      <div>
        <label className="label" htmlFor="local-bookingType">
          Booking Type
        </label>
        <select
          id="local-bookingType"
          value={form.bookingType}
          onChange={update('bookingType')}
          className={inputClass('bookingType')}
          aria-invalid={errors.bookingType ? 'true' : undefined}
          aria-describedby={errors.bookingType ? 'local-bookingType-error' : undefined}
        >
          <option value="">Select booking type</option>
          {bookingTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {errorText('bookingType')}
      </div>

      <div>
        <label className="label" htmlFor="local-passengers">
          Number of Passengers
        </label>
        <select
          id="local-passengers"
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

      {needsDuration && (
        <div className="sm:col-span-2">
          <label className="label" htmlFor="local-duration">
            Expected Booking Duration
          </label>
          <input
            id="local-duration"
            type="text"
            value={form.duration}
            onChange={update('duration')}
            placeholder="For example, about 4 hours"
            className={inputClass('duration')}
            aria-invalid={errors.duration ? 'true' : undefined}
            aria-describedby={errors.duration ? 'local-duration-error' : undefined}
          />
          {errorText('duration')}
        </div>
      )}

      <div>
        <label className="label" htmlFor="local-vehicle">
          Preferred Vehicle
        </label>
        <select id="local-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((vehicle) => (
            <option key={vehicle}>{vehicle}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="local-requirements">
          Additional Requirements
        </label>
        <textarea
          id="local-requirements"
          rows="3"
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="Tell us about multiple stops, timing or any other requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Booking Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. No information is stored on this website.
          Vehicle availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function LocalCabServices() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="White sedan cab on a Hyderabad city road at dusk with modern office towers behind"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/45" />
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
              <li className="text-white/85">Local Cab Services</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Local Cab Services in Hyderabad
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]"
              style={{ animationDelay: '130ms' }}
            >
              Local Cab Services in Hyderabad for Every Journey
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              Whether you need a cab for a short city ride, an hourly rental, a full-day journey or
              corporate transportation, SM Cabs &amp; Tours makes it easy to enquire about local cab
              services across Hyderabad and surrounding areas.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to book a local cab in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book a Local Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about a local cab booking in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                WhatsApp Us
              </a>
            </div>

            <p className="animate-fade-up mt-4 text-[13px] text-white/60" style={{ animationDelay: '400ms' }}>
              Prefer to share details in one step?{' '}
              <a href="#local-enquiry" className="font-semibold text-orange underline underline-offset-4">
                Use the booking form
              </a>
              .
            </p>

            <ul
              className="animate-fade-up mt-6 grid max-w-xl gap-2.5 sm:grid-cols-2"
              style={{ animationDelay: '440ms' }}
            >
              {heroHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[13px] font-medium text-white/85">
                  <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="local-enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Local Booking Enquiry</p>
            <h2 className="mt-3 display-title">Book Your Local Cab in Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your journey details and connect with our team through WhatsApp.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your date, pickup time and expected duration.
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share pickup and drop locations in Hyderabad.
              </li>
              <li className="flex items-start gap-2.5">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell us your preferred vehicle category.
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
              <LocalCabForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About our local cab services */}
      <section id="about-local" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Our Local Cab Services</p>
            <h2 className="mt-3 display-title">Your Local Travel Partner in Hyderabad</h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                Travelling around Hyderabad can involve different transportation requirements, from
                short-distance city journeys to extended hourly bookings and full-day travel.
              </p>
              <p>
                SM Cabs &amp; Tours offers local cab booking enquiries for individuals, families and
                businesses across Hyderabad and surrounding areas.
              </p>
              <p>
                Whether you need transportation between two locations, a cab for a few hours, a vehicle
                for a full day or travel support for corporate requirements, you can share your journey
                details with our team and enquire about a suitable option.
              </p>
              <p>
                We make it convenient to communicate your travel requirements and discuss vehicle
                availability and applicable fares through WhatsApp. You can also read more about our{' '}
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
                </a>{' '}
                or the{' '}
                <a
                  href="/destinations"
                  className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
                >
                  destinations we travel to
                </a>
                .
              </p>
            </div>

            <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire About a Local Cab
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/local-cab-service-hyderabad-city.webp"
                alt="White city cab on a road with office buildings and trees in Hyderabad"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Five local services */}
      <section id="local-services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Our Local Cab Services"
              title="Local Travel Options for City Journeys"
              intro="Choose the booking type that fits your day. Each option starts with a simple enquiry, so the details can be discussed before you confirm."
            />
          </Reveal>

          <div className="mt-10 space-y-6 lg:space-y-8">
            {localServices.map((service, index) => {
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

                      <ul className="mt-4 space-y-1.5">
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

            <Reveal>
              <article className="grid overflow-hidden rounded-[28px] bg-navy lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div className="p-6 sm:p-8 lg:p-10">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                    Service E
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    Have a Different Local Travel Requirement?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    Every journey is different. If your transportation requirement does not fit into a
                    standard point-to-point, hourly or full-day booking, contact our team with your travel
                    details.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    Enquire about personal travel, family transportation, multiple stops or other local
                    cab requirements.
                  </p>
                  <a
                    href={waLink(
                      'Hello SM Cabs and Tours, I have a different local travel requirement in Hyderabad.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-6"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Discuss Your Travel Requirement
                  </a>
                </div>
                <figure className="zoom-parent group h-full overflow-hidden">
                  <img
                    src="/images/local-cab-driver-ready.webp"
                    alt="Driver in a white shirt standing beside a clean white cab on a city street"
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-72 lg:h-full"
                  />
                </figure>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Vehicle Options"
              title="Choose a Vehicle for Your Journey"
              intro="Select your preferred vehicle category while sending your enquiry. Vehicle availability and booking details will be confirmed by our team."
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
                    <p className="text-[13px] font-semibold text-blue">
                      Starting rate ₹{vehicle.rate} / km
                    </p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for local cab travel in Hyderabad.`,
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
                  Share your passenger count and luggage details. We will help you discuss a suitable
                  option for your city journey.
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
              title="Local Travel Enquiries Made Simple"
              intro="Tell us how your day is planned and we will help you enquire about a booking that fits it."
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
              title="Four Simple Steps to Book Your Local Cab"
              intro="A short conversation on WhatsApp is all it takes to discuss your city journey."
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

      {/* Coverage */}
      <section id="coverage" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">Service Coverage</p>
            <h2 className="mt-3 display-title">Local Cab Services Across Hyderabad and Nearby Areas</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              SM Cabs &amp; Tours accepts local travel enquiries across Hyderabad and surrounding areas.
              Share your pickup and drop locations to confirm whether your journey can be accommodated.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-slate">
              Areas shown are common local travel enquiries and do not confirm an office or guaranteed
              availability in every locality.
            </p>
            <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-navy mt-6">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Check Your Route
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {localCabAreas.map((area) => (
                <li key={area.slug}>
                  <a
                    href={area.href}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-[13px] font-medium text-navy transition hover:border-navy/25 hover:shadow-[0_14px_30px_-26px_rgba(2,34,90,0.5)]"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-orange" aria-hidden="true" />
                      {area.name}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-blue/70 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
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
              Have a different question about a local booking? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about local cab services in Hyderabad.')}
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
          alt="Hyderabad city skyline at golden hour seen from a road with palm trees"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Book Your Local Cab</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Your Hyderabad Journey Starts Here
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              From short city rides to hourly rentals, full-day travel and corporate transportation,
              connect with SM Cabs &amp; Tours for your local cab enquiries.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Local Cab
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to chat about a local cab booking in Hyderabad.',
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
              <a href="#local-enquiry" className="font-semibold text-orange underline underline-offset-4">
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
