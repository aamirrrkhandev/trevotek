import { useState } from 'react'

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

  if (!open) return null

  function handleBook(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080C16]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-white lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Column: 30-Minute Discovery Call Breakdown */}
        <div className="bg-[#0A1120] p-7 text-white sm:p-9 lg:col-span-5">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
            Google Meet · 30-Min Call
          </span>
          <h3 className="mt-4 text-2xl font-bold tracking-tight">
            Technical Architecture &amp; Roadmap Session
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Book directly on Google Calendar with our lead architect (
            <span className="text-white">{OWNER_EMAIL}</span>) to scope your
            product, timeline, and engineering pod.
          </p>

          <div className="mt-6 space-y-3 text-xs text-slate-300">
            <div className="rounded-xl bg-white/5 p-3.5">
              <div className="font-bold text-white">Google Calendar Sync</div>
              <p className="mt-1">
                Pre-fills event invite with Google Meet &amp; {OWNER_EMAIL}.
              </p>
            </div>
            <div className="rounded-xl bg-white/5 p-3.5">
              <div className="font-bold text-white">NDA Assurance</div>
              <p className="mt-1">
                Mutual NDA available before sharing sensitive product IP.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Date & Time Slot Booking */}
        <div className="p-7 sm:p-9 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-[#16233F]">
              Select Date &amp; Time Slot
            </h4>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-[#F7F9FD] px-3 py-1 text-xs font-semibold text-[#5F6E8A] hover:text-[#16233F]"
            >
              Close ✕
            </button>
          </div>

          {calendarUrl ? (
            <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-sm text-[#047857]">
              <div className="text-base font-bold">
                Google Calendar Invite Ready!
              </div>
              <p className="mt-2">
                Thank you, {name}. Your 30-minute Google Meet slot for{' '}
                <strong>
                  {selectedDate} · {selectedSlot.label}
                </strong>{' '}
                with <strong>{OWNER_EMAIL}</strong> is ready to save.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#4461A9] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#365091]"
                >
                  Open Google Calendar Invite →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setCalendarUrl('')
                    onClose()
                  }}
                  className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#16233F]"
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
                  className="mb-1.5 block text-xs font-semibold text-[#5F6E8A]"
                >
                  Preferred Date
                </label>
                <input
                  id="meeting-date"
                  type="date"
                  required
                  min={getDefaultDate()}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F9FD] px-4 py-2.5 text-sm text-[#16233F] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot.label}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                      selectedSlot.label === slot.label
                        ? 'bg-[#4461A9] text-white'
                        : 'bg-[#F7F9FD] text-[#16233F] hover:bg-[#E8EDF5]'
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
                placeholder="Your Full Name *"
                className="w-full rounded-xl bg-[#F7F9FD] px-4 py-3 text-sm text-[#16233F] outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email *"
                className="w-full rounded-xl bg-[#F7F9FD] px-4 py-3 text-sm text-[#16233F] outline-none"
              />
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Project topic (e.g., Shopify, WordPress, React, Mobile App)"
                className="w-full rounded-xl bg-[#F7F9FD] px-4 py-3 text-sm text-[#16233F] outline-none"
              />

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#4461A9] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#365091]"
              >
                Book Google Meet ({selectedSlot.label})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
