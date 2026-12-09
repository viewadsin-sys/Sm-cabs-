import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs({ items = [] }) {
  if (!items.length) return null

  return (
    <nav aria-label="Breadcrumb" className="border-b border-navy/5 bg-mist">
      <div className="container-page py-3">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate sm:text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <li key={`${item.to}-${item.label}`} className="flex min-w-0 items-center">
                {index === 0 ? (
                  <Home className="mr-1.5 h-3.5 w-3.5 shrink-0 text-blue" aria-hidden="true" />
                ) : (
                  <ChevronRight className="mr-1.5 h-3.5 w-3.5 shrink-0 text-slate/50" aria-hidden="true" />
                )}
                {isLast ? (
                  <span aria-current="page" className="break-words font-medium text-navy">
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="whitespace-nowrap hover:text-blue">
                    {item.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
