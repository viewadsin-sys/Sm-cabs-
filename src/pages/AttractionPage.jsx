import { Link, useParams } from 'react-router-dom'
import { CircleDot, MapPin } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import DestinationHero from '../components/DestinationHero'
import ImageGallery from '../components/ImageGallery'
import TravelInformation from '../components/TravelInformation'
import RelatedDestinations from '../components/RelatedDestinations'
import AttractionCard from '../components/AttractionCard'
import FAQSection from '../components/FAQSection'
import BookingForm from '../components/BookingForm'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'
import {
  attractionPath,
  destinationPath,
  getAttractionInState,
  getDestinationBySlug,
  getState,
  relatedAttractions,
  relatedDestinations,
  statePath,
} from '../data'
import { galleryFor } from '../utils/images'

export default function AttractionPage() {
  const { stateSlug, destinationSlug, attractionSlug } = useParams()
  const attraction = getAttractionInState(stateSlug, destinationSlug, attractionSlug)
  if (!attraction) return <NotFound />

  const destination = getDestinationBySlug(attraction.parent)
  const state = getState(destination.state)
  const gallery = galleryFor(attraction.category, attraction.slug, attraction.name, 5)
  const siblings = relatedAttractions(attraction, 4)
  const nearby = relatedDestinations(destination, 3)

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Destinations', to: '/destinations' },
    { label: state.name, to: statePath(state) },
    { label: destination.name, to: destinationPath(destination) },
    { label: attraction.name, to: attractionPath(attraction) },
  ]

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <DestinationHero
        name={attraction.name}
        headline={attraction.name === destination.name ? attraction.name : `Explore ${attraction.name}`}
        intro={attraction.intro}
        category={attraction.category}
        region={`${destination.name}, ${state.name}`}
        image={gallery[0]}
        exploreTo={destinationPath(destination)}
        exploreLabel={`All of ${destination.name}`}
        destinationName={attraction.name}
      />

      <div className="container-page">
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <section aria-labelledby="about-attraction">
              <p className="eyebrow">About {attraction.name}</p>
              <h2 id="about-attraction" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                {attraction.tagline}
              </h2>
              <div className="prose-body mt-4 text-sm leading-relaxed sm:text-base">
                {attraction.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">
                {attraction.name} is part of the{' '}
                <Link to={destinationPath(destination)} className="link-underline">
                  {destination.name}
                </Link>{' '}
                travel guide, in{' '}
                <Link to={statePath(state)} className="link-underline">
                  {state.name}
                </Link>
                .
              </p>
            </section>

            <ImageGallery images={gallery} name={attraction.name} />

            <section aria-labelledby="things-to-see" className="mt-12">
              <p className="eyebrow">Things to see</p>
              <h2 id="things-to-see" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                What to look for at {attraction.name}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {attraction.things.map((item) => (
                  <li key={item} className="flex items-start gap-2 rounded-xl border border-navy/10 p-3.5 text-sm leading-relaxed">
                    <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <TravelInformation
              placeName={attraction.name}
              location={`${attraction.name} is visited as part of the ${destination.name} itinerary in ${state.name}.`}
              travel={attraction.travel}
            />

            <section className="mt-10 rounded-2xl border border-navy/10 bg-mist p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold text-navy">
                <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                Where this fits in the trip
              </h2>
              <p className="mt-2 text-sm leading-relaxed">
                {attraction.name} sits within the {destination.name} area. If you are planning several stops,
                open the {destination.name} guide to see the other places nearby and the order they are usually
                visited in.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={destinationPath(destination)} className="btn-outline px-4 py-2 text-xs">
                  {destination.name} travel guide
                </Link>
                <Link to={statePath(state)} className="btn-outline px-4 py-2 text-xs">
                  {state.name} destinations
                </Link>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <BookingForm destination={`${attraction.name}, ${destination.name}`} />
          </aside>
        </div>

        {siblings.length > 0 && (
          <section className="mt-14">
            <p className="eyebrow">Related sightseeing</p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
              Other places to visit around {destination.name}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {siblings.map((item) => (
                <AttractionCard
                  key={item.slug}
                  to={attractionPath(item)}
                  name={item.name}
                  tagline={item.tagline}
                  image={galleryFor(item.category, item.slug, item.name, 1)[0]}
                  category={item.category}
                />
              ))}
            </div>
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
          eyebrow="Keep going"
        />

        <CtaBand
          destination={`${attraction.name}, ${destination.name}`}
          title={`Plan your journey to ${attraction.name} with SM Cabs and Tours`}
          description={`Looking to visit ${attraction.name}? Contact SM Cabs and Tours to enquire about convenient cab services and travel arrangements.`}
          primaryLabel="Enquire on WhatsApp"
        />

        <FAQSection
          faqs={attraction.faqs}
          title={`${attraction.name} FAQs`}
          description={`Questions travellers ask about visiting ${attraction.name} in ${destination.name}.`}
          id={`${attraction.slug}-faqs`}
        />
      </div>
    </>
  )
}
