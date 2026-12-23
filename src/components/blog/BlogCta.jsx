import { MessageCircle, Phone } from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../../config/company.js'

export default function BlogCta({
  heading = 'Planning a trip from Hyderabad?',
  text = 'Share your destination, travel date and group size with SM Travels. The team will discuss vehicle options and fare details with you.',
  label = 'Chat on WhatsApp',
  message = defaultEnquiry,
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue/40 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.08em] text-orange">
              {company.tagline}
            </p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[34px]">
              {heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/80 sm:text-base">{text}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
              <a href={company.phoneHref} className="btn-light">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {company.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-xs text-white/55">
              An enquiry is not a confirmed booking. Vehicle availability and fares are confirmed by
              the team before booking.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
