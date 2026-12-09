import { ChevronDown } from 'lucide-react'

export default function FAQSection({ faqs = [], title = 'Frequently asked questions', description, id = 'faqs' }) {
  if (!faqs.length) return null

  return (
    <section aria-labelledby={`${id}-heading`} className="mt-14">
      <p className="eyebrow">FAQs</p>
      <h2 id={`${id}-heading`} className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-3 max-w-2xl text-sm leading-relaxed">{description}</p>}

      <div className="mt-6 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.q} className="group card px-5 py-4 open:border-navy/20">
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-left font-display text-base font-semibold text-navy marker:content-none">
              <span>{faq.q}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-blue transition group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
