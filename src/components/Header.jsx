import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { company, navLinks } from '../config/company'
import { states, destinationsByState, statePath } from '../data'
import { enquiryLink, telLink } from '../utils/whatsapp'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [statesOpen, setStatesOpen] = useState(false)
  const location = useLocation()
  const isDestinations = location.pathname.startsWith('/destinations')

  const closeAll = () => {
    setMobileOpen(false)
    setStatesOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white">
      <div className="hidden bg-navy text-white md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <p className="flex items-center gap-2 text-white/80">
            <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            Andhra Pradesh · Telangana · Karnataka · Tamil Nadu · Kerala
          </p>
          <a href={telLink()} className="flex items-center gap-2 text-white/90 hover:text-white">
            <Phone className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to="/" className="flex items-center gap-3" onClick={closeAll} aria-label={`${company.name} home`}>
          <img
            src="/images/logo-mark.png"
            alt=""
            width="44"
            height="44"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-navy md:text-lg">
              SM Cabs <span className="text-orange">&</span> Tours
            </span>
            <span className="hidden whitespace-nowrap text-xs text-slate sm:block">
              Pilgrimage · Sightseeing · Outstation
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navLinks.map((link) =>
            link.to === '/destinations' ? (
              <div
                key={link.to}
                className="group relative"
                onMouseEnter={() => setStatesOpen(true)}
                onMouseLeave={() => setStatesOpen(false)}
              >
                <NavLink
                  to={link.to}
                  className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition ${
                    isDestinations ? 'text-orange' : 'text-navy hover:text-blue'
                  }`}
                  aria-expanded={statesOpen}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </NavLink>
                <div
                  className={`absolute left-0 top-full w-64 rounded-2xl border border-navy/10 bg-white p-2 shadow-lift transition ${
                    statesOpen ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  {states.map((state) => (
                    <Link
                      key={state.slug}
                      to={statePath(state)}
                      className="block rounded-xl px-3 py-2 text-sm text-navy hover:bg-mist"
                      onClick={closeAll}
                    >
                      <span className="font-medium">{state.name}</span>
                      <span className="block text-xs text-slate">
                        {destinationsByState(state.slug).length} destination guides
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition ${
                    isActive ? 'text-orange' : 'text-navy hover:text-blue'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={enquiryLink('South India')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary whitespace-nowrap px-5 py-2.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Enquiry
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-navy/15 p-2 text-navy xl:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-navy/10 bg-white xl:hidden">
          <div className="container-page space-y-1 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeAll}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-mist text-orange' : 'text-navy'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate">
              States
            </p>
            {states.map((state) => (
              <Link
                key={state.slug}
                to={statePath(state)}
                onClick={closeAll}
                className="block rounded-lg px-3 py-2 text-sm text-navy"
              >
                {state.name}
              </Link>
            ))}
            <a
              href={enquiryLink('South India')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 w-full"
              onClick={closeAll}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <a href={telLink()} className="btn-outline mt-2 w-full">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
