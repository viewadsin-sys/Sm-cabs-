import { MessageCircle, Phone } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { company } from '../config/company'
import { enquiryLink, telLink } from '../utils/whatsapp'

function destinationFromPath(pathname) {
  const segments = pathname.split('/').filter(Boolean)
  if (segments[0] !== 'destinations' || segments.length < 3) return 'South India'
  const slug = segments[segments.length - 1]
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export default function FloatingContact() {
  const { pathname } = useLocation()
  const destination = destinationFromPath(pathname)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <a
        href={telLink()}
        aria-label={`Call SM Cabs and Tours on ${company.phoneDisplay}`}
        className="flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-blue focus-visible:ring-white"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Call Us</span>
      </a>
      <a
        href={enquiryLink(destination)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire about ${destination} on WhatsApp`}
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lift transition hover:bg-[#1fb955] focus-visible:ring-white"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  )
}
