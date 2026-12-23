import { Search, X } from 'lucide-react'

export default function BlogSearch({ value, onChange }) {
  return (
    <div className="relative w-full max-w-xl">
      <label htmlFor="blog-search" className="sr-only">
        Search travel guides
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-blue"
        aria-hidden="true"
      />
      <input
        id="blog-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search travel guides"
        className="field rounded-full py-3 pl-11 pr-11"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate/70 transition hover:bg-mist hover:text-navy"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
