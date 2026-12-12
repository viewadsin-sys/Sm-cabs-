import { ArrowRight, MapPin } from 'lucide-react'

/**
 * Destination card used by the state directory pages.
 * Pass one destination object from the state data file.
 */
export default function StateDestinationCard({ destination }) {
  const { name, title, text, image, alt, href, cta, state, note } = destination

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_-32px_rgba(2,34,90,0.5)]">
      <a href={href} className="block overflow-hidden">
        <img
          src={image}
          alt={alt}
          width="1184"
          height="880"
          loading="lazy"
          className="h-44 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </a>

      <div className="flex flex-1 flex-col p-5">
        {state ? (
          <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-blue">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {state}
          </p>
        ) : null}

        <h3 className="mt-1.5 font-display text-[16.5px] font-bold leading-snug text-navy">
          {name}
        </h3>

        {title ? (
          <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.08em] text-slate/80">
            {title}
          </p>
        ) : null}

        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{text}</p>

        {note ? (
          <p className="mt-2 rounded-lg bg-mist px-3 py-2 text-[11.5px] leading-relaxed text-navy">
            {note}
          </p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={href}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
          >
            {cta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
