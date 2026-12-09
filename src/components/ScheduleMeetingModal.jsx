import { useState } from 'react'
import TurnstileWidget from './TurnstileWidget'
import { verifyTurnstileToken } from '../utils/turnstile'

const OWNER_EMAIL = 'aamirrr.khan5156@gmail.com'

const TIME_SLOTS = [
  { label: '10:00 AM GST', hourUtc: 6, minuteUtc: 0 },
  { label: '12:30 PM GST', hourUtc: 8, minuteUtc: 30 },
  { label: '03:00 PM GST', hourUtc: 11, minuteUtc: 0 },
  { label: '05:30 PM GST', hourUtc: 13, minuteUtc: 30 },
]

function getDefaultDate() {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
  return tomorrow.toISOString().slice(0, 10)
}

function formatGoogleCalDate(dateObj) {
  return dateObj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function buildGoogleCalendarUrl({ dateStr, slot, name, email, notes }) {
  const [year, month, day] = dateStr.split('-').map(Number)
  const start = new Date(Date.UTC(year, month - 1, day, slot.hourUtc, slot.minuteUtc, 0))
  const end = new Date(start.getTime() + 30 * 60 * 1000)

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `30-Min Discovery Call — TREVOTEK (${name})`,
    dates: `${formatGoogleCalDate(start)}/${formatGoogleCalDate(end)}`,
    details: [
      `Client: ${name} (${email})`,
      `Host: ${OWNER_EMAIL}`,
      notes ? `Project Notes: ${notes}` : '',
      'Meeting Type: Google Meet (30-Minute Discovery Call)',
    ]
      .filter(Boolean)
      .join('\n'),
    location: 'Google Meet',
    add: OWNER_EMAIL,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export default function ScheduleMeetingModal({ open, onClose }) {
  const [selectedDate, setSelectedDate] = useState(getDefaultDate)
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [calendarUrl, setCalendarUrl] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [formError, setFormError] = useState('')

  if (!open) return null

  async function handleBook(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    setFormError('')
    setVerifying(true)
    const result = await verifyTurnstileToken(turnstileToken)
    setVerifying(false)
    if (!result.success) {
      setFormError(result.error)
      return
    }

    const url = buildGoogleCalendarUrl({
      dateStr: selectedDate,
      slot: selectedSlot,
      name: name.trim(),
      email: email.trim(),
      notes: notes.trim(),
    })

    setCalendarUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Column */}
        <div className="bg-[#111827] p-7 text-white sm:p-9 lg:col-span-5">
          <p className="text-xs font-medium text-[#7c95ff]">
            Google Meet · 30-min call
          </p>
          <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em]">
            Technical architecture &amp; roadmap session
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Book directly on Google Calendar with our lead architect (
            <span className="text-white">{OWNER_EMAIL}</span>) to scope your
            product, timeline, and engineering pod.
          </p>

          <div className="mt-6 space-y-3 text-xs text-white/75">
            <div className="rounded-xl bg-white/8 p-3.5">
              <div className="font-medium text-white">Google Calendar sync</div>
              <p className="mt-1">
                Pre-fills event invite with Google Meet and {OWNER_EMAIL}.
              </p>
            </div>
            <div className="rounded-xl bg-white/8 p-3.5">
              <div className="font-medium text-white">NDA assurance</div>
              <p className="mt-1">
                Mutual NDA available before sharing sensitive product IP.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="p-7 sm:p-9 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-medium text-[#111827]">
              Select date &amp; time slot
            </h4>
            <button
              type="button"
              onClick={onClose}
              className="h-8 cursor-pointer rounded-lg bg-[#f5f7fa] px-3 text-xs font-medium text-[#4b5565] transition-colors duration-150 hover:bg-[#eceff4] hover:text-[#111827]"
            >
              Close
            </button>
          </div>

          {calendarUrl ? (
            <div className="mt-6 rounded-xl bg-[#f5f7fa] p-6 text-sm text-[#111827]">
              <div className="text-base font-medium text-[#16a34a]">
                Google Calendar invite ready
              </div>
              <p className="mt-2 text-[#4b5565]">
                Thank you, {name}. Your 30-minute Google Meet slot for{' '}
                <strong className="font-medium text-[#111827]">
                  {selectedDate} · {selectedSlot.label}
                </strong>{' '}
                with <strong className="font-medium text-[#111827]">{OWNER_EMAIL}</strong> is ready to save.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-lg bg-[#2b4eff] px-5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  Open Google Calendar invite →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setCalendarUrl('')
                    onClose()
                  }}
                  className="h-10 cursor-pointer rounded-lg bg-white px-5 text-xs font-medium text-[#111827]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="meeting-date"
                  className="mb-1.5 block text-xs font-medium text-[#4b5565]"
                >
                  Preferred date
                </label>
                <input
                  id="meeting-date"
                  type="date"
                  required
                  min={getDefaultDate()}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="h-11 w-full rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot.label}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`h-10 cursor-pointer rounded-lg px-3.5 text-xs font-medium tabular-nums transition-colors duration-150 ${
                      selectedSlot.label === slot.label
                        ? 'bg-[#111827] text-white'
                        : 'bg-[#f5f7fa] text-[#111827] hover:bg-[#eceff4]'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="h-11 w-full rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="h-11 w-full rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
              />
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Project topic (Shopify, WordPress, React, Mobile App)"
                className="h-11 w-full rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
              />

              <TurnstileWidget
                onVerify={(token) => {
                  setTurnstileToken(token)
                  setFormError('')
                }}
                onExpire={() => setTurnstileToken('')}
              />
              {formError && (
                <p className="text-xs font-medium text-[#dc2626]">{formError}</p>
              )}

              <button
                type="submit"
                disabled={verifying}
                className="h-11 w-full cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9] disabled:opacity-60"
              >
                {verifying ? 'Verifying...' : `Book Google Meet (${selectedSlot.label})`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
