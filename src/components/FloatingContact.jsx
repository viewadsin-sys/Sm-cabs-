import { MessageCircle, Phone } from 'lucide-react'
import { company, waLink, defaultEnquiry } from '../config/company.js'

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={company.phoneHref}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-lg transition hover:bg-ink"
        aria-label={`Call SM Cabs and Tours on ${company.phoneDisplay}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={waLink(defaultEnquiry)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:bg-[#1eb457]"
        aria-label="Chat with SM Cabs and Tours on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  )
}
