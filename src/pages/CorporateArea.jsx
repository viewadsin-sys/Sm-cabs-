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
  Sparkles,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { corporateAreas } from '../data/corporateAreas.js'

const heroHighlights = [
  'Employee Pickup and Drop',
  'Daily and Monthly Enquiries',
  'Corporate Guest Travel',
  'Multiple Vehicle Categories',
]

const requirements = [
  {
    title: 'Employee Pickup and Drop',
    text: 'Staff travel between home areas and your office.',
    icon: Users,
  },
  {
    title: 'Daily Office Transportation',
    text: 'Regular cab arrangements for office commuting.',
    icon: CalendarClock,
  },
  {
    title: 'Monthly Arrangements',
    text: 'Transportation requirements that continue over a period.',
    icon: Clock,
  },
  {
    title: 'Corporate Guest Travel',
    text: 'Cabs for visiting clients, guests and business partners.',
    icon: Sparkles,
  },
  {
    title: 'Business Meeting Travel',
    text: 'Travel for meetings, visits and appointments.',
    icon: ClipboardList,
  },
  {
    title: 'Customized Requirements',
    text: 'Company-specific routes, timings and vehicle needs.',
    icon: Car,
  },
]

const steps = [
  {
    title: 'Share Company Requirements',
    text: 'Tell us about your office and transportation needs.',
  },
  {
    title: 'Discuss Vehicle Options',
    text: 'Speak with our team about suitable vehicle categories.',
  },
  {
    title: 'Review the Arrangement',
    text: 'Review the travel plan discussed with our team.',
  },
  {
    title: 'Confirm the Details',
    text: 'Finalize the arrangement directly with SM Cabs & Tours.',
  },
]

export default function CorporateArea({ area }) {
  const otherAreas = corporateAreas.filter((item) => item.slug !== area.slug)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={area.image}
          alt={area.imageAlt}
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
              <li>
                <a href="/corporate-cab-services-hyderabad" className="transition hover:text-orange">
                  Corporate Cab Services
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">{area.name}</li>
            </ol>
          </nav>

          <div className="mt-10 max-w-3xl">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              Corporate Transportation in {area.name}
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[50px]"
              style={{ animationDelay: '130ms' }}
            >
              Corporate Cab Services in {area.name}
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              {area.intro}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '320ms' }}
            >
              <a
                href={waLink(
                  `Hello SM Cabs and Tours, I would like to request a corporate cab enquiry for our office in ${area.name}, Hyderabad.`,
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

            <p className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-white/60">
              <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              {area.descriptor}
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

      {/* About */}
      <section id="corporate-transportation" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">About This Area</p>
            <h2 className="mt-3 display-title">Company Travel in {area.name}</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate sm:text-base">{area.intro}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">{area.second}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                `Employee travel to and from ${area.name}`,
                'Shift-based pickup and drop enquiries',
                'Guest and client transportation',
                'Business meeting travel',
                'Staff group travel',
                'Customized company plans',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink(
                `Hello SM Cabs and Tours, I would like to discuss corporate transportation for our office in ${area.name}.`,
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
                src="/images/employee-pickup-drop-office.webp"
                alt="Employees with laptops walking towards a cab outside an office"
                width="1184"
                height="880"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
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

      {/* Requirements */}
      <section id="services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">What We Can Discuss</p>
            <h2 className="mt-3 display-title">Corporate Transportation Options</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Enquire about the type of corporate travel your office needs in {area.name}. Our team will
              discuss the arrangement with you.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {requirements.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <article className="flex h-full items-start gap-4 rounded-2xl border border-navy/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-navy">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-white px-4 py-3 text-[13px] leading-relaxed text-slate">
            These are enquiry options, not a guarantee of coverage. Fares, vehicle availability and
            arrangements are confirmed by our team.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section id="how-to-book" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Process</p>
            <h2 className="mt-3 display-title">How Corporate Booking Works</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Four steps to start a corporate transportation discussion for your {area.name} office.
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
            <h2 className="mt-3 display-title">Other Corporate Travel Areas in Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Corporate travel enquiries are also accepted for these business areas. These are enquiry
              locations, not a guarantee of coverage in every locality.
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

          <a
            href="/corporate-cab-services-hyderabad"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
          >
            Read the main corporate cab services page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about travel in {area.name}? Send it to our team on WhatsApp.
            </p>
            <a
              href={waLink(
                `Hello SM Cabs and Tours, I have a question about corporate cab services in ${area.name}.`,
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
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Office Transportation Enquiries
            </p>
            <h2 className="mt-3 font-display text-[26px] font-extrabold leading-tight text-white sm:text-[34px] lg:text-[38px]">
              Plan Corporate Travel in {area.name}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              Tell us about your office and the transportation you need. Our team will discuss suitable
              vehicle categories and the arrangement with you.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(
                  `Hello SM Cabs and Tours, I would like to request a corporate cab enquiry for our office in ${area.name}, Hyderabad.`,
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
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/15 bg-white/8 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange">
                Also Useful
              </p>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'All corporate cab services', href: '/corporate-cab-services-hyderabad' },
                  { label: 'Local cab services in Hyderabad', href: '/local-cab-services-hyderabad' },
                  { label: 'Airport cab services', href: '/airport-cab-services-hyderabad' },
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
