import { Link, useParams } from 'react-router-dom'
import { CircleDot, Compass, MapPin } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import DestinationHero from '../components/DestinationHero'
import ImageGallery from '../components/ImageGallery'
import AttractionCard from '../components/AttractionCard'
import TravelInformation from '../components/TravelInformation'
import RelatedDestinations from '../components/RelatedDestinations'
import FAQSection from '../components/FAQSection'
import BookingForm from '../components/BookingForm'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import {
  attractionPath,
  attractionsForDestination,
  destinationPath,
  getDestination,
  getState,
  relatedDestinations,
  resolvePlaceLinks,
  statePath,
} from '../data'
import { galleryFor } from '../utils/images'
import { enquiryLink } from '../utils/whatsapp'

export default function DestinationPage() {
  const { stateSlug, destinationSlug } = useParams()
  const destination = getDestination(stateSlug, destinationSlug)
  if (!destination) return <NotFound />

  const state = getState(destination.state)
  const gallery = galleryFor(destination.category, destination.slug, destination.name, 5)
  const childAttractions = attractionsForDestination(destination.slug)
  const nearby = relatedDestinations(destination, 3)
  const crossLinks = resolvePlaceLinks(destination.related || []).filter(
    (link) => link.to !== destinationPath(destination),
  )

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Destinations', to: '/destinations' },
    { label: state.name, to: statePath(state) },
    { label: destination.name, to: destinationPath(destination) },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <DestinationHero
        name={destination.name}
        headline={`Explore ${destination.name}`}
        intro={destination.intro}
        category={destination.category}
        region={state.name}
        image={gallery[0]}
        exploreTo="#sightseeing"
        exploreLabel="See what to visit"
        destinationName={`${destination.name}, ${state.name}`}
        meta={
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
            {childAttractions.length} sightseeing places
          </span>
        }
      />

      <div className="container-page">
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <section aria-labelledby="about-destination">
              <p className="eyebrow">About {destination.name}</p>
              <h2 id="about-destination" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                Why travellers come to {destination.name}
              </h2>
              <div className="prose-body mt-4 text-sm leading-relaxed sm:text-base">
                {destination.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <ImageGallery images={gallery} name={destination.name} />

            <section aria-labelledby="explore-destination" className="mt-12">
              <p className="eyebrow">Things to explore</p>
              <h2 id="explore-destination" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                What to see and do in {destination.name}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {destination.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-xl border border-navy/10 p-3.5 text-sm leading-relaxed">
                    <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <TravelInformation
              placeName={destination.name}
              location={`${destination.name}, ${state.name}. Around ${childAttractions.length} individual sightseeing places in and near the destination are covered on this site.`}
              travel={destination.travel}
            />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <BookingForm destination={`${destination.name}, ${state.name}`} />
            <div className="card p-5">
              <h2 className="font-display text-lg font-semibold text-navy">Quick enquiry</h2>
              <p className="mt-2 text-sm leading-relaxed">
                Prefer to message directly? The enquiry carries this destination automatically.
              </p>
              <a
                href={enquiryLink(destination.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 w-full"
              >
                Enquire about {destination.name}
              </a>
              <p className="mt-2 text-center text-xs text-slate">
                SM Cabs and Tours · replies during business hours
              </p>
            </div>
          </aside>
        </div>

        <section id="sightseeing" className="mt-14">
          <p className="eyebrow">Sightseeing</p>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            Main attractions in and around {destination.name}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed">
            Each place below has its own page with location-specific travel notes, things to see and a
            WhatsApp enquiry.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {childAttractions.map((attraction) => (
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

        {crossLinks.length > 0 && (
          <section className="mt-8 rounded-2xl border border-navy/10 bg-mist p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
              <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
              Related places with their own guides
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {crossLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-sm font-medium text-blue hover:border-orange hover:text-orange"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <RelatedDestinations
          items={nearby.map((item) => ({
            to: destinationPath(item),
            name: item.name,
            category: item.category,
            context: getState(item.state)?.name,
            image: galleryFor(item.category, item.slug, item.name, 1)[0],
          }))}
          title="Nearby destinations"
        />

        <CtaBand
          destination={`${destination.name}, ${state.name}`}
          title={`Plan your journey to ${destination.name} with SM Cabs and Tours`}
          description={`Looking to visit ${destination.name}? Contact SM Cabs and Tours to enquire about convenient cab services and travel arrangements.`}
          primaryLabel="Enquire on WhatsApp"
        />

        <FAQSection
          faqs={destination.faqs}
          title={`${destination.name} travel FAQs`}
          description={`Practical questions about visiting ${destination.name} and the places around it.`}
          id={`${destination.slug}-faqs`}
        />
      </div>
    </>
  )
}
