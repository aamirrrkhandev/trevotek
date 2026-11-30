import { useState } from 'react'

export default function ServiceDetailPage({ service, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [lead, setLead] = useState({
    name: '',
    email: '',
    phone: '',
    budget: 'AED 15k–30k',
    details: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleLeadSubmit(e) {
    e.preventDefault()
    if (!lead.name.trim() || !lead.email.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="bg-white text-[#131314]">
      {/* Section 1: Service Hero */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5f6368]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer hover:text-[#131314]"
            >
              Home
            </button>
            <span>/</span>
            <span>Services</span>
            <span>/</span>
            <span className="font-semibold text-[#6d28d9]">{service.name}</span>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-[#f5f6f8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
                {service.badge}
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#131314] sm:text-5xl">
                {service.heroTitle}{' '}
                <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text text-transparent">
                  {service.heroHighlight}
                </span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#5f6368] sm:text-lg">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#service-lead-form"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                >
                  Get Free Proposal →
                </a>
                <a
                  href="#service-deliverables"
                  className="inline-flex items-center rounded-full bg-[#f5f6f8] px-6 py-3.5 text-sm font-semibold text-[#131314] hover:bg-[#e5e7eb]"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-[#f7f8fa] p-3">
                <img
                  src={service.image}
                  alt={service.name}
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Performance Metrics */}
      <section className="bg-[#fafbfd] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {service.metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl bg-white p-6">
              <div className="bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#5f6368] sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Business Challenges We Solve */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
            Challenges We Solve
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {service.challenges.map((item, idx) => (
              <div key={item.title} className="rounded-3xl bg-[#f7f8fa] p-7">
                <span className="text-xs font-bold text-[#6d28d9]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#131314]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Core Deliverables Grid */}
      <section id="service-deliverables" className="bg-[#fafbfd] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
            What You Get With {service.name}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <div key={item.title} className="rounded-3xl bg-white p-7">
                <h3 className="text-lg font-bold text-[#131314]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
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
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#131314] sm:text-3xl">
            Technologies &amp; Tools We Use
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {service.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#f5f6f8] px-5 py-2.5 text-sm font-semibold text-[#131314]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: 4-Step Delivery Process */}
      <section className="bg-[#f7f8fa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
            Our {service.name} Process
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div key={step.step} className="rounded-3xl bg-white p-6">
                <div className="bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] bg-clip-text text-lg font-extrabold text-transparent">
                  {step.step}
                </div>
                <h3 className="mt-3 text-base font-bold text-[#131314]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#5f6368]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive FAQs (Backed by FAQPage Schema) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.question} className="rounded-2xl bg-[#f7f8fa] p-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-[#131314]"
                  >
                    <span>{faq.question}</span>
                    <span className="text-lg text-[#6d28d9]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#5f6368]">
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
          <div className="rounded-3xl bg-gradient-to-br from-[#f4f6ff] via-[#f7f8fa] to-[#f5f0ff] p-7 sm:p-12">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#131314] sm:text-3xl">
              Start Your {service.name} Project
            </h2>
            <p className="mt-2 text-sm text-[#5f6368]">
              Share your requirements and get a tailored roadmap &amp; timeline
              within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-sm font-semibold text-[#047857]">
                Thank you, {lead.name}! Your {service.name} inquiry has been
                received. Our team will reach out to {lead.email} shortly.
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={lead.name}
                  onChange={(e) => setLead((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full Name *"
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none"
                />
                <input
                  type="email"
                  required
                  value={lead.email}
                  onChange={(e) => setLead((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Work Email *"
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none"
                />
                <input
                  type="tel"
                  value={lead.phone}
                  onChange={(e) => setLead((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="Phone / WhatsApp"
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none"
                />
                <select
                  value={lead.budget}
                  onChange={(e) => setLead((p) => ({ ...p, budget: e.target.value }))}
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none"
                >
                  <option>AED 10k–25k</option>
                  <option>AED 25k–60k</option>
                  <option>AED 60k+</option>
                </select>
                <textarea
                  rows={3}
                  value={lead.details}
                  onChange={(e) => setLead((p) => ({ ...p, details: e.target.value }))}
                  placeholder={`Tell us about your ${service.name} goals...`}
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none sm:col-span-2"
                />
                <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    Request Free Proposal →
                  </button>
                  <a
                    href={`https://wa.me/923472373293?text=${encodeURIComponent(`Hi TREVOTEK! I'm interested in ${service.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#10B981] px-6 py-3 text-sm font-semibold text-white"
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
