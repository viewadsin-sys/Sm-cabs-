import { CheckCircle2, Compass, MapPin, MessageCircle, Route as RouteIcon } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import CtaBand from '../components/CtaBand'
import { company } from '../config/company'
import { attractions, destinations, states } from '../data'
import { routes } from '../data/routes'

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
]

export default function About() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-navy py-14 text-white">
        <div className="container-page max-w-3xl">
          <p className="eyebrow text-orange">About us</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Cab travel for South India&rsquo;s temple towns, hill roads and coastlines
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/85">
            {company.name} arranges cabs, pilgrimage tours and outstation travel for families, pilgrims,
            tourists and group travellers, with {company.city} as the base for most journeys.
          </p>
        </div>
      </section>

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <section aria-labelledby="story-heading">
            <h2 id="story-heading" className="font-display text-2xl font-semibold">
              How we work
            </h2>
            <div className="prose-body mt-4 text-sm leading-relaxed sm:text-base">
              <p>
                South India travel is rarely a straight line. A darshan slot at Tirumala, a forest road to
                Srisailam, a temple that closes in the middle of the day and a ferry that stops when the sea
                turns rough all shape how a trip has to be sequenced. Our work is to plan around those
                realities rather than around a fixed package.
              </p>
              <p>
                Most journeys begin with a WhatsApp message. You tell us where you want to go, where you are
                starting from, how many people are travelling and what dates you have in mind. We reply with
                the options that fit that trip, including whether a single day is realistic or whether an
                overnight stay will make the journey better.
              </p>
              <p>
                The destination guides on this site are written for the same purpose: to help you understand a
                place before you commit to the drive, and to make the order of stops obvious. Each state page
                links to its destinations, and each destination links to the individual temples, beaches,
                waterfalls and viewpoints around it.
              </p>
            </div>
          </section>

          <section aria-labelledby="coverage-heading" className="mt-10">
            <h2 id="coverage-heading" className="font-display text-2xl font-semibold">
              Where we travel
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              We cover {states.length} states, {destinations.length} destination guides and{' '}
              {attractions.length} individual sightseeing locations, along with {routes.length} outstation
              route guides.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {states.map((state) => (
                <li key={state.slug} className="card flex items-start gap-3 p-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span>
                    <span className="block font-display text-base font-semibold text-navy">{state.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed">{state.tagline}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="values-heading" className="mt-10">
            <h2 id="values-heading" className="font-display text-2xl font-semibold">
              What we do not do
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                'We do not quote fares or journey times on this site, because they change with the vehicle, the season and the road conditions. Ask us for your dates instead.',
                'We do not publish temple timings or darshan rules as fixed facts. These change, so confirm them with the temple or locally.',
                'We do not invent distances, entry fees or transport availability to fill a page.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm leading-relaxed">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold text-navy">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                <a href={company.whatsappBase} className="link-underline" target="_blank" rel="noopener noreferrer">
                  WhatsApp {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-orange" aria-hidden="true" />
                <span>Based in {company.city}, {company.state}</span>
              </li>
              <li className="flex items-center gap-2">
                <RouteIcon className="h-4 w-4 text-orange" aria-hidden="true" />
                <span>{company.serviceStates.join(' · ')}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate">{company.responseTime}</p>
          </div>
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold text-navy">Vehicle options</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              <li>Sedan for up to four passengers</li>
              <li>SUV for up to six passengers</li>
              <li>Tempo Traveller and larger vehicles for groups</li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-slate">
              Availability depends on your dates and route, so confirm while planning.
            </p>
          </div>
        </aside>
      </div>

      <div className="container-page">
        <CtaBand
          title="Tell us about the trip you have in mind"
          description="Send your destinations, dates and group size on WhatsApp and we will reply with the travel options that fit."
        />
      </div>
    </>
  )
}
