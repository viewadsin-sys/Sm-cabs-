import { useState } from 'react'
import { AlertCircle, Send } from 'lucide-react'
import { formEnquiryLink } from '../utils/whatsapp'

const tripTypes = ['One-way drop', 'Round trip', 'Pilgrimage circuit', 'Local sightseeing', 'Airport transfer']
const vehicles = ['Not sure yet', 'Sedan (up to 4 passengers)', 'SUV (up to 6 passengers)', 'Tempo Traveller', 'Larger group vehicle']

const initialValues = {
  name: '',
  phone: '',
  pickup: '',
  date: '',
  passengers: '',
  tripType: '',
  vehicle: '',
  notes: '',
}

export default function BookingForm({ destination = 'South India' }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (values.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[0-9+\s-]{8,}$/.test(values.phone.trim())) nextErrors.phone = 'Enter a valid phone number.'
    if (values.pickup.trim().length < 2) nextErrors.pickup = 'Tell us where you are starting from.'
    if (!values.date) nextErrors.date = 'Choose your travel date.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    const message = [
      values.name ? `Name: ${values.name}` : '',
      values.phone ? `Phone: ${values.phone}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const link = formEnquiryLink({
      destination,
      pickup: values.pickup,
      date: values.date,
      passengers: values.passengers,
      tripType: values.tripType || 'To be discussed',
      vehicle: values.vehicle || 'To be discussed',
      notes: [message, values.notes].filter(Boolean).join(' | '),
    })

    window.open(link, '_blank', 'noopener,noreferrer')
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate/70 focus:border-orange focus:ring-2 focus:ring-orange/20 ${
      errors[field] ? 'border-red-400' : 'border-navy/15'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <Send className="h-5 w-5 text-orange" aria-hidden="true" />
        <h3 className="font-display text-lg font-semibold text-navy">Send an enquiry</h3>
      </div>
      <p className="mt-1 text-sm">
        Share your details and the enquiry opens in WhatsApp, ready to send to{' '}
        <span className="font-medium text-navy">SM Cabs and Tours</span>.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="bf-name" className="mb-1 block text-xs font-semibold text-navy">
            Your name *
          </label>
          <input
            id="bf-name"
            name="name"
            className={fieldClass('name')}
            value={values.name}
            onChange={update('name')}
            placeholder="Full name"
            autoComplete="name"
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bf-phone" className="mb-1 block text-xs font-semibold text-navy">
            Phone number *
          </label>
          <input
            id="bf-phone"
            name="phone"
            type="tel"
            className={fieldClass('phone')}
            value={values.phone}
            onChange={update('phone')}
            placeholder="+91"
            autoComplete="tel"
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bf-pickup" className="mb-1 block text-xs font-semibold text-navy">
            Pickup location *
          </label>
          <input
            id="bf-pickup"
            name="pickup"
            className={fieldClass('pickup')}
            value={values.pickup}
            onChange={update('pickup')}
            placeholder="City or area"
          />
          {errors.pickup && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.pickup}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bf-date" className="mb-1 block text-xs font-semibold text-navy">
            Travel date *
          </label>
          <input
            id="bf-date"
            name="date"
            type="date"
            className={fieldClass('date')}
            value={values.date}
            onChange={update('date')}
          />
          {errors.date && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bf-passengers" className="mb-1 block text-xs font-semibold text-navy">
            Passengers
          </label>
          <input
            id="bf-passengers"
            name="passengers"
            type="number"
            min="1"
            max="40"
            className={fieldClass('passengers')}
            value={values.passengers}
            onChange={update('passengers')}
            placeholder="Number of travellers"
          />
        </div>

        <div>
          <label htmlFor="bf-trip" className="mb-1 block text-xs font-semibold text-navy">
            Trip type
          </label>
          <select id="bf-trip" name="tripType" className={fieldClass('tripType')} value={values.tripType} onChange={update('tripType')}>
            <option value="">Select trip type</option>
            {tripTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bf-vehicle" className="mb-1 block text-xs font-semibold text-navy">
            Vehicle preference
          </label>
          <select id="bf-vehicle" name="vehicle" className={fieldClass('vehicle')} value={values.vehicle} onChange={update('vehicle')}>
            {vehicles.map((vehicle) => (
              <option key={vehicle} value={vehicle}>
                {vehicle}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bf-notes" className="mb-1 block text-xs font-semibold text-navy">
            Anything else?
          </label>
          <textarea
            id="bf-notes"
            name="notes"
            rows="3"
            className={fieldClass('notes')}
            value={values.notes}
            onChange={update('notes')}
            placeholder="Temples you want to cover, darshan slots, luggage, return date"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-5 w-full">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send enquiry on WhatsApp
      </button>
      <p className="mt-2 text-center text-xs">
        No payment is taken here. Your message opens in WhatsApp for you to review and send.
      </p>
    </form>
  )
}
