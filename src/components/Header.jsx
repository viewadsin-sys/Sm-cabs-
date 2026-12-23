import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X, MessageCircle, Phone } from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../config/company.js'

export const serviceLinks = [
  { label: 'All Cab Services', href: '/services', description: 'Local, airport and outstation options' },
  {
    label: 'Local Cabs in Hyderabad',
    href: '/local-cab-services-hyderabad',
    description: 'Hourly, full-day and corporate travel',
  },
  {
    label: 'Outstation Cabs from Hyderabad',
    href: '/outstation-cabs-hyderabad',
    description: 'One-way, round-trip and multi-city trips',
  },
  {
    label: 'Cabs to Hyderabad',
    href: '/cabs-to-hyderabad',
    description: 'Return journeys from nearby cities into Hyderabad',
  },
  {
    label: 'Airport Cabs in Hyderabad',
    href: '/airport-cab-services-hyderabad',
    description: 'Pickup and drop at the airport',
  },
  {
    label: 'Pilgrimage Tours from Hyderabad',
    href: '/pilgrimage-tour-packages-hyderabad',
    description: 'Temple journeys and multi-temple tours',
  },
  {
    label: 'Holiday Packages from Hyderabad',
    href: '/holiday-packages-from-hyderabad',
    description: 'Family, hill station and custom trips',
  },
  {
    label: 'Corporate Cabs in Hyderabad',
    href: '/corporate-cab-services-hyderabad',
    description: 'Employee pickup, drop and business travel',
  },
]

const servicePaths = serviceLinks.map((item) => item.href)

const plainNavItems = [
  { label: 'Home', href: '/', path: '/' },
  { label: 'About Us', href: '/about', path: '/about' },
]

const tailNavItems = [
  { label: 'Destinations', href: '/destinations', path: '/destinations' },
  { label: 'Blogs', href: '/blogs', path: '/blogs' },
  { label: 'Contact Us', href: '/contact-us', path: '/contact-us' },
]

export default function Header({ currentPath = '/' }) {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const servicesRef = useRef(null)
  const hoverOpenedRef = useRef(false)

  const servicesActive = servicePaths.includes(currentPath)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onPointerDown = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2.5" aria-label="SM Travels home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy">
            <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
              <path d="M14 40h36l-4-12a6 6 0 0 0-5.7-4H23.7A6 6 0 0 0 18 28z" fill="#F5860B" />
              <circle cx="22" cy="44" r="4" fill="#FFFFFF" />
              <circle cx="42" cy="44" r="4" fill="#FFFFFF" />
            </svg>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-display text-[14px] font-extrabold tracking-tight text-navy sm:text-[15px]">
              SM Travels
            </span>
            <span className="block whitespace-nowrap text-[9px] font-semibold tracking-[0.04em] text-blue sm:text-[10px]">
              {company.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {plainNavItems.map((item) => {
            const active = item.path && item.path === currentPath
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition hover:text-blue ${
                  active ? 'text-blue' : 'text-navy/80'
                }`}
              >
                {item.label}
              </a>
            )
          })}

          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => {
              hoverOpenedRef.current = true
              setServicesOpen(true)
            }}
            onMouseLeave={() => {
              hoverOpenedRef.current = false
              setServicesOpen(false)
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (servicesOpen && hoverOpenedRef.current) {
                  hoverOpenedRef.current = false
                  setServicesOpen(true)
                  return
                }
                hoverOpenedRef.current = false
                setServicesOpen((value) => !value)
              }}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-sm font-medium transition hover:text-blue ${
                servicesActive || servicesOpen ? 'text-blue' : 'text-navy/80'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3">
                <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-2 shadow-[0_24px_60px_-30px_rgba(2,34,90,0.45)]">
                  {serviceLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={currentPath === item.href ? 'page' : undefined}
                      className={`block rounded-xl px-3 py-2.5 transition hover:bg-mist ${
                        currentPath === item.href ? 'bg-mist' : ''
                      }`}
                    >
                      <span className="block text-[13.5px] font-semibold text-navy">{item.label}</span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-slate">
                        {item.description}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {tailNavItems.map((item) => {
            const active = item.path && item.path === currentPath
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition hover:text-blue ${
                  active ? 'text-blue' : 'text-navy/80'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy xl:flex"
          >
            <Phone className="h-4 w-4 text-blue" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <a
            href={waLink(defaultEnquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Book Your Cab
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy/15 text-navy lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-navy/10 bg-white lg:hidden">
          <nav className="container-x flex flex-col py-3" aria-label="Mobile">
            {plainNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy/5 py-3 text-sm font-medium text-navy"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => setMobileServicesOpen((value) => !value)}
              aria-expanded={mobileServicesOpen}
              className="flex items-center justify-between border-b border-navy/5 py-3 text-left text-sm font-medium text-navy"
            >
              Our Services
              <ChevronDown
                className={`h-4 w-4 text-blue transition ${mobileServicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {mobileServicesOpen && (
              <div className="border-b border-navy/5 py-2 pl-3">
                {serviceLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={currentPath === item.href ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-sm ${
                      currentPath === item.href
                        ? 'bg-mist font-semibold text-blue'
                        : 'font-medium text-navy/85'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}

            {tailNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy/5 py-3 text-sm font-medium text-navy"
              >
                {item.label}
              </a>
            ))}

            <div className="flex flex-col gap-2 py-4">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab
              </a>
              <a href={company.phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {company.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
