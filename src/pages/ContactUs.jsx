import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const heroImage = '/images/contact-hero-cab-driver.webp'
const corporateImage = '/images/corporate-hero-business-travel.webp'
const ctaImage = '/images/services-hero-premium-cab-highway.webp'

const heroHighlights = [
  'Direct WhatsApp Enquiries',
  'Call for Booking Details',
  'All Travel Services in One Place',
  'No Information Stored Online',
]

const enquiryTypes = [
  'Local Cab Services',
  'Outstation Cab Services',
  'Airport Transfer Services',
  'Pilgrimage Tour Services',
  'Holiday Package Services',
  'Corporate Cab Services',
  'General Enquiry',
]

const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus', 'Not Sure']

const passengerOptions = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10 or more',
]

const serviceCards = [
  {
    title: 'Local Cab Services',
    text: 'Point-to-point city rides, hourly rentals and full-day cab enquiries.',
    image: '/images/local-cab-hero-hyderabad-city.webp',
    alt: 'White sedan cab on a Hyderabad city road at dusk with office towers behind',
    href: '/local-cab-services-hyderabad',
  },
  {
    title: 'Outstation Cab Services',
    text: 'One-way, round-trip and multi-city travel enquiries.',
    image: '/images/outstation-hero-indian-highway.webp',
    alt: 'White SUV travelling on a scenic Indian highway at sunrise',
    href: '/outstation-cabs-hyderabad',
  },
  {
    title: 'Airport Transfer Services',
    text: 'Airport pickup, drop and city-to-airport travel enquiries.',
    image: '/images/airport-cab-terminal-dusk.webp',
    alt: 'White sedan cab waiting outside a modern airport terminal at dusk',
    href: '/airport-cab-services-hyderabad',
  },
  {
    title: 'Pilgrimage Tour Services',
    text: 'Temple trips and spiritual journeys from Hyderabad.',
    image: '/images/pilgrimage-hero-south-india-temple.webp',
    alt: 'South Indian temple gopuram at golden hour with carved stone towers',
    href: '/pilgrimage-tour-packages-hyderabad',
  },
  {
    title: 'Holiday Package Services',
    text: 'Family holidays, weekend getaways and customized travel enquiries.',
    image: '/images/holiday-hero-south-india.webp',
    alt: 'Green hills, a lake and a winding road at sunrise in South India',
    href: '/holiday-packages-from-hyderabad',
  },
  {
    title: 'Corporate Cab Services',
    text: 'Employee transportation, office pickup and drop, and business travel enquiries.',
    image: '/images/corporate-hero-business-travel.webp',
    alt: 'Business professional opening the door of a premium cab outside an office building',
    href: '/corporate-cab-services-hyderabad',
  },
]

const faqs = [
  {
    q: 'How can I contact SM Cabs & Tours?',
    a: 'You can send an enquiry on WhatsApp or call +91 80082 38450. Both options connect you directly with our team.',
  },
  {
    q: 'How can I book a cab through WhatsApp?',
    a: 'Tap any WhatsApp button on this page. Your message opens in the WhatsApp app with the details you filled in. Send it to our team to start the enquiry.',
  },
  {
    q: 'Can I enquire about outstation cab services?',
    a: 'Yes. Share your pickup location, destination, travel date and trip type. Our team will discuss one-way and round-trip options with you.',
  },
  {
    q: 'Do you accept airport pickup and drop enquiries?',
    a: 'Yes. Share your pickup location, travel date and preferred time. Flight details help our team plan the transfer.',
  },
  {
    q: 'How can I enquire about pilgrimage tours?',
    a: 'Select Pilgrimage Tour Services in the form, or send your temple destinations and travel dates on WhatsApp.',
  },
  {
    q: 'Can I request a customized holiday package?',
    a: 'Yes. Tell us your destinations, dates and group size. Our team will discuss the travel plan with you.',
  },
  {
    q: 'Do you accept corporate cab service enquiries?',
    a: 'Yes. Share your company name, office location and requirement. You can also read more on our corporate cab services page.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability must be confirmed by our team.',
  },
  {
    q: 'What details should I provide for a cab booking?',
    a: 'Your name, mobile number, pickup location, destination, travel date, passenger count and preferred vehicle help our team respond quickly.',
  },
  {
    q: 'How can I know the fare and vehicle availability?',
    a: 'Fares and availability are shared by our team on WhatsApp or by phone. Send your journey details to receive current information.',
  },
]

function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    enquiryType: '',
    pickup: '',
    destination: '',
    travelDate: '',
    returnDate: '',
    passengers: '',
    vehicle: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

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
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.'
    if (!form.enquiryType) next.enquiryType = 'Please select an enquiry type.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      setSent(false)
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to send a travel enquiry.',
      `Full name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      form.email && `Email address: ${form.email}`,
      `Enquiry type: ${form.enquiryType}`,
      form.pickup && `Pickup location: ${form.pickup}`,
      form.destination && `Destination: ${form.destination}`,
      form.travelDate && `Travel date: ${form.travelDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      form.passengers && `Number of passengers: ${form.passengers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const inputClass = (field) =>
    `field ${errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`

  const errorText = (field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="contact-name">
          Full Name <span className="text-orange">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className="label" htmlFor="contact-mobile">
          Mobile Number <span className="text-orange">*</span>
        </label>
        <input
          id="contact-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'contact-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className="label" htmlFor="contact-email">
          Email Address <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={form.email}
          onChange={update('email')}
          placeholder="name@example.com"
          className={inputClass('email')}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errorText('email')}
      </div>

      <div>
        <label className="label" htmlFor="contact-enquiryType">
          Enquiry Type <span className="text-orange">*</span>
        </label>
        <select
          id="contact-enquiryType"
          value={form.enquiryType}
          onChange={update('enquiryType')}
          className={inputClass('enquiryType')}
          aria-invalid={errors.enquiryType ? 'true' : undefined}
          aria-describedby={errors.enquiryType ? 'contact-enquiryType-error' : undefined}
        >
          <option value="">Select enquiry type</option>
          {enquiryTypes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {errorText('enquiryType')}
      </div>

      <div>
        <label className="label" htmlFor="contact-pickup">
          Pickup Location
        </label>
        <input
          id="contact-pickup"
          type="text"
          value={form.pickup}
          onChange={update('pickup')}
          placeholder="For example, Kukatpally"
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="contact-destination">
          Destination
        </label>
        <input
          id="contact-destination"
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Tirupati"
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="contact-travelDate">
          Travel Date
        </label>
        <input
          id="contact-travelDate"
          type="date"
          value={form.travelDate}
          onChange={update('travelDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="contact-returnDate">
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="contact-returnDate"
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="contact-passengers">
          Number of Passengers
        </label>
        <select
          id="contact-passengers"
          value={form.passengers}
          onChange={update('passengers')}
          className="field"
        >
          <option value="">Select passengers</option>
          {passengerOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="contact-vehicle">
          Preferred Vehicle
        </label>
        <select id="contact-vehicle" value={form.vehicle} onChange={update('vehicle')} className="field">
          <option value="">Select vehicle</option>
          {vehicleOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="label" htmlFor="contact-message">
          Message / Additional Requirements
        </label>
        <textarea
          id="contact-message"
          rows="4"
          value={form.message}
          onChange={update('message')}
          placeholder="Tell us about your travel plan or any special requirement."
          className="field resize-y"
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>

        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry only, not a confirmed
          booking. No information is stored on this website.
        </p>

        {sent && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue/25 bg-mist px-4 py-3 text-[13px] leading-relaxed text-navy"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
            <span>
              Your enquiry opened in WhatsApp. Send the message there to continue the conversation. Our team
              will share current prices and availability.
            </span>
          </div>
        )}
      </div>
    </form>
  )
}

export default function ContactUs() {
  const contactCards = [
    {
      title: 'Call Us',
      icon: Phone,
      text: company.phoneDisplay,
      sub: 'Speak directly with our team about your travel plan.',
      action: { label: 'Call Now', href: company.phoneHref, external: false },
    },
    {
      title: 'WhatsApp Us',
      icon: MessageCircle,
      text: 'Chat with SM Cabs & Tours',
      sub: 'Connect directly for booking and travel enquiries.',
      action: {
        label: 'Chat on WhatsApp',
        href: waLink(defaultEnquiry),
        external: true,
      },
    },
    {
      title: 'Cab Booking Enquiries',
      icon: Car,
      text: 'Local, airport, outstation and corporate travel',
      sub: 'For local travel, airport transfers, outstation journeys and corporate transportation requirements.',
      action: { label: 'Use the Enquiry Form', href: '#enquiry', external: false },
    },
    {
      title: 'Tour Package Enquiries',
      icon: Sparkles,
      text: 'Pilgrimage trips, holidays and sightseeing',
      sub: 'For pilgrimage trips, family holidays, sightseeing and customized travel enquiries.',
      action: { label: 'Use the Enquiry Form', href: '#enquiry', external: false },
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Cab driver welcoming a traveller beside a white SUV on a hill road at golden hour"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/20 to-navy/45" />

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
              <li className="text-white/85">Contact Us</li>
            </ol>
          </nav>

          <div className="mt-10 max-w-3xl">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Get in Touch
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
              style={{ animationDelay: '130ms' }}
            >
              Contact SM Cabs &amp; Tours
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 font-display text-xl font-semibold text-sky sm:text-2xl"
              style={{ animationDelay: '240ms' }}
            >
              Let&apos;s Plan Your Next Journey
            </p>

            <p
              className="animate-fade-up mt-3 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '280ms' }}
            >
              Whether you need a local cab, an outstation trip, airport transportation, a pilgrimage
              journey, a holiday package or corporate cab services, SM Cabs &amp; Tours is here to help with
              your travel enquiries.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to enquire about a cab booking or travel plan.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Contact Us on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Enquiries are answered by our team. Prices and vehicle availability are confirmed during the
              conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {heroHighlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Contact cards */}
      <section id="contact-details" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Ways to Reach Us</p>
            <h2 className="mt-3 display-title">Talk to Our Team</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Call us, message us on WhatsApp or send the enquiry form. Choose the option that is easiest for
              you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-mist/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-white hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[16px] font-bold text-navy">{card.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-blue">{card.text}</p>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{card.sub}</p>
                  <a
                    href={card.action.href}
                    {...(card.action.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-navy transition hover:text-blue"
                  >
                    {card.action.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquiry" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Enquiry Form</p>
            <h2 className="mt-3 display-title">Send Us Your Enquiry</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your requirements and contact us to discuss your next journey.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={company.phoneHref}
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-4 transition hover:border-navy/20"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-orange">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-navy/60">
                    Call
                  </span>
                  <span className="block text-sm font-semibold text-navy">{company.phoneDisplay}</span>
                </span>
              </a>

              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-4 transition hover:border-navy/20"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-orange">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-navy/60">
                    WhatsApp
                  </span>
                  <span className="block text-sm font-semibold text-navy">Chat with our team</span>
                </span>
              </a>
            </div>

            <p className="mt-6 rounded-xl border border-navy/10 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
              Fares, vehicle availability and travel arrangements are confirmed by our team during the
              conversation. Nothing on this website is a confirmed booking.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_30px_70px_-50px_rgba(2,34,90,0.6)] sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Corporate highlight */}
      <section id="corporate" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={corporateImage}
          alt="Business professional opening the door of a premium cab outside an office building"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/92" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/55" />

        <div className="container-x grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-24">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              For Business Customers
            </p>
            <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              Looking for Corporate Cab Services?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Need employee transportation, office pickup and drop, staff travel or corporate guest
              transportation? Contact SM Cabs &amp; Tours to discuss your company&apos;s requirements.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="/corporate-cab-services-hyderabad" className="btn-primary">
                Corporate Cab Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to discuss corporate cab services for our company.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Now
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-3 rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-1">
              {[
                { icon: Users, label: 'Employee pickup and drop' },
                { icon: Clock, label: 'Daily and monthly arrangements' },
                { icon: MapPin, label: 'Office and business area travel' },
                { icon: Car, label: 'Multiple vehicle categories' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3">
                  <item.icon className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <p className="text-[13px] font-medium text-white/85">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Our Services</p>
            <h2 className="mt-3 display-title">How Can We Help You?</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the service that matches your travel plan. Each page explains the options and accepts a
              WhatsApp enquiry.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((service, index) => (
              <Reveal key={service.title} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_18px_40px_-34px_rgba(2,34,90,0.5)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(2,34,90,0.42)]">
                  <div className="aspect-[16/10] overflow-hidden bg-navy/5">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-navy">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">{service.text}</p>
                    <a
                      href={service.href}
                      className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-blue"
                    >
                      Explore Service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick contact CTA */}
      <section id="quick-contact" className="scroll-mt-24 bg-navy py-12 sm:py-14">
        <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <h2 className="font-display text-[24px] font-extrabold leading-tight text-white sm:text-[30px]">
              Need Help with Your Travel Plans?
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-white/75">
              Contact our team directly to discuss your cab booking or tour requirements.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={company.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Now
              </a>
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
              Have a different question? Send it to our team on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about a cab booking.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>

            <div className="mt-8 space-y-2 text-sm text-slate">
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 font-semibold text-navy transition hover:text-blue"
              >
                <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-semibold text-navy transition hover:text-blue"
              >
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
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
          alt="Premium cab on an open highway at sunrise"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Start Here</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Your Journey Starts with a Conversation
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share your travel plans with SM Cabs &amp; Tours. We are ready to receive your cab booking and
              tour enquiries.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to share my travel plan and start an enquiry.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Start a WhatsApp Conversation
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us: {company.phoneDisplay}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                Travel date and vehicle details help our team respond
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                Email is optional in the enquiry form
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
