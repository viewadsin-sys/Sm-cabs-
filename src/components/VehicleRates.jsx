import { ArrowRight } from 'lucide-react'
import { vehicleRates, rateNote } from '../data/vehicleRates.js'

// The vehicle list with a starting rate for each category.
export default function VehicleRates({ label = 'Vehicle Rates', title = 'Starting Rate per Kilometre' }) {
  return (
    <div className="rounded-3xl border border-navy/10 bg-mist/70 p-6 sm:p-8">
      <p className="section-label">{label}</p>
      <h2 className="mt-3 font-display text-[22px] font-extrabold leading-tight text-navy sm:text-[28px]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-slate sm:text-[15px]">{rateNote}</p>

      <ul className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
        {vehicleRates.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className="group flex items-center justify-between gap-3 py-3 transition hover:text-blue"
            >
              <span className="font-display text-[14.5px] font-semibold text-navy group-hover:text-blue sm:text-[15.5px]">
                {item.name}
              </span>
              <span className="flex items-center gap-2.5">
                <span className="font-display text-[14.5px] font-extrabold text-navy sm:text-[15.5px]">
                  ₹{item.rate}
                  <span className="text-[12px] font-semibold text-slate"> / km</span>
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-orange transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
