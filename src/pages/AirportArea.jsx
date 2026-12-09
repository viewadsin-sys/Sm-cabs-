import {
  ArrowRight,
  Car,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Route as RouteIcon,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'
import { airportAreas } from '../data/airportAreas.js'

const heroImage = '/images/airport-cab-terminal-dusk.webp'
const aboutImage = '/images/airport-terminal-palm-road.webp'

const heroHighlights = [
  'Airport Pickup',
  'Airport Drop',
  'Flight Number Support',
  'Multiple Vehicle Options',
]

const options = [
  {
    title: 'Airport Pickup',
    text: 'Travel from Rajiv Gandhi International Airport to your address.',
    icon: Plane,
  },
  {
    title: 'Airport Drop',
    text: 'Travel from your address to the airport before your flight.',
    icon: MapPin,
  },
  {
    title: 'Early and Late Transfers',
    text: 'Discuss a pickup time that fits your flight schedule.',
    icon: Clock,
  },
  {
    title: 'Family and Group Travel',
    text: 'Share your passenger count and luggage requirements.',
    icon: Users,
  },
]

const steps = [
  {
    title: 'Share Your Transfer Type',
    text: 'Tell us if you need an airport pickup or an airport drop.',
  },
  {
    title: 'Add Your Flight Details',
    text: 'Send your date, time and flight number if you have it.',
  },
  {
    title: 'Select a Vehicle',
    text: 'Tell us your preferred vehicle category.',
  },
  {
    title: 'Confirm on WhatsApp',
    text: 'Discuss availability and fares, then confirm your booking.',
  },
]

export default function AirportArea({ area }) {
  const otherAreas = airportAreas.filter((item) => item.slug !== area.slug)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt={area.imageAlt}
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
              <li>
                <a href="/airport-cab-services-hyderabad" className="transition hover:text-orange">
                  Airport Cabs
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">{area.name}</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Airport Cabs in {area.name}
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
              style={{ animationDelay: '130ms' }}
            >
              Airport Cab Services in {area.name}
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              {area.intro}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a
                href={waLink(
                  `Hello SM Cabs and Tours, I would like to book an airport cab in ${area.name}, Hyderabad.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book an Airport Cab
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>

            <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-white/60">
              <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              {area.descriptor}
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

      {/* About */}
      <section id="about-airport" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About Airport Cabs in {area.name}</p>
            <h2 className="mt-3 display-title">
              Airport Transfers Between {area.name} and Shamshabad
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate sm:text-base">{area.intro}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{area.second}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                `Pickup in ${area.name}`,
                'Drop at the airport',
                'Flight number support',
                'Early and late pickups',
                'Family and group travel',
                'Multiple vehicle categories',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink(
                `Hello SM Cabs and Tours, I would like to enquire about an airport cab in ${area.name}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Your Flight Details
            </a>
          </Reveal>

          <Reveal delay={120}>
            <figure className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src={aboutImage}
                alt="Palm-lined road leading towards a modern airport terminal at golden hour"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[460px]"
              />
            </figure>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Area</p>
                <p className="mt-1 text-sm font-semibold text-navy">{area.name}</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-mist px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-blue">Contact</p>
                <p className="mt-1 text-sm font-semibold text-navy">{company.phoneDisplay}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Options */}
      <section id="airport-services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Transfer Options</p>
            <h2 className="mt-3 display-title">Ways to Book an Airport Cab in {area.name}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Pick the transfer that fits your flight. Each option starts with a WhatsApp enquiry.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {options.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[16px] font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate">{item.text}</p>
                  <a
                    href={waLink(
                      `Hello SM Cabs and Tours, I would like to enquire about ${item.title.toLowerCase()} in ${area.name}, Hyderabad.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-blue transition hover:text-navy"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
            Vehicle availability and fares are confirmed by our team. Nothing on this page is a confirmed
            booking.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How to Book</p>
            <h2 className="mt-3 display-title">Four Simple Steps to Book Your Airport Cab</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is all it takes to plan your airport transfer.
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
        </div>
      </section>

      {/* Other areas */}
      <section id="other-areas" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Service Areas</p>
            <h2 className="mt-3 display-title">Airport Cab Service Areas in Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Airport cab enquiries are also accepted in these areas. These are common enquiry locations,
              not a guarantee of availability in every locality.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherAreas.map((item, index) => (
              <Reveal key={item.slug} delay={index * 30}>
                <a
                  href={item.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3.5 transition hover:border-navy/20 hover:shadow-[0_16px_35px_-30px_rgba(2,34,90,0.5)]"
                >
                  <span className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    <span className="font-display text-[14.5px] font-semibold text-navy">
                      {item.name}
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

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href="/airport-cab-services-hyderabad"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              All airport cab services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/services"
              className="inline-flex items-center gap-1.5 font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
            >
              Cab services in Hyderabad
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about an airport transfer in {area.name}? Send it to us on
              WhatsApp.
            </p>
            <a
              href={waLink(
                `Hello SM Cabs and Tours, I have a question about airport cab services in ${area.name}.`,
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
              {area.faqs.map((faq) => (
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

      {/* CTA */}
      <section id="contact" className="scroll-mt-24 bg-navy">
        <div className="container-x grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-24">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              <RouteIcon className="h-4 w-4" aria-hidden="true" />
              Airport Cab Enquiries in {area.name}
            </p>
            <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              Book an Airport Cab in {area.name}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share your pickup point, flight time and travel date. Our team will discuss the transfer
              type, vehicle options and fare with you.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  `Hello SM Cabs and Tours, I would like to book an airport cab in ${area.name}, Hyderabad.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/15 bg-white/8 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                Also Useful
              </p>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'All airport cab services', href: '/airport-cab-services-hyderabad' },
                  { label: 'Local cabs in Hyderabad', href: '/local-cab-services-hyderabad' },
                  { label: 'Outstation cabs from Hyderabad', href: '/outstation-cabs-hyderabad' },
                  { label: 'Contact us', href: '/contact-us' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-[13px] font-semibold text-white/85 transition hover:bg-white/15 hover:text-white"
                  >
                    {item.label}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-orange" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
