import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { categoryLabel } from '../data/categories'

export default function RelatedDestinations({ items = [], title = 'Nearby destinations', eyebrow = 'Keep exploring' }) {
  if (!items.length) return null

  return (
    <section aria-labelledby="related-heading" className="mt-14">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id="related-heading" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white p-3 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <img
              src={item.image.src}
              alt={item.image.alt}
              width="1248"
              height="832"
              loading="lazy"
              decoding="async"
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-orange">
                {categoryLabel(item.category)}
              </p>
              <h3 className="truncate font-display text-base font-semibold text-navy">{item.name}</h3>
              {item.context && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate">
                  <MapPin className="h-3 w-3 text-blue" aria-hidden="true" />
                  {item.context}
                </p>
              )}
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue">
                Open guide
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
