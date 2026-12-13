import { useState } from 'react'
import {
  ArrowRight,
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
import { company, waLink, defaultEnquiry } from '../config/company.js'

const journeyTypes = ['One Way', 'Round Trip', 'Local Sightseeing', 'Multi-Day']

function SectionHeading({ label, title, intro, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="section-label">{label}</p>
      <h2 className="mt-3 display-title">{title}</h2>
      {intro ? <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p> : null}
    </div>
  )
}

function RouteCard({ destination }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-32px_rgba(2,34,90,0.5)]">
      <a href={destination.href} className="block overflow-hidden">
        <img
          src={destination.image}
          alt={destination.alt}
          width="1184"
          height="880"
          loading="lazy"
          className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[16.5px] font-bold leading-snug text-navy">
          <a href={destination.href} className="transition hover:text-blue">
            {destination.name}
          </a>
        </h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{destination.text}</p>
        <a
          href={destination.href}
          className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
        >
          {destination.linkLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

function ServiceEnquiryForm({ service }) {
  const prefix = service.formPrefix
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    pickup: 'Hyderabad',
    destination: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    journeyType: service.name,
    vehicle: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const today = new Date().toISOString().slice(0, 10)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[6-9][0-9]{9}$/.test(form.mobile.replace(/[\s-]/g, '')))
      next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.pickup.trim()) next.pickup = 'Please enter your pickup location.'
    if (!form.destination.trim()) next.destination = 'Please enter your destination.'
    if (!form.travelDate) next.travelDate = 'Please select your travel date.'
    else if (form.travelDate < today) next.travelDate = 'Please select today or a later date.'
    if (service.showReturnDate) {
      if (!form.returnDate) next.returnDate = 'Please select your return date.'
      else if (form.returnDate < form.travelDate)
        next.returnDate = 'The return date cannot be before the travel date.'
    }
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`${prefix}-${firstError}`)?.focus()
      return
    }

    const lines = [
      `Hello SM Cabs & Tours, I would like to enquire about ${service.name.toLowerCase()} from Hyderabad.`,
      '',
      `Name: ${form.name}`,
      `Mobile: ${form.mobile}`,
      `Pickup Location: ${form.pickup}`,
      `Destination: ${form.destination}`,
      `Travel Date: ${form.travelDate}`,
      service.showReturnDate && `Return Date: ${form.returnDate}`,
      form.passengers && `Passengers: ${form.passengers}`,
      form.vehicle && `Vehicle Category: ${form.vehicle}`,
      form.requirements && `Additional Requirements: ${form.requirements}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  const errorText = (field) =>
    errors[field] ? (
      <p id={`${prefix}-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor={`${prefix}-name`}>
          Full Name
        </label>
        <input
          id={`${prefix}-name`}
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? `${prefix}-name-error` : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor={`${prefix}-mobile`}>
          Mobile Number
        </label>
        <input
          id={`${prefix}-mobile`}
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? `${prefix}-mobile-error` : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor={`${prefix}-pickup`}>
          Pickup Location
        </label>
        <input
          id={`${prefix}-pickup`}
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Gachibowli, Hyderabad"
          className={inputClass('pickup')}
          aria-invalid={errors.pickup ? 'true' : undefined}
          aria-describedby={errors.pickup ? `${prefix}-pickup-error` : undefined}
        />
        {errorText('pickup')}
      </div>

      <div>
        <label className="label" htmlFor={`${prefix}-destination`}>
          {service.destinationLabel}
        </label>
        <input
          id={`${prefix}-destination`}
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Tirupati"
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? `${prefix}-destination-error` : undefined}
        />
        {errorText('destination')}
      </div>

      <div>
        <label className="label" htmlFor={`${prefix}-travelDate`}>
          Travel Date
        </label>
        <input
          id={`${prefix}-travelDate`}
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className={inputClass('travelDate')}
          aria-invalid={errors.travelDate ? 'true' : undefined}
          aria-describedby={errors.travelDate ? `${prefix}-travelDate-error` : undefined}
        />
        {errorText('travelDate')}
      </div>

      {service.showReturnDate ? (
        <div>
          <label className="label" htmlFor={`${prefix}-returnDate`}>
            Return Date
          </label>
          <input
            id={`${prefix}-returnDate`}
            type="date"
            value={form.returnDate}
            onChange={update('returnDate')}
            className={inputClass('returnDate')}
            aria-invalid={errors.returnDate ? 'true' : undefined}
            aria-describedby={errors.returnDate ? `${prefix}-returnDate-error` : undefined}
          />
          {errorText('returnDate')}
        </div>
      ) : (
        <div>
          <label className="label" htmlFor={`${prefix}-passengers`}>
            Number of Passengers
          </label>
          <input
            id={`${prefix}-passengers`}
            type="text"
            inputMode="numeric"
            value={form.passengers}
            onChange={update('passengers')}
            placeholder="For example, 4"
            className="field"
          />
        </div>
      )}

      <div>
        <label className="label" htmlFor={`${prefix}-vehicle`}>
          Vehicle Preference
        </label>
        <select id={`${prefix}-vehicle`} value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {service.vehicles.map((vehicle) => (
            <option key={vehicle.name}>{vehicle.name}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${prefix}-requirements`}>
          Additional Requirements
        </label>
        <textarea
          id={`${prefix}-requirements`}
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
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. Sending an enquiry does not confirm a
          booking. The fare and the vehicle availability are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function ServiceDetailPage({ service }) {
  const whatsappNow = waLink(
    `Hello SM Cabs & Tours, I would like to enquire about ${service.name.toLowerCase()} from Hyderabad.`,
  )

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={service.heroImage}
          alt={service.heroAlt}
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/65 to-navy/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/10 to-navy/30" />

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
                <a href="/services" className="transition hover:text-orange">
                  Services
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">{service.name}</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-3xl">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              {service.eyebrow}
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[44px] lg:text-[52px]"
              style={{ animationDelay: '130ms' }}
            >
              {service.h1}
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              {service.heroText}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '320ms' }}
            >
              <a href="#enquiry" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send an Enquiry
              </a>
              <a href="#destinations" className="btn-light">
                <Compass className="h-4 w-4" aria-hidden="true" />
                View {service.shortName}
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
          {service.highlights.map((item) => (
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
            <p className="section-label">{service.name}</p>
            <h2 className="mt-3 display-title">{service.introTitle}</h2>

            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              {service.introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}

              <ul className="grid gap-2.5 pt-1 text-sm text-navy sm:grid-cols-2">
                {service.introHighlights.map((item) => (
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
                View {service.shortName}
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
                src={service.introImage}
                alt={service.introAlt}
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Journeys and Plans"
              title={service.destinationsTitle}
              intro={service.destinationsIntro}
            />
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.destinations.map((destination, index) => (
              <Reveal key={destination.href} delay={index * 25}>
                <RouteCard destination={destination} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-white px-4 py-3 text-[12.5px] leading-relaxed text-slate">
              {service.destinationsNote}
            </p>
          </Reveal>

          {service.returnLinks ? (
            <Reveal delay={80}>
              <div className="mt-10 rounded-2xl border border-navy/10 bg-white p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-navy">{service.returnLinksTitle}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">
                  {service.returnLinksIntro}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.returnLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-mist px-3.5 py-2 text-[12.5px] font-semibold text-navy transition hover:border-blue/40 hover:text-blue"
                      >
                        {link.name}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="How It Works"
              title="Three Steps to Plan Your Journey"
              intro="An enquiry starts a conversation. A booking is confirmed only after our team accepts it."
            />
          </Reveal>

          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {service.steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 60}>
                <div className="card card-hover h-full">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy font-display text-sm font-extrabold text-orange">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Vehicle Categories"
              title="Choose a Vehicle for Your Journey"
              intro="Pick a category while sending the enquiry. Our team confirms the vehicles available for your dates."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 45}>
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
                    <p className="mt-2 text-[12.5px] leading-relaxed text-blue">{vehicle.use}</p>
                    {vehicle.rate ? (
                      <p className="mt-2 text-[13px] font-semibold text-navy">
                        Starting rate ₹{vehicle.rate} / km
                      </p>
                    ) : null}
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
                    `Hello SM Cabs & Tours, I would like to enquire about vehicles for ${service.name.toLowerCase()} from Hyderabad.`,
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

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">WhatsApp Enquiry</p>
            <h2 className="mt-3 display-title">{service.formTitle}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              {service.formIntro}
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your pickup location and destination.
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your travel date and the time you need.
              </li>
              <li className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell us the passenger count and luggage details.
              </li>
              <li className="flex items-start gap-2.5">
                <RouteIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Journey type: {journeyTypes.join(', ')}.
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
              <ServiceEnquiryForm service={service} />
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
              Have a different question about this service? Send it to us on WhatsApp.
            </p>
            <a href={whatsappNow} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="divide-y divide-navy/10 border-y border-navy/10">
              {service.faqs.map((faq) => (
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

      {/* Related */}
      <section id="related-services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="More Services"
              title="Other Ways to Travel with SM Cabs & Tours"
              intro="Compare the other travel services before you send your enquiry."
            />
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.related.map((item, index) => (
              <Reveal key={item.href} delay={index * 40}>
                <a
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-mist p-5 transition duration-300 hover:-translate-y-1 hover:border-blue/30 hover:bg-white hover:shadow-[0_24px_50px_-32px_rgba(2,34,90,0.45)]"
                >
                  <h3 className="font-display text-[16px] font-bold text-navy">{item.name}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{item.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue">
                    View page
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src="/images/services-hero-premium-cab-highway.webp"
          alt="Premium white SUV with a driver on a palm-lined South Indian highway at golden hour"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Plan Your Journey</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Ready to Plan Your Journey?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share your travel details with SM Cabs &amp; Tours and discuss the arrangement with our
              team.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book on WhatsApp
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
