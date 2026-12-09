import { useState } from 'react'
import TurnstileWidget from './TurnstileWidget'
import { verifyTurnstileToken } from '../utils/turnstile'

export default function ServiceDetailPage({ service, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [lead, setLead] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '$10k – $25k',
    details: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [formError, setFormError] = useState('')

  async function handleLeadSubmit(e) {
    e.preventDefault()
    if (!lead.name.trim() || !lead.email.trim()) return
    setFormError('')
    setVerifying(true)
    const result = await verifyTurnstileToken(turnstileToken)
    setVerifying(false)
    if (!result.success) {
      setFormError(result.error)
      return
    }
    setSubmitted(true)
  }

  return (
    <div className="bg-white text-[#111827]">
      {/* Section 1: Service Hero */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#6b7487]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer hover:text-[#111827]"
            >
              Home
            </button>
            <span>/</span>
            <span>Services</span>
            <span>/</span>
            <span className="font-medium text-[#111827]">{service.name}</span>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#2b4eff]">{service.badge}</p>
              <h1 className="mt-3 text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-5xl">
                {service.heroTitle} {service.heroHighlight}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4b5565] sm:text-lg">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#service-lead-form"
                  className="inline-flex h-12 items-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  Request a free proposal →
                </a>
                <a
                  href="#service-deliverables"
                  className="inline-flex h-12 items-center rounded-lg bg-[#f5f7fa] px-6 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
                >
                  Explore capabilities
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl bg-[#f5f7fa] p-3">
                <img
                  src={service.image}
                  alt={service.name}
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Performance Metrics */}
      <section className="bg-[#f5f7fa] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {service.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl bg-white p-6">
              <div className="text-2xl font-medium tabular-nums text-[#2b4eff] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-[#4b5565] sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Business Challenges We Solve */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-4xl">
            Challenges we solve
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.challenges.map((item, idx) => (
              <div key={item.title} className="rounded-2xl bg-[#f5f7fa] p-6">
                <span className="text-xs font-medium tabular-nums text-[#2b4eff]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-medium text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Core Deliverables Grid */}
      <section id="service-deliverables" className="bg-[#f5f7fa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-4xl">
            What you get with {service.name}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6">
                <h3 className="text-base font-medium text-[#111827]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Tech Stack & Integrations */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#111827] sm:text-3xl">
            Technologies &amp; tools
          </h2>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {service.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#f5f7fa] px-4 py-2 text-sm font-medium text-[#111827]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: 4-Step Delivery Process */}
      <section className="bg-[#f5f7fa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-4xl">
            Our {service.name} process
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div key={step.step} className="rounded-2xl bg-white p-6">
                <div className="text-xs font-medium tabular-nums text-[#2b4eff]">
                  {step.step}
                </div>
                <h3 className="mt-3 text-base font-medium text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b5565]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive FAQs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-[#111827]/8">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-[#111827]"
                  >
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f5f7fa] text-sm text-[#4b5565]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4b5565]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Dedicated Lead Capture Form */}
      <section id="service-lead-form" className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#f5f7fa] p-6 sm:p-10">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#111827] sm:text-3xl">
              Start your {service.name} project
            </h2>
            <p className="mt-2 text-sm text-[#4b5565]">
              Share your requirements to receive a tailored roadmap and timeline
              within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-white p-6 text-sm font-medium text-[#16a34a]">
                Thank you, {lead.name}. Your {service.name} inquiry has been
                received. Our team will reply to {lead.email} shortly.
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={lead.name}
                  onChange={(e) => setLead((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full name"
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
                <input
                  type="email"
                  required
                  value={lead.email}
                  onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Work email"
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
                <input
                  type="tel"
                  value={lead.phone}
                  onChange={(e) => setLead((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone or WhatsApp"
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
                <select
                  value={lead.budget}
                  onChange={(e) => setLead((p) => ({ ...p, budget: e.target.value }))}
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none"
                >
                  <option>$10k – $25k</option>
                  <option>$25k – $60k</option>
                  <option>$60k+</option>
                </select>
                <textarea
                  rows={3}
                  value={lead.details}
                  onChange={(e) => setLead((p) => ({ ...p, details: e.target.value }))}
                  placeholder={`Describe your ${service.name} goals`}
                  className="rounded-lg bg-white p-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487] sm:col-span-2"
                />
                <div className="sm:col-span-2">
                  <TurnstileWidget
                    onVerify={(token) => {
                      setTurnstileToken(token)
                      setFormError('')
                    }}
                    onExpire={() => setTurnstileToken('')}
                  />
                  {formError && (
                    <p className="mt-2 text-xs font-medium text-[#dc2626]">{formError}</p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={verifying}
                    className="h-11 cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9] disabled:opacity-60"
                  >
                    {verifying ? 'Verifying...' : 'Request free proposal →'}
                  </button>
                  <a
                    href={`https://wa.me/923472373293?text=${encodeURIComponent(`Hi Trevotek, I'm interested in ${service.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center rounded-lg bg-[#111827] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#16a34a]"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
