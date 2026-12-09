import { Link, useParams } from 'react-router-dom'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import DestinationHero from '../components/DestinationHero'
import DestinationCard from '../components/DestinationCard'
import AttractionCard from '../components/AttractionCard'
import FAQSection from '../components/FAQSection'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import {
  attractions,
  attractionPath,
  destinationsByState,
  getState,
  statePath,
} from '../data'
import { galleryFor } from '../utils/images'

export default function StatePage() {
  const { stateSlug } = useParams()
  const state = getState(stateSlug)
  if (!state) return <NotFound />

  const stateDestinations = destinationsByState(state.slug)
  const destinationSlugs = stateDestinations.map((destination) => destination.slug)
  const stateAttractions = attractions
    .filter((attraction) => destinationSlugs.includes(attraction.parent))
    .slice(0, 8)
  const hero = galleryFor(state.category, state.slug, state.name, 1)[0]

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Destinations', to: '/destinations' },
    { label: state.name, to: statePath(state) },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <DestinationHero
        name={state.name}
        headline={`${state.name} travel guide`}
        intro={state.intro}
        category={state.category}
        region="South India"
        image={hero}
        exploreTo="#destinations"
        exploreLabel="See destinations"
        destinationName={state.name}
        meta={
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
            {stateDestinations.length} destinations
          </span>
        }
      />

      <div className="container-page mt-12 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <section aria-labelledby="about-state">
            <p className="eyebrow">About the state</p>
            <h2 id="about-state" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              Travelling through {state.name}
            </h2>
            <div className="prose-body mt-4 text-sm leading-relaxed sm:text-base">
              {state.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="state-highlights" className="mt-10">
            <p className="eyebrow">What the state is known for</p>
            <h2 id="state-highlights" className="mt-2 font-display text-2xl font-semibold">
              Highlights of {state.name}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {state.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 rounded-xl bg-mist p-3.5 text-sm leading-relaxed">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="card h-fit p-5">
          <h2 className="font-display text-lg font-semibold text-navy">Destination guides</h2>
          <ul className="mt-3 space-y-2">
            {stateDestinations.map((destination) => (
              <li key={destination.slug}>
                <Link
                  to={`/destinations/${destination.state}/${destination.slug}`}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-navy transition hover:bg-mist"
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
                    {destination.name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section id="destinations" className="container-page mt-14">
        <p className="eyebrow">Destinations</p>
        <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          Destinations in {state.name}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stateDestinations.map((destination) => (
            <DestinationCard
              key={destination.slug}
              to={`/destinations/${destination.state}/${destination.slug}`}
              name={destination.name}
              tagline={destination.tagline}
              image={galleryFor(destination.category, destination.slug, destination.name, 1)[0]}
              category={destination.category}
              context={state.name}
              footer={`${attractions.filter((item) => item.parent === destination.slug).length} sightseeing guides`}
            />
          ))}
        </div>
      </section>

      <section className="container-page mt-14">
        <p className="eyebrow">Sightseeing across the state</p>
        <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          Individual places worth planning around
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stateAttractions.map((attraction) => (
            <AttractionCard
              key={attraction.slug}
              to={attractionPath(attraction)}
              name={attraction.name}
              tagline={attraction.tagline}
              image={galleryFor(attraction.category, attraction.slug, attraction.name, 1)[0]}
              category={attraction.category}
            />
          ))}
        </div>
      </section>

      <div className="container-page">
        <CtaBand
          destination={`${state.name} (South India)`}
          title={`Plan a ${state.name} journey with SM Cabs and Tours`}
          description={`Tell us which ${state.name} destinations you want to cover and how many days you have. We will reply with the travel options for your dates.`}
        />
        <FAQSection faqs={state.faqs} title={`${state.name} travel questions`} id={`${state.slug}-faqs`} />
      </div>
    </>
  )
}
