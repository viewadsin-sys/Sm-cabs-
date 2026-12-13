import {
  ArrowRight,
  Check,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink } from '../config/company.js'
import { returnRoutes } from '../data/returnRoutes.js'

const heroImage = '/images/local-cab-hero-hyderabad-city.webp'
const heroAlt = 'White city cab on a road with office buildings and trees in Hyderabad'

const highlights = [
  'Journeys that end in Hyderabad',
  'One-way and round-trip enquiries',
  'Pickup from your address',
  'WhatsApp enquiry',
]

const steps = [
  {
    title: 'Pick Your City',
    text: 'Open the page for the city or temple town you are travelling from.',
  },
  {
    title: 'Share the Journey',
    text: 'Send your pickup point, the drop address in Hyderabad, the date and the passenger count.',
  },
  {
    title: 'Discuss the Vehicle',
    text: 'Choose Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or a bus size.',
  },
  {
    title: 'Confirm in WhatsApp',
    text: 'The team confirms the vehicle, the pickup time and the fare before the journey is booked.',
  },
]

const related = [
  {
    label: 'Outstation cabs from Hyderabad',
    href: '/outstation-cabs-hyderabad',
    text: 'Journeys that start in Hyderabad and end in another city.',
  },
  {
    label: 'One-way cabs',
    href: '/one-way-cab-services-hyderabad',
    text: 'A single journey in one direction, with no return leg in the same cab.',
  },
  {
    label: 'Round-trip cabs',
    href: '/round-trip-cab-services-hyderabad',
    text: 'A journey into Hyderabad and a return to your city on the dates you choose.',
  },
  {
    label: 'Airport cabs',
    href: '/airport-cab-services-hyderabad',
    text: 'A pickup or drop at Rajiv Gandhi International Airport.',
  },
]

const faqs = [
  {
    q: 'Which cities have a page for a cab to Hyderabad?',
    a: 'This page lists Tirupati, Srisailam, Vijayawada, Warangal, Bangalore, Kurnool, Khammam, Rajahmundry and Mancherial. Open a city to read the route page.',
  },
  {
    q: 'Can I book a one-way cab into Hyderabad?',
    a: 'Yes. Send your pickup point, the drop address in Hyderabad, the date and the passenger count on WhatsApp. The team replies with the fare and the vehicle options.',
  },
  {
    q: 'Can I plan a round trip from Hyderabad on these routes?',
    a: 'These pages cover the journey into Hyderabad. Ask the team about a round trip for the same route if you need the cab to wait and travel back.',
  },
  {
    q: 'How do I check the fare for a journey into Hyderabad?',
    a: 'Share the pickup point, the drop point, the travel date, the passenger count and the vehicle you prefer. The team replies with the fare for that journey.',
  },
  {
    q: 'Does an enquiry confirm my booking?',
    a: 'No. An enquiry is not a confirmed booking. The team confirms the vehicle, the pickup time and the fare with you before the journey is booked.',
  },
]

const enquiry =
  'Hello SM Cabs and Tours, I would like to enquire about a cab to Hyderabad.'

export default function CabsToHyderabad() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt={heroAlt}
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
                <a href="/services" className="transition hover:text-orange">
                  Services
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Cabs to Hyderabad</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              Return Journeys
            </p>
            <h1 className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Cabs to Hyderabad from Nearby Cities
            </h1>
            <div className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange" />
            <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              Travelling back to Hyderabad? These pages cover the return direction, from a city or temple
              town into the city. Send your pickup point and the drop address in Hyderabad, and the team will
              discuss the journey with you.
            </p>

            <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
            </div>

            <ul className="animate-fade-up mt-6 grid max-w-xl gap-2.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[13px] font-medium text-white/85">
                  <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Cities With a Return Page</p>
            <h2 className="mt-3 display-title">All Cabs to Hyderabad Pages</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Every page below is a journey that ends in Hyderabad. Pick a city to read the route details and
              send your enquiry from there.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {returnRoutes.map((route, index) => (
              <Reveal key={route.href} delay={(index % 6) * 40}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <a href={route.href} className="block overflow-hidden">
                    <img
                      src={route.image}
                      alt={route.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-44"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold leading-snug text-navy">
                      <a href={route.href} className="transition hover:text-blue">
                        {route.name}
                      </a>
                    </h3>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate">{route.text}</p>
                    <a
                      href={route.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      {route.linkLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-slate">
              Route, travel time and fare depend on your pickup point, the stops you plan and the vehicle, so
              they are confirmed during the enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section id="how-to-book" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">How It Works</p>
            <h2 className="mt-3 display-title">Four Steps to Travel into Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              A short conversation on WhatsApp is all it takes to plan the journey.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="h-full rounded-2xl border border-navy/10 bg-white p-6">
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

      {/* Related */}
      <section id="related" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Related Services</p>
            <h2 className="mt-3 display-title">Plan the Rest of the Journey</h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {related.map((item, index) => (
              <Reveal key={item.href} delay={index * 50}>
                <a
                  href={item.href}
                  className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-navy/10 bg-mist/60 px-5 py-4 transition hover:border-navy/20 hover:text-blue"
                >
                  <span>
                    <span className="font-display text-[15px] font-bold text-navy group-hover:text-blue">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-slate">{item.text}</span>
                  </span>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-orange transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <p className="mt-8 inline-flex items-center gap-2 text-[13px] text-slate">
              <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
              Pickup from your address in the city, with the drop point in Hyderabad agreed in the enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Cabs to Hyderabad Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about a return journey? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about a cab to Hyderabad.')}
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

      {/* CTA */}
      <section id="contact" className="scroll-mt-24 bg-navy">
        <div className="container-x grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:py-24">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">
              <RouteIcon className="h-4 w-4" aria-hidden="true" />
              Return Journeys into Hyderabad
            </p>
            <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              Send Your Journey into Hyderabad
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share the pickup point, the drop address in Hyderabad, the date and the passenger count. The
              team will discuss the vehicle and the fare with you.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/15 bg-white/8 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">Also Useful</p>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Outstation cabs from Hyderabad', href: '/outstation-cabs-hyderabad' },
                  { label: 'All destinations', href: '/destinations' },
                  { label: 'Vehicle rates', href: '/hatchback-cab-hyderabad' },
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
