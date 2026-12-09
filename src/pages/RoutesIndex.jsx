import { Link } from 'react-router-dom'
import { ArrowRight, CarFront, MapPin } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import CtaBand from '../components/CtaBand'
import FAQSection from '../components/FAQSection'
import { routes } from '../data/routes'

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Outstation Routes', to: '/routes' },
]

const routeFaqs = [
  {
    q: 'How are outstation fares worked out?',
    a: 'Fares depend on the vehicle, the number of days, the route and the season, so we quote per enquiry rather than publishing fixed prices.',
  },
  {
    q: 'Can a route be customised?',
    a: 'Yes. Most trips add stops along the way, and the route pages list the destinations that fit naturally into each drive.',
  },
  {
    q: 'Are return journeys listed separately?',
    a: 'Yes. Every return leg has its own page, because the timing, stops and practical notes differ by direction.',
  },
  {
    q: 'How early should an outstation cab be booked?',
    a: 'Earlier is better for weekends, festival periods and group vehicles. Send your dates as soon as the trip is decided.',
  },
]

export default function RoutesIndex() {
  const outbound = routes.filter((route) => route.slug.startsWith('hyderabad-to-'))
  const returns = routes.filter((route) => route.slug.endsWith('-to-hyderabad'))

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-navy py-14 text-white">
        <div className="container-page">
          <p className="eyebrow text-orange">Outstation routes</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Outstation cab routes from Hyderabad and back
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            Each route has its own guide covering what is along the way, how the day is usually planned, and
            the destinations worth adding. Return legs are listed separately.
          </p>
        </div>
      </section>

      <div className="container-page mt-12">
        <h2 className="font-display text-2xl font-semibold">From Hyderabad</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {outbound.map((route) => (
            <Link key={route.slug} to={`/routes/${route.slug}`} className="card-hover flex flex-col p-5">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-orange">
                <CarFront className="h-4 w-4" aria-hidden="true" />
                Outstation
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-navy">{route.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{route.summary}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue">
                Route guide
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold">Return journeys to Hyderabad</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {returns.map((route) => (
            <Link key={route.slug} to={`/routes/${route.slug}`} className="card-hover flex flex-col p-5">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Return leg
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-navy">{route.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed">{route.summary}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue">
                Route guide
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <CtaBand
          title="Need a route that is not listed?"
          description="These are the most requested outstation routes, but trips can be planned to any of the destinations on this site. Send the details on WhatsApp."
        />

        <FAQSection faqs={routeFaqs} title="Outstation booking questions" id="route-faqs" />
      </div>
    </>
  )
}
