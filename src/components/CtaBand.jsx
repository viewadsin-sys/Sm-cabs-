import { Link } from 'react-router-dom'
import { MessageCircle, Phone } from 'lucide-react'
import { company } from '../config/company'
import { enquiryLink, telLink } from '../utils/whatsapp'

export default function CtaBand({
  title = 'Plan your next journey with SM Cabs and Tours',
  description = 'Tell us your destination, travel date and pickup point, and we will reply with the travel options that fit your trip.',
  destination = 'South India',
  primaryLabel = 'Book your trip on WhatsApp',
  secondary,
}) {
  return (
    <section className="mt-16 overflow-hidden rounded-3xl bg-navy">
      <div className="relative px-6 py-10 sm:px-10 sm:py-12">
        <img
          src="/images/hero-highway.jpg"
          alt=""
          aria-hidden="true"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative max-w-2xl">
          <p className="eyebrow text-orange">Travel enquiry</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={enquiryLink(destination)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {primaryLabel}
            </a>
            <a href={telLink()} className="btn-ghost-light">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
            {secondary && (
              <Link to={secondary.to} className="text-sm font-semibold text-white/80 underline underline-offset-4 hover:text-white">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
