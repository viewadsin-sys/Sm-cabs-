import { Link } from 'react-router-dom'
import { Compass, Home } from 'lucide-react'
import { states, statePath } from '../data'

export default function NotFound() {
  return (
    <section className="container-page py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">This page is not on the map</h1>
        <p className="mt-3 text-sm leading-relaxed sm:text-base">
          The link may be old, or the destination may be listed under a different state. Start from the
          destination directory or pick a state below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/destinations" className="btn-primary">
            <Compass className="h-4 w-4" aria-hidden="true" />
            Browse destinations
          </Link>
          <Link to="/" className="btn-outline">
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {states.map((state) => (
            <li key={state.slug}>
              <Link
                to={statePath(state)}
                className="rounded-full border border-navy/10 bg-mist px-3 py-1.5 text-xs font-medium text-blue hover:border-orange hover:text-orange"
              >
                {state.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
