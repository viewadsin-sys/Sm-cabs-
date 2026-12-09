import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { categoryLabel } from '../data/categories'

export default function DestinationCard({ to, name, tagline, image, category, context, footer }) {
  return (
    <article className="card-hover group flex h-full flex-col overflow-hidden">
      <Link to={to} className="flex h-full flex-col">
        <div className="relative h-44 w-full overflow-hidden bg-mist">
          <img
            src={image.src}
            alt={image.alt}
            width="1248"
            height="832"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            {categoryLabel(category)}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold text-navy">{name}</h3>
          {context && (
            <p className="mt-1 flex items-center gap-1 text-xs text-slate">
              <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              {context}
            </p>
          )}
          <p className="mt-3 flex-1 text-sm leading-relaxed">{tagline}</p>
          {footer && <p className="mt-3 text-xs font-medium text-blue">{footer}</p>}
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
            View travel guide
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
