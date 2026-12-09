import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import BookingForm from '../components/BookingForm'
import FAQSection from '../components/FAQSection'
import { company } from '../config/company'
import { enquiryLink, telLink } from '../utils/whatsapp'

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Contact', to: '/contact' },
]

const contactFaqs = [
  {
    q: 'What details should I send for a quote?',
    a: 'Your destination, pickup point, travel date, number of passengers and the type of trip are enough for us to reply with options.',
  },
  {
    q: 'How soon will I get a reply?',
    a: 'WhatsApp enquiries are usually answered during business hours. Sending the full trip details in the first message helps us respond faster.',
  },
  {
    q: 'Can I change the itinerary after booking?',
    a: 'Changes depend on the route, the vehicle and the dates. Message us as early as possible so the plan can be adjusted.',
  },
  {
    q: 'Do you take bookings for temple darshan tickets?',
    a: 'We arrange the travel to the temple town. Darshan tickets and slots are booked through the temple\u2019s own system, so plan those alongside the cab.',
  },
]

export default function Contact() {
  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-navy py-14 text-white">
        <div className="container-page max-w-3xl">
          <p className="eyebrow text-orange">Contact</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Send your travel enquiry
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/85">
            The fastest way to reach {company.name} is WhatsApp. Share your destination, pickup point, dates and
            group size, and we will reply with the travel options for your trip.
          </p>
        </div>
      </section>

      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Direct contact</h2>
          <div className="mt-5 space-y-3">
            <a
              href={enquiryLink('South India')}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-3 p-4 transition hover:shadow-lift"
            >
              <MessageCircle className="mt-0.5 h-5 w-5 text-orange" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-navy">WhatsApp</span>
                <span className="block text-sm">{company.phoneDisplay}</span>
                <span className="mt-1 block text-xs text-slate">Preferred for enquiries and quotes</span>
              </span>
            </a>
            <a href={telLink()} className="card flex items-start gap-3 p-4 transition hover:shadow-lift">
              <Phone className="mt-0.5 h-5 w-5 text-orange" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-navy">Phone</span>
                <span className="block text-sm">{company.phoneDisplay}</span>
              </span>
            </a>
            <a href={`mailto:${company.email}`} className="card flex items-start gap-3 p-4 transition hover:shadow-lift">
              <Mail className="mt-0.5 h-5 w-5 text-orange" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-navy">Email</span>
                <span className="block text-sm">{company.email}</span>
              </span>
            </a>
            <div className="card flex items-start gap-3 p-4">
              <MapPin className="mt-0.5 h-5 w-5 text-orange" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-navy">Service area</span>
                <span className="block text-sm">{company.serviceStates.join(' · ')}</span>
                <span className="mt-1 block text-xs text-slate">Journeys are usually planned from {company.city}</span>
              </span>
            </div>
            <div className="card flex items-start gap-3 p-4">
              <Clock className="mt-0.5 h-5 w-5 text-orange" aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-navy">Enquiry hours</span>
                <span className="block text-sm">{company.serviceWindow}</span>
                <span className="mt-1 block text-xs text-slate">{company.responseTime}</span>
              </span>
            </div>
          </div>
        </div>

        <div>
          <BookingForm destination="South India" />
        </div>
      </div>

      <div className="container-page">
        <FAQSection faqs={contactFaqs} title="Before you send your enquiry" id="contact-faqs" />
      </div>
    </>
  )
}
