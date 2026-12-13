import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Car,
  Check,
  ChevronRight,
  ClipboardList,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { corporateAreas } from '../data/corporateAreas.js'

const heroImage = '/images/corporate-hero-business-travel.webp'
const ctaImage = '/images/services-hero-premium-cab-highway.webp'

const heroHighlights = [
  'Employee Pickup and Drop',
  'Office Transportation Enquiries',
  'Corporate Guest Travel',
  'Multiple Vehicle Categories',
]

const requirementOptions = [
  'Employee pickup and drop',
  'Daily office transportation',
  'Monthly corporate arrangement',
  'Corporate guest travel',
  'Business meeting travel',
  'Other requirement',
]

const services = [
  {
    title: 'Employee Pickup and Drop',
    text: 'Transportation enquiries for employees travelling between their homes and office locations.',
    image: '/images/employee-pickup-drop-office.webp',
    alt: 'Employees with laptops walking towards a cab outside an office',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about employee pickup and drop transportation for our company.',
    icon: Users,
  },
  {
    title: 'Daily Office Transportation',
    text: 'Cab arrangements for regular office commuting requirements.',
    image: '/images/point-to-point-city-cab.webp',
    alt: 'Cab on a city road during a daily office commute',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about daily office transportation for our company.',
    icon: CalendarClock,
  },
  {
    title: 'IT Company Transportation',
    text: 'Transportation enquiries for IT companies and technology offices.',
    image: '/images/corporate-office-campus-cab.webp',
    alt: 'White cab waiting in front of a modern glass office campus',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about transportation for our IT company in Hyderabad.',
    icon: Building2,
  },
  {
    title: 'Corporate Guest Transportation',
    text: 'Cab booking enquiries for visiting clients, guests and business partners.',
    image: '/images/corporate-guest-travel.webp',
    alt: 'Business traveller walking towards an office entrance with a cab nearby',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about transportation for corporate guests visiting Hyderabad.',
    icon: Sparkles,
  },
  {
    title: 'Business Meeting Travel',
    text: 'Transportation arrangements for office meetings, business visits and professional appointments.',
    image: '/images/business-meeting-travel-cab.webp',
    alt: 'Two professionals with laptops beside a white SUV outside an office',
    message:
      'Hello SM Cabs and Tours, I would like to enquire about cab arrangements for business meeting travel.',
    icon: ClipboardList,
  },
  {
    title: 'Customized Corporate Transportation',
    text: 'Discuss company-specific transportation requirements and suitable arrangements.',
    image: '/images/corporate-cab-business-travel.webp',
    alt: 'Business traveller with a laptop bag near a premium cab',
    message:
      'Hello SM Cabs and Tours, I would like to discuss a customized corporate transportation requirement.',
    icon: ShieldCheck,
  },
]

const bookingModels = [
  {
    title: 'Daily Transportation',
    text: 'Enquire about cab arrangements for day-to-day company travel requirements.',
    icon: CalendarClock,
  },
  {
    title: 'Monthly Transportation',
    text: 'Discuss transportation requirements that continue over a longer period.',
    icon: Clock,
  },
  {
    title: 'Employee Pickup and Drop',
    text: 'Share home and office locations to discuss pickup and drop arrangements.',
    icon: Users,
  },
  {
    title: 'Point-to-Point Corporate Travel',
    text: 'Enquire about direct journeys between two office or business locations.',
    icon: MapPin,
  },
  {
    title: 'Hourly Corporate Cab',
    text: 'Discuss cab requirements for a few hours with multiple stops.',
    icon: RouteIcon,
  },
  {
    title: 'Dedicated Transportation',
    text: 'Discuss a dedicated arrangement for your company, subject to business confirmation.',
    icon: ShieldCheck,
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact option for individual staff travel and short office journeys.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback car parked on a road',
  },
  {
    name: 'Sedan',
    text: 'A comfortable option for managers, guests and small teams.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'White sedan car ready for a journey',
  },
  {
    name: 'SUV Ertiga',
    text: 'An option for small groups and business travel with more space.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'White SUV parked on an open road',
  },
  {
    name: 'Innova Crysta',
    text: 'A popular choice for team travel and longer business journeys.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White Innova Crysta car parked near greenery',
  },
  {
    name: 'Tempo Traveller',
    text: 'An option for larger staff groups and shared office travel.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller van parked on a road',
  },
  {
    name: 'Bus',
    text: 'A larger option for group travel, functions and events.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const benefits = [
  {
    title: 'Multiple Vehicle Categories',
    text: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories for enquiry.',
    icon: Car,
  },
  {
    title: 'Employee and Staff Travel',
    text: 'Share your staff locations and shift details to discuss transportation needs.',
    icon: Users,
  },
  {
    title: 'Corporate Guest Arrangements',
    text: 'Enquire about cabs for clients, guests and business partners in Hyderabad.',
    icon: Sparkles,
  },
  {
    title: 'Flexible Discussions',
    text: 'Talk through daily, monthly and one-off travel requirements with our team.',
    icon: Clock,
  },
  {
    title: 'Direct WhatsApp Communication',
    text: 'Send company details and requirements directly to our team on WhatsApp.',
    icon: MessageCircle,
  },
  {
    title: 'Customized Requirements',
    text: 'Discuss routes, timings and vehicle needs that suit your office.',
    icon: ClipboardList,
  },
]

const steps = [
  {
    title: 'Share Company Requirements',
    text: 'Tell us about your company, office location and transportation needs.',
  },
  {
    title: 'Discuss Vehicle Options',
    text: 'Speak with our team about suitable vehicle categories for your requirement.',
  },
  {
    title: 'Review the Arrangement',
    text: 'Review the commute or travel plan discussed with our team.',
  },
  {
    title: 'Confirm the Details',
    text: 'Finalize the arrangement directly with SM Cabs & Tours.',
  },
]

const faqs = [
  {
    q: 'What corporate cab services can I enquire about in Hyderabad?',
    a: 'You can enquire about employee pickup and drop, daily office transportation, IT company transportation, corporate guest travel, business meeting travel and customized company requirements.',
  },
  {
    q: 'Do you provide employee pickup and drop transportation?',
    a: 'SM Cabs & Tours accepts enquiries for employee pickup and drop travel. Share your office location, staff locations and timings so our team can discuss the requirement.',
  },
  {
    q: 'Can I enquire about monthly corporate cab arrangements?',
    a: 'Yes. Share your travel pattern, number of employees and vehicle preference. Our team will confirm what can be arranged for your company.',
  },
  {
    q: 'Can you arrange cabs for corporate guests in Hyderabad?',
    a: 'Yes. Share the guest details, pickup location and itinerary so our team can discuss a suitable vehicle and arrangement.',
  },
  {
    q: 'Which vehicle categories can we enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your requirement must be confirmed by our team.',
  },
  {
    q: 'Do you provide transportation for IT companies?',
    a: 'Yes. Our team accepts corporate transportation enquiries from IT companies and technology offices in Hyderabad.',
  },
  {
    q: 'Can we discuss a dedicated arrangement for our office?',
    a: 'Yes. Share your requirement and our team will discuss the options, subject to confirmation.',
  },
  {
    q: 'Which areas in Hyderabad can we enquire about?',
    a: 'Enquiries commonly come from HITEC City, Madhapur, Gachibowli, Financial District, Kondapur, Nanakramguda, Raidurg, Kukatpally, Begumpet, Banjara Hills, Jubilee Hills and Secunderabad. Feasibility is confirmed by our team.',
  },
  {
    q: 'How can we know the corporate cab fare?',
    a: 'Fares depend on the route, duration, vehicle category and travel pattern. Share your details on WhatsApp to receive the applicable fare for your requirement.',
  },
  {
    q: 'How do we book corporate cab services with SM Cabs & Tours?',
    a: 'Send your company details and requirement on WhatsApp. Discuss availability and fares with our team, then confirm the arrangement after receiving the details.',
  },
]

function CorporateForm() {
  const [form, setForm] = useState({
    company: '',
    contact: '',
    mobile: '',
    email: '',
    office: '',
    requirement: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.company.trim()) next.company = 'Please enter your company name.'
    if (!form.contact.trim()) next.contact = 'Please enter the contact person name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.'
    if (!form.office.trim()) next.office = 'Please enter your office location.'
    if (!form.requirement) next.requirement = 'Please select your transportation requirement.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`corporate-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about corporate cab services in Hyderabad.',
      `Company name: ${form.company}`,
      `Contact person: ${form.contact}`,
      `Mobile number: ${form.mobile}`,
      form.email && `Email address: ${form.email}`,
      `Office location: ${form.office}`,
      `Transportation requirement: ${form.requirement}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field px-3 py-2.5 text-[13px] ${
      errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
    }`

  const labelClass = 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy/70'

  const errorText = (field) =>
    errors[field] ? (
      <p id={`corporate-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className={labelClass} htmlFor="corporate-company">
          Company Name
        </label>
        <input
          id="corporate-company"
          type="text"
          value={form.company}
          onChange={update('company')}
          placeholder="Your company name"
          className={inputClass('company')}
          aria-invalid={errors.company ? 'true' : undefined}
          aria-describedby={errors.company ? 'corporate-company-error' : undefined}
        />
        {errorText('company')}
      </div>

      <div>
        <label className={labelClass} htmlFor="corporate-contact">
          Contact Person
        </label>
        <input
          id="corporate-contact"
          type="text"
          value={form.contact}
          onChange={update('contact')}
          placeholder="Your full name"
          className={inputClass('contact')}
          aria-invalid={errors.contact ? 'true' : undefined}
          aria-describedby={errors.contact ? 'corporate-contact-error' : undefined}
        />
        {errorText('contact')}
      </div>

      <div>
        <label className={labelClass} htmlFor="corporate-mobile">
          Mobile Number
        </label>
        <input
          id="corporate-mobile"
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? 'corporate-mobile-error' : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className={labelClass} htmlFor="corporate-email">
          Email Address <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id="corporate-email"
          type="email"
          value={form.email}
          onChange={update('email')}
          placeholder="name@company.com"
          className={inputClass('email')}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'corporate-email-error' : undefined}
        />
        {errorText('email')}
      </div>

      <div>
        <label className={labelClass} htmlFor="corporate-office">
          Office Location
        </label>
        <input
          id="corporate-office"
          type="text"
          value={form.office}
          onChange={update('office')}
          placeholder="For example, HITEC City"
          className={inputClass('office')}
          aria-invalid={errors.office ? 'true' : undefined}
          aria-describedby={errors.office ? 'corporate-office-error' : undefined}
        />
        {errorText('office')}
      </div>

      <div>
        <label className={labelClass} htmlFor="corporate-requirement">
          Transportation Requirement
        </label>
        <select
          id="corporate-requirement"
          value={form.requirement}
          onChange={update('requirement')}
          className={inputClass('requirement')}
          aria-invalid={errors.requirement ? 'true' : undefined}
          aria-describedby={errors.requirement ? 'corporate-requirement-error' : undefined}
        >
          <option value="">Select requirement</option>
          {requirementOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {errorText('requirement')}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Corporate Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry only. No information is
          stored on this website, and availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}

export default function CorporateCabs() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Business professional opening the door of a premium cab outside a modern office building"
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
              <li className="text-white/85">Corporate Cab Services</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Corporate Transportation
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: '130ms' }}
              >
                Corporate Cab Services in Hyderabad
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Simplify your company&apos;s transportation requirements with SM Cabs &amp; Tours. Enquire
                about employee pickup and drop, office transportation, staff travel and corporate cab
                arrangements in Hyderabad.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to request a corporate cab enquiry for our company in Hyderabad.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Request Corporate Enquiry
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to discuss corporate cab services in Hyderabad.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>

              <p className="mt-4 text-[13px] text-white/60">
                Prefer to share company details in one step? Use the panel to send them on WhatsApp.
              </p>
            </div>

            <div
              className="animate-fade-up rounded-3xl border border-white/15 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(2,34,90,0.85)] sm:p-6"
              style={{ animationDelay: '380ms' }}
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-orange" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/70">
                  Corporate Enquiry
                </p>
              </div>
              <h2 className="mt-2 font-display text-[19px] font-bold text-navy sm:text-xl">
                Tell Us About Your Company
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate">
                Add your requirement and send it to our team on WhatsApp.
              </p>
              <div className="mt-4">
                <CorporateForm />
              </div>
            </div>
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

      {/* About */}
      <section id="corporate-transportation" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Our Corporate Services</p>
            <h2 className="mt-3 display-title">Reliable Transportation for Your Company</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate sm:text-base">
              SM Cabs &amp; Tours accepts transportation enquiries from companies, IT firms, startups and
              offices in Hyderabad. Our team discusses your requirement and suggests suitable vehicle
              categories for the travel involved.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Share your office location, staff travel pattern and timings. Our team will confirm what can be
              arranged for your company.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'Employee pickup and drop enquiries',
                'Daily office commute arrangements',
                'Corporate guest transportation',
                'Business meeting travel',
                'Staff transportation requirements',
                'Customized company travel plans',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink(
                'Hello SM Cabs and Tours, I would like to discuss corporate transportation for our company in Hyderabad.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Discuss Your Requirement
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl shadow-[0_30px_70px_-45px_rgba(2,34,90,0.65)]">
              <img
                src="/images/corporate-office-campus-cab.webp"
                alt="White cab waiting outside a modern glass office campus"
                width="1184"
                height="880"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Enquiries</p>
                <p className="mt-1 text-sm font-semibold text-navy">Daily and monthly travel</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Contact</p>
                <p className="mt-1 text-sm font-semibold text-navy">{company.phoneDisplay}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Corporate Transportation Solutions</p>
            <h2 className="mt-3 display-title">Transportation Support for Your Office</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Enquire about the type of corporate travel your company needs. Our team will discuss the
              arrangement with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_20px_45px_-38px_rgba(2,34,90,0.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(2,34,90,0.42)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-navy shadow-sm">
                      <service.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-navy">{service.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">{service.text}</p>
                    <a
                      href={waLink(service.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-blue"
                    >
                      Enquire Now
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking models */}
      <section id="booking-models" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Options</p>
            <h2 className="mt-3 display-title">Corporate Cab Booking Models</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Companies plan transportation in different ways. Discuss the option that fits your office
              requirements.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bookingModels.map((model, index) => (
              <Reveal key={model.title} delay={index * 60}>
                <article className="flex h-full items-start gap-4 rounded-2xl border border-navy/10 bg-mist/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-white hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <model.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-navy">{model.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{model.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-mist px-4 py-3 text-[13px] leading-relaxed text-slate">
            Monthly rates, contract terms and availability are not fixed on this page. Confirm all details
            with our team before you plan.
          </p>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Categories</p>
            <h2 className="mt-3 display-title">Choose a Vehicle for Your Team</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are enquiry categories. Vehicle models, seating capacity and luggage space are confirmed
              by our team for your requirement.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_18px_40px_-34px_rgba(2,34,90,0.5)] transition duration-300 hover:-translate-y-1">
                  <div className="aspect-[16/10] overflow-hidden bg-navy/5">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[17px] font-bold text-navy">{vehicle.name}</h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate">{vehicle.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for our corporate transportation requirement in Hyderabad.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={300}>
              <article className="flex h-full flex-col justify-center rounded-2xl bg-navy p-7 text-white">
                <Building2 className="h-7 w-7 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold">Need a Mixed Fleet?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Tell us how many employees travel, from where and at what times. Our team will discuss
                  suitable vehicle categories.
                </p>
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, please help us choose vehicle categories for our corporate transportation requirement.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask Our Team
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section id="coverage" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Service Areas</p>
            <h2 className="mt-3 display-title">Corporate Travel Enquiries Across Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Companies often ask about transportation in these business areas. These are enquiry locations,
              not a guarantee of coverage in every locality.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporateAreas.map((area, index) => (
              <Reveal key={area.slug} delay={index * 40}>
                <a
                  href={area.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-mist/60 px-4 py-3.5 transition hover:border-navy/20 hover:bg-white hover:shadow-[0_16px_35px_-30px_rgba(2,34,90,0.5)]"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    <span className="font-display text-[14.5px] font-semibold text-navy">
                      {area.name}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-blue transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          <p className="mt-7 text-[13px] leading-relaxed text-slate">
            Travelling to another city for work?{' '}
            <a
              href="/outstation-cabs-hyderabad"
              className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Outstation cab services
            </a>{' '}
            may suit your requirement.
          </p>
        </div>
      </section>

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Why SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">A Simple Process for Company Travel</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Speak directly with our team about your office transportation. Share your requirement and we
              will discuss the options for your company.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-blue">
              <a href="/local-cab-services-hyderabad" className="underline-offset-4 hover:underline">
                Local cab services
              </a>
              <a href="/airport-cab-services-hyderabad" className="underline-offset-4 hover:underline">
                Airport cabs
              </a>
              <a href="/outstation-cabs-hyderabad" className="underline-offset-4 hover:underline">
                Outstation cabs
              </a>
              <a href="/services" className="underline-offset-4 hover:underline">
                All services
              </a>
            </div>

            <a
              href={waLink(defaultEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask a Question on WhatsApp
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 60}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-navy/10 bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-orange">
                    <benefit.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-navy">{benefit.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate">{benefit.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Process</p>
            <h2 className="mt-3 display-title">How Corporate Booking Works</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Four steps to start a corporate transportation discussion with our team.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-navy/10 bg-mist/60 p-6">
                  <span className="font-display text-[34px] font-extrabold leading-none text-navy/12">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[16px] font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I would like to share our company transportation requirement.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Share Your Requirement
            </a>
            <a href={company.phoneHref} className="btn-navy">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about corporate travel? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I have a question about corporate cab services in Hyderabad.',
              )}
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
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to discuss a corporate transportation requirement.',
                )}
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
            <p className="section-label">Let&apos;s Talk Transportation</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Plan Corporate Travel with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Tell us about your company and the transportation you need. Our team will discuss the suitable
              vehicle categories and arrangement with you.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to request a corporate cab enquiry for our company in Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request Corporate Enquiry
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>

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
