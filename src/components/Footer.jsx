import { Link } from 'react-router-dom'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { company } from '../config/company'
import { states, statePath, destinations } from '../data'
import { routes } from '../data/routes'
import { enquiryLink, telLink } from '../utils/whatsapp'

const featuredSlugs = ['tirupati', 'srisailam', 'hyderabad', 'madurai', 'hampi', 'sabarimala']

export default function Footer() {
  const featured = featuredSlugs
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .filter(Boolean)

  return (
    <footer className="mt-20 bg-navy text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-mark.png"
              alt=""
              width="44"
              height="44"
              className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain"
            />
            <span className="font-display text-lg font-semibold text-white">{company.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Cab services, pilgrimage tours and outstation travel across South India, with a dedicated travel
            guide for every destination and sightseeing location we cover.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a href={telLink()} className="flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.email}
            </a>
            <a
              href={enquiryLink('South India')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white"
            >
              <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
              WhatsApp enquiry
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">States</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {states.map((state) => (
              <li key={state.slug}>
                <Link to={statePath(state)} className="hover:text-white">
                  {state.name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Company
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white">
                About SM Cabs and Tours
              </Link>
            </li>
            <li>
              <Link to="/destinations" className="hover:text-white">
                Destination directory
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact and enquiries
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Popular destinations
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {featured.map((destination) => (
              <li key={destination.slug}>
                <Link to={`/destinations/${destination.state}/${destination.slug}`} className="hover:text-white">
                  {destination.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Outstation routes
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {routes.slice(0, 8).map((route) => (
              <li key={route.slug}>
                <Link to={`/routes/${route.slug}`} className="hover:text-white">
                  {route.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/routes" className="font-semibold text-orange hover:text-white">
                All routes
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 pb-32 pr-24 pt-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pr-8">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap gap-3">
            <Link to="/destinations" className="hover:text-white">
              Destinations
            </Link>
            <Link to="/routes" className="hover:text-white">
              Routes
            </Link>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
