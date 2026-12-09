import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { searchIndex, searchPlaces, states } from '../data'
import { categoryFilters, categoryLabel } from '../data/categories'

const suggestions = ['Tirumala', 'Waterfalls', 'Beaches', 'Srisailam', 'Hampi', 'Sabarimala', 'Temples']

export default function SearchPanel() {
  const [query, setQuery] = useState('')
  const [stateSlug, setStateSlug] = useState('')
  const [category, setCategory] = useState('')

  const results = useMemo(
    () => searchPlaces(query, { stateSlug, category }),
    [query, stateSlug, category],
  )

  const hasFilters = Boolean(query || stateSlug || category)

  return (
    <section id="search" aria-labelledby="search-heading">
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col gap-1">
          <h2 id="search-heading" className="font-display text-lg font-semibold text-navy">
            Find your destination
          </h2>
          <p className="text-sm">
            Search every temple, waterfall, beach, hill station and city we cover, or filter by state and type.
          </p>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="relative">
            <label htmlFor="dest-search" className="sr-only">
              Search destinations
            </label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" aria-hidden="true" />
            <input
              id="dest-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Tirumala, beach, waterfall, Hampi…"
              className="w-full rounded-xl border border-navy/15 py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-slate/70 focus:border-orange focus:ring-2 focus:ring-orange/20"
            />
          </div>

          <div>
            <label htmlFor="dest-state" className="sr-only">
              Filter by state
            </label>
            <select
              id="dest-state"
              value={stateSlug}
              onChange={(event) => setStateSlug(event.target.value)}
              className="w-full rounded-xl border border-navy/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-orange focus:ring-2 focus:ring-orange/20"
            >
              <option value="">All states</option>
              {states.map((state) => (
                <option key={state.slug} value={state.slug}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dest-category" className="sr-only">
              Filter by place type
            </label>
            <select
              id="dest-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-xl border border-navy/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-orange focus:ring-2 focus:ring-orange/20"
            >
              <option value="">All place types</option>
              {categoryFilters.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-medium text-slate">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Popular:
          </span>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setQuery(suggestion)
                setCategory('')
                setStateSlug('')
              }}
              className="rounded-full border border-navy/10 bg-mist px-2.5 py-1 text-xs font-medium text-blue transition hover:border-orange hover:text-orange"
            >
              {suggestion}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setStateSlug('')
                setCategory('')
              }}
              className="rounded-full px-2.5 py-1 text-xs font-semibold text-orange underline decoration-orange/40 underline-offset-2"
            >
              Clear
            </button>
          )}
        </div>

        {!hasFilters && (
          <p className="mt-4 rounded-xl bg-mist p-3 text-xs leading-relaxed text-slate">
            All {searchIndex.length} states, destinations and sightseeing places are listed in the directory
            below. Type a name above, or choose a state and place type, to narrow the list.
          </p>
        )}

        {hasFilters && (
          <div className="mt-5" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate">
              {results.length} {results.length === 1 ? 'place' : 'places'} found
            </p>
            {results.length === 0 ? (
              <p className="mt-3 rounded-xl bg-mist p-4 text-sm">
                No place matches that search. Try a state name, a temple, or a place type such as waterfall or
                beach.
              </p>
            ) : (
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((result) => (
                  <li key={result.to}>
                    <Link
                      to={result.to}
                      className="flex items-start justify-between gap-3 rounded-xl border border-navy/10 px-3 py-2.5 transition hover:border-orange/40 hover:bg-mist"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-navy">{result.name}</span>
                        <span className="block text-xs leading-relaxed text-slate">
                          {result.context || result.stateName} · {categoryLabel(result.category)}
                        </span>
                      </span>
                      <span className="mt-0.5 hidden shrink-0 rounded-full bg-mist px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue sm:inline-flex">
                        {result.kind}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
