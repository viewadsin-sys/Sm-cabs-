export default function BlogCategoryFilter({ categories, activeCategory, onChange }) {
  const options = ['All', ...categories]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
      {options.map((category) => {
        const active = activeCategory === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={active}
            className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
              active
                ? 'border-navy bg-navy text-white shadow-sm'
                : 'border-navy/15 bg-white text-navy hover:border-blue/40 hover:bg-mist'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
