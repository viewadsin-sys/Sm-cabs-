import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categoryLabel } from '../data/categories'

export default function AttractionCard({ to, name, tagline, image, category }) {
  return (
    <article className="card-hover group overflow-hidden">
      <Link to={to} className="flex h-full flex-col">
        <div className="relative h-36 w-full overflow-hidden bg-mist">
          <img
            src={image.src}
            alt={image.alt}
            width="1248"
            height="832"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange">
            {categoryLabel(category)}
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-navy">{name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed">{tagline}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue">
            Read the guide
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
