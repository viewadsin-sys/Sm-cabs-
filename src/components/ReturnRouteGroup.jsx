import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { returnRoutes } from '../data/returnRoutes.js'

export default function ReturnRouteGroup({ intro, label = 'Return to Hyderabad', tone = 'mist' }) {
  return (
    <section
      id="return-routes"
      className={`scroll-mt-24 py-16 sm:py-20 lg:py-24 ${tone === 'mist' ? 'bg-mist' : 'bg-white'}`}
    >
      <div className="container-x">
        <Reveal>
          <p className="section-label">{label}</p>
          <h2 className="mt-3 display-title max-w-3xl">Return Journeys to Hyderabad</h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate sm:text-base">{intro}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {returnRoutes.map((route, index) => (
            <Reveal key={route.href} delay={index * 40}>
              <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_22px_46px_-30px_rgba(2,34,90,0.45)]">
                <a href={route.href} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                  <img
                    src={route.image}
                    alt=""
                    width="1184"
                    height="880"
                    loading="lazy"
                    className="h-36 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <a
                    href={route.href}
                    className="font-display text-[15px] font-bold leading-snug text-navy transition hover:text-blue"
                  >
                    {route.name}
                  </a>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate">{route.text}</p>
                  <a
                    href={route.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                  >
                    {route.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <a
            href="/cabs-to-hyderabad"
            className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue underline decoration-blue/30 underline-offset-4 transition hover:text-navy"
          >
            All cabs to Hyderabad pages
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
