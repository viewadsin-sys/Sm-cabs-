import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { waLink } from '../config/company.js'

const vehicleOptions = ['Mini', 'Sedan', 'SUV Ertiga', 'Innova Crysta', 'Tempo Traveller', '22 Seater Bus', '40 Seater Bus', '45-50 Seater Bus']

const holidayCategories = [
  'Family Holiday',
  'Weekend Getaway',
  'Hill Station Trip',
  'Beach Holiday',
  'Adventure & Nature Trip',
  'Customized Holiday',
]

const durations = [
  '2 to 3 days',
  '4 to 5 days',
  '6 to 7 days',
  'More than 7 days',
  'Not sure yet',
]

export default function HolidayForm({ idPrefix = 'holiday', withCategory = false, compact = false }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    start: '',
    destination: '',
    startDate: '',
    returnDate: '',
    travellers: '',
    vehicle: '',
    category: '',
    duration: '',
    requirements: '',
  })
  const [errors, setErrors] = useState({})

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!form.mobile.trim()) next.mobile = 'Please enter your mobile number.'
    else if (!/^[0-9+\s-]{10,15}$/.test(form.mobile.trim()))
      next.mobile = 'Enter a valid mobile number with 10 to 15 digits.'
    if (!form.start.trim()) next.start = 'Please enter your starting location.'
    if (!form.destination.trim()) next.destination = 'Please enter your destination.'
    if (!form.startDate) next.startDate = 'Please select your travel date.'
    if (!form.travellers) next.travellers = 'Please select the number of travellers.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)

    const firstError = Object.keys(next)[0]
    if (firstError) {
      document.getElementById(`${idPrefix}-${firstError}`)?.focus()
      return
    }

    const lines = [
      'Hello SM Cabs and Tours, I would like to enquire about a holiday trip from Hyderabad.',
      `Name: ${form.name}`,
      `Mobile number: ${form.mobile}`,
      `Starting location: ${form.start}`,
      `Destination: ${form.destination}`,
      `Travel date: ${form.startDate}`,
      form.returnDate && `Return date: ${form.returnDate}`,
      `Number of travellers: ${form.travellers}`,
      form.vehicle && `Preferred vehicle: ${form.vehicle}`,
      form.duration && `Trip duration: ${form.duration}`,
      form.category && `Holiday category: ${form.category}`,
      form.requirements && `Special requirements: ${form.requirements}`,
    ].filter(Boolean)

    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const inputClass = (field) =>
    `field ${compact ? 'px-3 py-2.5 text-[13px]' : ''} ${
      errors[field] ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
    }`

  const labelClass = compact ? 'mb-1 block text-[11px] font-semibold uppercase tracking-wide text-navy/70' : 'label'

  const errorText = (field) =>
    errors[field] ? (
      <p id={`${idPrefix}-${field}-error`} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-3.5 sm:grid-cols-2">
      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-name`}>
          Name
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          value={form.name}
          onChange={update('name')}
          placeholder="Your full name"
          className={inputClass('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
        />
        {errorText('name')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-mobile`}>
          Mobile Number
        </label>
        <input
          id={`${idPrefix}-mobile`}
          type="tel"
          inputMode="tel"
          value={form.mobile}
          onChange={update('mobile')}
          placeholder="For example, 98765 43210"
          className={inputClass('mobile')}
          aria-invalid={errors.mobile ? 'true' : undefined}
          aria-describedby={errors.mobile ? `${idPrefix}-mobile-error` : undefined}
        />
        {errorText('mobile')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-start`}>
          Starting Location
        </label>
        <input
          id={`${idPrefix}-start`}
          type="text"
          value={form.start}
          onChange={update('start')}
          placeholder="For example, Hyderabad"
          className={inputClass('start')}
          aria-invalid={errors.start ? 'true' : undefined}
          aria-describedby={errors.start ? `${idPrefix}-start-error` : undefined}
        />
        {errorText('start')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-destination`}>
          Destination
        </label>
        <input
          id={`${idPrefix}-destination`}
          type="text"
          value={form.destination}
          onChange={update('destination')}
          placeholder="For example, Munnar"
          className={inputClass('destination')}
          aria-invalid={errors.destination ? 'true' : undefined}
          aria-describedby={errors.destination ? `${idPrefix}-destination-error` : undefined}
        />
        {errorText('destination')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-startDate`}>
          Travel Date
        </label>
        <input
          id={`${idPrefix}-startDate`}
          type="date"
          value={form.startDate}
          onChange={update('startDate')}
          className={inputClass('startDate')}
          aria-invalid={errors.startDate ? 'true' : undefined}
          aria-describedby={errors.startDate ? `${idPrefix}-startDate-error` : undefined}
        />
        {errorText('startDate')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-returnDate`}>
          Return Date <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <input
          id={`${idPrefix}-returnDate`}
          type="date"
          value={form.returnDate}
          onChange={update('returnDate')}
          className={inputClass('returnDate')}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-travellers`}>
          Number of Travellers
        </label>
        <select
          id={`${idPrefix}-travellers`}
          value={form.travellers}
          onChange={update('travellers')}
          className={inputClass('travellers')}
          aria-invalid={errors.travellers ? 'true' : undefined}
          aria-describedby={errors.travellers ? `${idPrefix}-travellers-error` : undefined}
        >
          <option value="">Select travellers</option>
          <option>1 traveller</option>
          <option>2 travellers</option>
          <option>3 to 4 travellers</option>
          <option>5 to 6 travellers</option>
          <option>7 to 12 travellers</option>
          <option>More than 12 travellers</option>
        </select>
        {errorText('travellers')}
      </div>

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-vehicle`}>
          Preferred Vehicle
        </label>
        <select
          id={`${idPrefix}-vehicle`}
          value={form.vehicle}
          onChange={update('vehicle')}
          className={inputClass('vehicle')}
        >
          <option value="">Select vehicle</option>
          {vehicleOptions.map((vehicle) => (
            <option key={vehicle}>{vehicle}</option>
          ))}
        </select>
      </div>

      {withCategory && (
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-category`}>
            Holiday Category
          </label>
          <select
            id={`${idPrefix}-category`}
            value={form.category}
            onChange={update('category')}
            className={inputClass('category')}
          >
            <option value="">Select category</option>
            {holidayCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor={`${idPrefix}-duration`}>
          Trip Duration
        </label>
        <select
          id={`${idPrefix}-duration`}
          value={form.duration}
          onChange={update('duration')}
          className={inputClass('duration')}
        >
          <option value="">Select duration</option>
          {durations.map((duration) => (
            <option key={duration}>{duration}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor={`${idPrefix}-requirements`}>
          Special Requirements <span className="font-normal normal-case text-slate/70">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-requirements`}
          rows={compact ? '2' : '3'}
          value={form.requirements}
          onChange={update('requirements')}
          placeholder="Tell us about stops, luggage or any other requirement."
          className={`field resize-y ${compact ? 'px-3 py-2.5 text-[13px]' : ''}`}
        />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Holiday Enquiry on WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          This form opens WhatsApp with your details filled in. It is an enquiry only. No information is
          stored on this website, and availability and fares are confirmed by our team.
        </p>
      </div>
    </form>
  )
}
