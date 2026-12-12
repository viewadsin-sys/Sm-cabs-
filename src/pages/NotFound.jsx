import { ArrowRight, Compass, Home, MessageCircle, Phone } from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const links = [
  { label: 'Cab Services', href: '/services' },
  { label: 'Outstation Cabs from Hyderabad', href: '/outstation-cabs-hyderabad' },
  { label: 'Tourist Destinations', href: '/destinations' },
  { label: 'Pilgrimage Tours', href: '/pilgrimage-tour-packages-hyderabad' },
  { label: 'Contact Us', href: '/contact-us' },
]

export default function NotFound() {
  return (
    <section className="bg-mist py-16 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Error 404</p>
          <h1 className="mt-3 display-title">Page Not Found</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
            The page you asked for is not on this website. Check the address, or use one of the links
            below to find cab services, destinations or our contact details.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/" className="btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              Go to Home
            </a>
            <a href="/destinations" className="btn-outline">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore Destinations
            </a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-navy/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-navy">Popular Pages</h2>
          <ul className="mt-4 divide-y divide-navy/10">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex items-center justify-between gap-3 py-3 text-sm font-semibold text-navy transition hover:text-blue"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-blue" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={company.phoneHref} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {company.phoneDisplay}
            </a>
            <a
              href={waLink(defaultEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
