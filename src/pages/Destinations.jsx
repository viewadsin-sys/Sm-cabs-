import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import SearchPanel from '../components/SearchPanel'
import DestinationCard from '../components/DestinationCard'
import CtaBand from '../components/CtaBand'
import { attractions, destinations, destinationsByState, states, statePath } from '../data'
import { categoryLabel } from '../data/categories'
import { galleryFor } from '../utils/images'

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
]

export default function Destinations() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-navy py-14 text-white">
        <div className="container-page">
          <p className="eyebrow text-orange">Destination directory</p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Every destination and sightseeing place we cover
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
            {states.length} states, {destinations.length} destination guides and {attractions.length} individual
            sightseeing pages across South India. Each sightseeing place has its own page, its own travel notes
            and its own WhatsApp enquiry.
          </p>
        </div>
      </section>

      <div className="container-page mt-8">
        <SearchPanel />
      </div>

      <div className="container-page mt-12">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">Start with a state</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {states.map((state) => {
            const image = galleryFor(state.category, state.slug, state.name, 1)[0]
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
                  className="h-36 w-full object-cover opacity-70 transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <h3 className="font-display text-sm font-semibold text-white">{state.name}</h3>
                  <p className="text-[11px] text-white/70">{destinationsByState(state.slug).length} destinations</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {states.map((state) => (
        <section key={state.slug} className="container-page mt-14" aria-labelledby={`state-${state.slug}`}>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-navy/10 pb-3">
            <div>
              <h2 id={`state-${state.slug}`} className="font-display text-2xl font-semibold">
                {state.name}
              </h2>
              <p className="mt-1 text-sm">{state.tagline}</p>
            </div>
            <Link to={statePath(state)} className="inline-flex items-center gap-1 text-sm font-semibold text-orange">
              State guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinationsByState(state.slug).map((destination) => (
              <DestinationCard
                key={destination.slug}
                to={`/destinations/${destination.state}/${destination.slug}`}
                name={destination.name}
                tagline={destination.tagline}
                image={galleryFor(destination.category, destination.slug, destination.name, 1)[0]}
                category={destination.category}
                context={categoryLabel(destination.category)}
                footer={`${attractions.filter((item) => item.parent === destination.slug).length} sightseeing guides`}
              />
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-mist p-4 text-xs leading-relaxed text-slate">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
            <p>
              Looking for somewhere specific? Use the search above, or open the {state.name} state page for the
              full list of sights around each destination.
            </p>
          </div>
        </section>
      ))}

      <div className="container-page">
        <CtaBand
          title="Not sure which destinations fit into one trip?"
          description="Tell us what you want to cover and how many days you have. We will suggest a sequence that works on the road."
        />
      </div>
    </>
  )
}
