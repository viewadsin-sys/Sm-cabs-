import { Link } from 'react-router-dom'
import { ArrowRight, Compass, MapPin } from 'lucide-react'
import { categoryLabel } from '../data/categories'
import { enquiryLink } from '../utils/whatsapp'

export default function DestinationHero({
  name,
  headline,
  intro,
  category,
  region,
  image,
  exploreTo,
  exploreLabel = 'Explore destination',
  destinationName,
  meta,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <img
        src={image.src}
        alt={image.alt}
        width="1392"
        height="752"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30" aria-hidden="true" />
      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl text-white">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {category && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3 py-1 font-semibold text-white">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                {categoryLabel(category)}
              </span>
            )}
            {region && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1 font-medium text-white/90">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {region}
              </span>
            )}
            {meta}
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {headline || name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {exploreTo && (
              <Link to={exploreTo} className="btn-outline border-white/0 bg-white text-navy hover:bg-mist">
                <Compass className="h-4 w-4" aria-hidden="true" />
                {exploreLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <a
              href={enquiryLink(destinationName || name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              WhatsApp enquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
