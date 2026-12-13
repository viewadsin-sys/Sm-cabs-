import { Fragment } from 'react'
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import VehicleRates from '../components/VehicleRates.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { vehiclePages } from '../data/vehiclePages.js'
import { vehicleLocationPagesByVehicle } from '../data/vehicleLocationPages.js'

export default function VehiclePage({ vehicle }) {
  const related =
    vehicle.related ||
    vehiclePages
      .filter((item) => item.slug !== vehicle.slug)
      .map((item) => ({
        name: item.name,
        href: `/${item.slug}`,
        text: item.suitedFor[0].text,
        image: item.image,
        imageAlt: item.imageAlt,
      }))
  const place = vehicle.locality || 'Hyderabad'
  const areaPages = vehicle.nearby ? [] : vehicleLocationPagesByVehicle[vehicle.slug] || []
  const enquiry = `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} in ${place}.`

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          width="1184"
          height="880"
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
              {vehicle.parentPath ? (
                <Fragment key="vehicle-parent">
                  <li>
                    <a href={vehicle.parentPath} className="transition hover:text-orange">
                      {vehicle.parentName}
                    </a>
                  </li>
                </Fragment>
              ) : (
                <Fragment key="vehicle-services">
                  <li>
                    <a href="/services" className="transition hover:text-orange">
                      Services
                    </a>
                  </li>
                </Fragment>
              )}
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">{place === 'Hyderabad' ? vehicle.name : place}</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              {vehicle.eyebrow}
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
              style={{ animationDelay: '130ms' }}
            >
              {vehicle.h1}
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-5 max-w-xl text-[15px] font-semibold leading-relaxed text-white sm:text-base"
              style={{ animationDelay: '240ms' }}
            >
              {vehicle.tagline}
            </p>

            <div
              className="animate-fade-up mt-5 flex flex-wrap items-center gap-x-3 gap-y-2"
              style={{ animationDelay: '280ms' }}
            >
              <span className="inline-flex items-baseline gap-1.5 rounded-full bg-white px-4 py-1.5 font-display text-[13px] font-extrabold text-navy sm:text-sm">
                Starting rate
                <span className="text-[15px] text-orange sm:text-base">₹{vehicle.ratePerKm}</span>
                <span className="text-[12px] font-semibold text-slate">/ km</span>
              </span>
              {vehicle.rateNote ? (
                <span className="text-[13px] text-white/75">{vehicle.rateNote}</span>
              ) : null}
            </div>

            <p
              className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '310ms' }}
            >
              {vehicle.intro[0]}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire About the {vehicle.name}
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Where it fits */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <p className="section-label">Where It Fits</p>
            <h2 className="mt-3 display-title max-w-3xl">Journeys That Suit the {vehicle.name}</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate sm:text-base">
              {vehicle.intro[1]}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vehicle.suitedFor.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="card card-hover h-full">
                  <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-10 rounded-2xl border border-navy/10 bg-white px-5 py-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
                {vehicle.nearby ? 'Nearby areas' : 'Pickup areas'}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {(vehicle.nearby || areaPages).map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
                    >
                      <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                      {item.locality || item.name}
                    </a>
                  </li>
                ))}
              </ul>
              {vehicle.parentPath ? (
                <a
                  href={vehicle.parentPath}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy underline decoration-navy/25 underline-offset-4 transition hover:text-blue"
                >
                  All {vehicle.name} pages in Hyderabad
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-6 rounded-2xl border border-navy/10 bg-mist px-5 py-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-orange">
                Vehicle pages
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {vehicle.journeys.map((journey) => (
                  <li key={journey.href}>
                    <a
                      href={journey.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
                    >
                      {journey.name}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10">
              <VehicleRates title="Starting Rate per Kilometre" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other vehicles */}
      <section className="bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <p className="section-label">Other Categories</p>
            <h2 className="mt-3 display-title max-w-3xl">
              {vehicle.nearby ? `Other Vehicle Categories in ${place}` : 'Compare the Other Vehicle Categories'}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.href} delay={index * 50}>
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_22px_46px_-30px_rgba(2,34,90,0.45)]">
                  <a href={item.href} className="block overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-40 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-navy">
                      <a href={item.href} className="transition hover:text-blue">
                        {item.name}
                      </a>
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{item.text}</p>
                    <a
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      {vehicle.nearby ? `${item.name} in ${place}` : `${item.name} cab page`}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">{vehicle.name} Cab Questions</h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
              {vehicle.faqs.map((faq) => (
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
      <section className="relative isolate overflow-hidden bg-navy">
        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label light">Next Step</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Send Your {vehicle.name} Enquiry on WhatsApp
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Share your pickup point, destination, travel date and passenger count. Our team will discuss
              the vehicle availability and the fare with you.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <a href="/services" className="btn-light">
                All Cab Services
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
