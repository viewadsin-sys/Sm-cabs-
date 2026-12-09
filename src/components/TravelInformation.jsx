import { Info, Lightbulb, MapPinned } from 'lucide-react'

export default function TravelInformation({ placeName, location, travel = [] }) {
  if (!location && !travel.length) return null

  return (
    <section aria-labelledby="travel-heading" className="mt-14">
      <p className="eyebrow">Travel information</p>
      <h2 id="travel-heading" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
        Planning your visit to {placeName}
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {location && (
          <div className="card p-5">
            <div className="flex items-center gap-2 text-navy">
              <MapPinned className="h-5 w-5 text-orange" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">Location</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed">{location}</p>
          </div>
        )}

        {travel.length > 0 && (
          <div className="card p-5">
            <div className="flex items-center gap-2 text-navy">
              <Lightbulb className="h-5 w-5 text-orange" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold">Local travel tips</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed">
              {travel.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
        Temple timings, darshan arrangements and seasonal access can change. Confirm current details before
        travelling and check locally on arrival.
      </p>
    </section>
  )
}
