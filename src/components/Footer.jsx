import { MessageCircle, Phone } from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Local Cab Services', href: '/local-cab-services-hyderabad' },
  { label: 'Outstation Cab Services', href: '/outstation-cabs-hyderabad' },
  { label: 'Airport Cab Services', href: '/airport-cab-services-hyderabad' },
  { label: 'Pilgrimage Tour Services', href: '/pilgrimage-tour-packages-hyderabad' },
  { label: 'Holiday Packages', href: '/holiday-packages-from-hyderabad' },
  { label: 'Corporate Cab Services', href: '/corporate-cab-services-hyderabad' },
  { label: 'Our Services', href: '/services' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Contact Us', href: '/contact-us' },
]

const serviceLinks = [
  'Outstation Cab Services',
  'Pilgrimage Tours',
  'Local Sightseeing',
  'One-Way Cab Services',
  'Round-Trip Cab Services',
  'Multi-Day Tours',
]

const destinationLinks = [
  'Tirupati',
  'Srisailam',
  'Araku',
  'Vijayawada',
  'Srikalahasti',
  'Mantralayam',
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
                <path d="M14 40h36l-4-12a6 6 0 0 0-5.7-4H23.7A6 6 0 0 0 18 28z" fill="#F5860B" />
                <circle cx="22" cy="44" r="4" fill="#FFFFFF" />
                <circle cx="42" cy="44" r="4" fill="#FFFFFF" />
              </svg>
            </span>
            <span className="font-display text-base font-extrabold">SM Cabs &amp; Tours</span>
          </div>
          <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-orange">
            Your Journey, Our Responsibility.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            SM Cabs &amp; Tours helps travellers enquire about local cabs, outstation trips, airport
            transfers, pilgrimage tours and holiday packages across Hyderabad and popular destinations in
            South India.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="text-sm text-white/70 transition hover:text-orange">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Our Services</h2>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map((item) => (
              <li key={item}>
                <a
                  href={waLink(`Hello SM Cabs and Tours, I would like to enquire about ${item}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition hover:text-orange"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
            Popular Destinations
          </h2>
          <ul className="mt-4 space-y-2.5">
            {destinationLinks.map((item) => (
              <li key={item}>
                <a
                  href={waLink(`Hello SM Cabs and Tours, I would like to enquire about a cab to ${item}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition hover:text-orange"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <h2 className="mt-6 font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/70 transition hover:text-orange"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp: {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={company.phoneHref}
                className="flex items-center gap-2 text-sm text-white/70 transition hover:text-orange"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call: {company.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/55">© 2026 SM Cabs &amp; Tours. All Rights Reserved.</p>
          <p className="max-w-xl text-white/55">
            Travel arrangements, vehicle availability and fares are subject to confirmation at the time of
            booking.
          </p>
        </div>
      </div>
    </footer>
  )
}
