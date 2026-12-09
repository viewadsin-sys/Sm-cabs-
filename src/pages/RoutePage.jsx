import { Link, useParams } from 'react-router-dom'
import { ArrowLeftRight, CircleDot, MapPin } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import DestinationHero from '../components/DestinationHero'
import TravelInformation from '../components/TravelInformation'
import BookingForm from '../components/BookingForm'
import FAQSection from '../components/FAQSection'
import RelatedDestinations from '../components/RelatedDestinations'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import { getRoute, routes } from '../data/routes'
import { destinations, getDestinationBySlug, getState, resolvePlaceLinks, statePath } from '../data'
import { galleryFor, imageLibrary } from '../utils/images'


export default function RoutePage() {
  const { routeSlug } = useParams()
  const route = getRoute(routeSlug)
  if (!route) return <NotFound />

  const destination = getDestinationBySlug(route.destinationSlug)
  const state = destination ? getState(destination.state) : undefined
  const placeLinks = resolvePlaceLinks(route.attractions)
  const relatedRoutes = routes
    .filter((item) => item.slug !== route.slug)
    .filter((item) => item.from === route.from || item.to === route.to)
    .slice(0, 3)

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Outstation Routes', to: '/routes' },
    { label: route.title, to: `/routes/${route.slug}` },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <DestinationHero
        name={route.title}
        headline={`${route.from} to ${route.to} cab`}
        intro={route.intro}
        region="Outstation route"
        image={imageLibrary['hero-highway']}
        exploreTo={destination ? `/destinations/${destination.state}/${destination.slug}` : undefined}
        exploreLabel={destination ? `${route.to} travel guide` : undefined}
        destinationName={route.to}
      />

      <div className="container-page">
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <section aria-labelledby="route-about">
              <p className="eyebrow">Route guide</p>
              <h2 id="route-about" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                Planning the {route.from} to {route.to} drive
              </h2>
              <div className="prose-body mt-4 text-sm leading-relaxed sm:text-base">
                {route.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <TravelInformation
              placeName={route.to}
              location={`${route.from} to ${route.to}${state ? `, ${state.name}` : ''}.`}
              travel={route.tips}
            />

            {placeLinks.length > 0 && (
              <section className="mt-10">
                <p className="eyebrow">Along the route</p>
                <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                  Places worth planning around
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {placeLinks.map((place) => (
                    <li key={place.to}>
                      <Link
                        to={place.to}
                        className="flex items-start gap-2 rounded-xl border border-navy/10 p-3.5 text-sm transition hover:border-orange/40 hover:bg-mist"
                      >
                        <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                        <span>
                          <span className="block font-semibold text-navy">{place.name}</span>
                          <span className="mt-0.5 block text-xs text-slate">
                            {place.kind === 'destination' ? 'Destination guide' : 'Sightseeing guide'}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {relatedRoutes.length > 0 && (
              <section className="mt-10">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                  <ArrowLeftRight className="h-4 w-4 text-orange" aria-hidden="true" />
                  Related outstation routes
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {relatedRoutes.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/routes/${item.slug}`}
                      className="card flex items-start gap-3 p-4 transition hover:shadow-lift"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-semibold text-navy">{item.title}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-slate">{item.summary}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <BookingForm destination={`${route.to} (from ${route.from})`} />
            {destination && (
              <div className="card p-5">
                <h2 className="font-display text-lg font-semibold text-navy">Destination guide</h2>
                <p className="mt-2 text-sm leading-relaxed">
                  Read about {destination.name} before you travel, including the sights around it.
                </p>
                <Link
                  to={`/destinations/${destination.state}/${destination.slug}`}
                  className="btn-outline mt-4 w-full"
                >
                  {destination.name} travel guide
                </Link>
              </div>
            )}
          </aside>
        </div>

        {destination && (
          <RelatedDestinations
            items={[destination]
              .concat(
                destinations
                  .filter((item) => item.state === destination.state && item.slug !== destination.slug)
                  .slice(0, 2),
              )
              .map((item) => ({
                to: `/destinations/${item.state}/${item.slug}`,
                name: item.name,
                category: item.category,
                context: getState(item.state)?.name,
                image: galleryFor(item.category, item.slug, item.name, 1)[0],
              }))}
            title={`Around ${route.to}`}
            eyebrow="Continue the trip"
          />
        )}

        <CtaBand
          destination={`${route.to} (from ${route.from})`}
          title={`Book the ${route.title} cab with SM Cabs and Tours`}
          description="Share your travel date, pickup point and group size, and we will reply with the options for this route."
          primaryLabel="Enquire on WhatsApp"
          secondary={state ? { label: `${state.name} destinations`, to: statePath(state) } : undefined}
        />

        <FAQSection
          faqs={route.faqs}
          title={`${route.title} FAQs`}
          description={`Practical questions about travelling from ${route.from} to ${route.to}.`}
          id={`${route.slug}-faqs`}
        />
      </div>
    </>
  )
}
