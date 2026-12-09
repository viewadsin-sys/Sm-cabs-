import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BedDouble,
  BusFront,
  CarFront,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Route as RouteIcon,
  Sparkles,
  Sun,
} from 'lucide-react'
import { attractions, destinations, states, statePath, destinationsByState } from '../data'
import { routes } from '../data/routes'
import { galleryFor, imageLibrary } from '../utils/images'
import { enquiryLink } from '../utils/whatsapp'
import DestinationCard from '../components/DestinationCard'
import SectionHeading from '../components/SectionHeading'
import SearchPanel from '../components/SearchPanel'
import CtaBand from '../components/CtaBand'
import FAQSection from '../components/FAQSection'

const featured = ['tirupati', 'srisailam', 'hyderabad', 'srikalahasti', 'madurai', 'hampi']

const homeFaqs = [
  {
    q: 'Which regions does SM Cabs and Tours cover?',
    a: 'We arrange cabs and tours across Andhra Pradesh, Telangana, Karnataka, Tamil Nadu and Kerala, including pilgrimage circuits, temple towns, hill stations and coastal destinations.',
  },
  {
    q: 'How do I get a quote for a temple trip?',
    a: 'Send your destination, pickup point, travel date and number of passengers on WhatsApp. The team replies with the available travel options for those dates.',
  },
  {
    q: 'Can several destinations be combined in one booking?',
    a: 'Yes. Multi-stop pilgrimage and sightseeing circuits are our usual arrangement, such as Tirupati with Srikalahasti, or Srisailam with Yaganti and Mahanandi.',
  },
  {
    q: 'Do you handle group pilgrimage travel?',
    a: 'Yes. Larger vehicles can be arranged for families and groups travelling together, subject to availability for your dates.',
  },
  {
    q: 'Is the travel guide content on this site official temple information?',
    a: 'No. The guides are written for planning and orientation. Temple timings, darshan arrangements and seasonal access should always be confirmed with the temple or locally before you travel.',
  },
]

export default function Home() {
  const featuredDestinations = featured
    .map((slug) => destinations.find((destination) => destination.slug === slug))
    .filter(Boolean)

  const popularRoutes = routes.slice(0, 6)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={imageLibrary['hero-highway'].src}
          alt="Winding highway through the hills of South India at sunrise"
          width="1392"
          height="752"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/30" aria-hidden="true" />
        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
              <Sparkles className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              Cabs · Pilgrimage tours · Sightseeing
            </p>
            <h1 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              South India, planned around your journey
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              From Tirumala darshan and the Srisailam forest road to Hampi, Madurai and the Kerala backwaters.
              Explore every destination we cover, then plan the trip with SM Cabs and Tours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/destinations" className="btn-primary">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore destinations
              </Link>
              <a
                href={enquiryLink('South India')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'States covered', value: states.length },
                { label: 'Destination guides', value: destinations.length },
                { label: 'Sightseeing guides', value: attractions.length },
                { label: 'Outstation routes', value: routes.length },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/15 bg-white/5 px-3 py-3">
                  <dt className="text-[11px] uppercase tracking-wide text-white/60">{stat.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-white">{stat.value}+</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page -mt-8 relative z-10">
        <SearchPanel />
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="State directories"
          title="Travel South India, state by state"
          description="Each state page links to its destination guides, and every destination links to the individual sightseeing places around it."
          action={{ label: 'All destinations', to: '/destinations' }}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((state) => {
            const image = galleryFor(state.category, state.slug, state.name, 1)[0]
            const count = destinationsByState(state.slug).length
            return (
              <Link
                key={state.slug}
                to={statePath(state)}
                className="group relative isolate overflow-hidden rounded-2xl bg-navy"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width="1248"
                  height="832"
                  loading="lazy"
                  className="h-44 w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-base font-semibold text-white">{state.name}</h3>
                  <p className="mt-0.5 text-xs text-white/70">{count} destination guides</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Most requested"
          title="Popular destination guides"
          description="Start with the places travellers ask us about most, then follow the links to the individual temples, beaches and viewpoints."
        />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((destination) => {
            const state = states.find((item) => item.slug === destination.state)
            const image = galleryFor(destination.category, destination.slug, destination.name, 1)[0]
            return (
              <DestinationCard
                key={destination.slug}
                to={`/destinations/${destination.state}/${destination.slug}`}
                name={destination.name}
                tagline={destination.tagline}
                image={image}
                category={destination.category}
                context={state?.name}
                footer={`${attractions.filter((item) => item.parent === destination.slug).length} sightseeing guides`}
              />
            )
          })}
        </div>
      </section>

      <section className="mt-16 bg-mist py-14">
        <div className="container-page">
          <SectionHeading
            eyebrow="How we travel"
            title="Cab arrangements built around temple timings and road realities"
            description="Every journey is planned with the darshan slot, the ghat roads and the day's driving hours in mind."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Sun,
                title: 'Temple and darshan trips',
                body: 'Early starts for darshan, hill-road timing for Tirumala, and stopovers planned around temple hours rather than a fixed itinerary.',
              },
              {
                icon: RouteIcon,
                title: 'Multi-stop pilgrimage circuits',
                body: 'Several shrines are close enough to combine by road. We help sequence Tirupati, Srikalahasti, Srisailam or the Godavari temples sensibly.',
              },
              {
                icon: BusFront,
                title: 'Family and group travel',
                body: 'Sedans, SUVs and larger vehicles for families, extended groups and pilgrimage parties, with luggage and seating matched to the trip.',
              },
            ].map((item) => (
              <article key={item.title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5">
                  <item.icon className="h-5 w-5 text-navy" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-16">
        <SectionHeading
          eyebrow="Outstation routes"
          title="Popular routes from Hyderabad"
          description="Route guides with the destinations along the way, the stops worth planning, and a WhatsApp enquiry for your dates."
          action={{ label: 'All outstation routes', to: '/routes' }}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularRoutes.map((route) => (
            <Link
              key={route.slug}
              to={`/routes/${route.slug}`}
              className="card-hover flex items-start gap-3 p-5"
            >
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange/10">
                <CarFront className="h-4 w-4 text-orange" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-base font-semibold text-navy">{route.title}</span>
                <span className="mt-1 block text-sm leading-relaxed">{route.summary}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue">
                  Route guide
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page mt-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Why travel with us</p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              A guide for every stop, and a person to ask before you book
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              This site exists so you can read about a place before committing to the drive. Each destination
              and sightseeing page is written for that location, links back to its parent destination, and
              gives you a direct WhatsApp line for the journey.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Destination-specific guides instead of one generic page',
                'Clear internal links from state to destination to sightseeing place',
                'WhatsApp enquiries that carry your destination and trip details',
                'No invented fares, distances or timings',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: MapPin, title: 'Five states covered', body: 'Andhra Pradesh, Telangana, Karnataka, Tamil Nadu and Kerala.' },
              { icon: CarFront, title: 'Cabs for every trip', body: 'Drops, round trips, darshan days and multi-day circuits.' },
              { icon: BedDouble, title: 'Overnight-friendly planning', body: 'Routes sequenced so temple towns and hill roads are not rushed.' },
              { icon: MessageCircle, title: 'WhatsApp first', body: 'Send your dates and details, get the options that fit.' },
            ].map((item) => (
              <article key={item.title} className="card p-5">
                <item.icon className="h-5 w-5 text-orange" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page">
        <CtaBand />
        <FAQSection faqs={homeFaqs} title="Questions travellers ask before booking" id="home-faqs" />
      </div>
    </>
  )
}
