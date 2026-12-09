import { useState } from 'react'
import TurnstileWidget from '../components/TurnstileWidget'
import { verifyTurnstileToken } from '../utils/turnstile'
import { PORTFOLIO_ITEMS, PROCESS_PHASES, TESTIMONIALS_LIST } from '../data/pagesData'

export function PortfolioPage({ onOpenModal }) {
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Logistics', 'Health', 'Shopify', 'Fintech', 'WordPress', 'SaaS']
  const items =
    filter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === filter)

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#2b4eff]">Portfolio</p>
        <h1 className="mt-2 text-[clamp(32px,4.2vw,52px)] font-medium tracking-[-0.03em] text-[#111827]">
          Case studies &amp; shipped work
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4b5565]">
          Production software built across fintech, healthcare, logistics,
          Shopify, WordPress, PHP, React, and mobile platforms.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`h-9 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${
                filter === cat
                  ? 'bg-[#111827] text-white'
                  : 'bg-[#f5f7fa] text-[#4b5565] hover:bg-[#eceff4] hover:text-[#111827]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col justify-between rounded-2xl bg-[#f5f7fa] p-6">
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <div className="mt-4 text-xs font-medium text-[#2b4eff]">
                  {item.category}
                </div>
                <h2 className="mt-1 text-xl font-medium text-[#111827]">{item.title}</h2>
                <p className="mt-1 text-xs text-[#6b7487]">{item.subtitle}</p>
                <div className="mt-4 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-[#111827]">
                  {item.metrics}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span key={tech} className="rounded-md bg-white px-2.5 py-1 text-[11px] text-[#4b5565]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenModal}
                className="mt-6 h-10 w-full cursor-pointer rounded-lg bg-[#111827] text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
              >
                Discuss a similar project
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProcessPage() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#2b4eff]">Process</p>
        <h1 className="mt-2 text-[clamp(32px,4.2vw,52px)] font-medium tracking-[-0.03em] text-[#111827]">
          Our engineering process
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4b5565]">
          Dual-track Agile sprints, structured code reviews, automated QA, and
          zero-downtime CI/CD deployment pipelines.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_PHASES.map((phase) => (
            <div key={phase.step} className="rounded-2xl bg-[#f5f7fa] p-7">
              <div className="text-xs font-medium tabular-nums text-[#2b4eff]">{phase.step}</div>
              <h2 className="mt-3 text-lg font-medium text-[#111827]">{phase.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutUsPage({ onOpenModal }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#2b4eff]">About</p>
        <h1 className="mt-2 text-[clamp(32px,4.2vw,52px)] font-medium tracking-[-0.03em] text-[#111827]">
          About Trevotek
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4b5565] sm:text-lg">
          Operating globally, Trevotek unites senior software architects,
          product designers, and AI engineers to build reliable digital products
          for growing businesses worldwide.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-[#f5f7fa] p-8">
            <div className="text-xs font-medium text-[#2b4eff]">
              Global operations
            </div>
            <h2 className="mt-2 text-2xl font-medium text-[#111827]">Worldwide delivery</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
              Serving enterprise fintech, e-commerce, healthcare, and SaaS teams
              across international time zones.
            </p>
          </div>
          <div className="rounded-2xl bg-[#f5f7fa] p-8">
            <div className="text-xs font-medium text-[#2b4eff]">
              Engineering pods
            </div>
            <h2 className="mt-2 text-2xl font-medium text-[#111827]">Dedicated full-stack squads</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
              Cross-functional teams delivering Shopify, WordPress, PHP, Java,
              React, Next.js, and native mobile applications.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="mt-10 h-11 cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
        >
          Schedule a call with our leads →
        </button>
      </div>
    </section>
  )
}

export function ContactUsPage({ onOpenModal }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Custom Software Development',
    budget: '$25k – $60k',
    nda: true,
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [formError, setFormError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setFormError('')
    setVerifying(true)
    const result = await verifyTurnstileToken(turnstileToken)
    setVerifying(false)
    if (!result.success) {
      setFormError(result.error)
      return
    }
    setSent(true)
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#2b4eff]">Contact</p>
          <h1 className="mt-2 text-[clamp(30px,4vw,46px)] font-medium tracking-[-0.03em] text-[#111827]">
            Start a conversation
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4b5565]">
            Request a scoped proposal with mutual NDA protection or book a
            direct 30-minute discovery call.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl bg-[#f5f7fa] p-6">
              <div className="text-xs font-medium text-[#6b7487]">Global coverage</div>
              <div className="mt-1 text-sm font-medium text-[#111827]">
                Serving clients worldwide across overlapping time zones
              </div>
            </div>
            <div className="rounded-2xl bg-[#f5f7fa] p-6">
              <div className="text-xs font-medium text-[#6b7487]">Direct contact</div>
              <div className="mt-1 text-sm font-medium tabular-nums text-[#111827]">
                info@trevotek.com · +92 347 2373293
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenModal}
              className="h-11 w-full cursor-pointer rounded-lg bg-[#111827] text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
            >
              Book 30-min discovery call
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#f5f7fa] p-6 sm:p-10 lg:col-span-7">
          {sent ? (
            <div className="rounded-xl bg-white p-6 text-sm font-medium text-[#16a34a]">
              Proposal request received for {form.service}. Our engineering
              leads will reply to {form.email}.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full name"
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Work email"
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  value={form.service}
                  onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none"
                >
                  <option>Custom Software Development</option>
                  <option>WordPress / Shopify E-Commerce</option>
                  <option>PHP / Java / React Platform</option>
                  <option>Mobile App (iOS &amp; Android)</option>
                  <option>AI &amp; Intelligent Automation</option>
                </select>
                <select
                  value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  className="h-11 rounded-lg bg-white px-4 text-sm text-[#111827] outline-none"
                >
                  <option>$10k – $25k</option>
                  <option>$25k – $60k</option>
                  <option>$60k – $150k+</option>
                </select>
              </div>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Tell us about your project goals, timeline, and stack"
                className="w-full rounded-lg bg-white p-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
              />
              <label className="flex items-center gap-2 text-xs text-[#4b5565]">
                <input
                  type="checkbox"
                  checked={form.nda}
                  onChange={(e) => setForm((p) => ({ ...p, nda: e.target.checked }))}
                />
                <span>Include mutual NDA protection with this inquiry</span>
              </label>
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
                className="h-11 cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9] disabled:opacity-60"
              >
                {verifying ? 'Verifying...' : 'Send proposal request →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function TestimonialsPage() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#2b4eff]">Reviews</p>
        <h1 className="mt-2 text-[clamp(32px,4.2vw,52px)] font-medium tracking-[-0.03em] text-[#111827]">
          Client testimonials
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4b5565]">
          Rated 4.9 / 5 across 150+ delivered web, mobile, and enterprise
          platforms on Clutch, GoodFirms, and Google.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS_LIST.map((item) => (
            <div key={item.company} className="flex flex-col justify-between rounded-2xl bg-[#f5f7fa] p-7">
              <div>
                <div className="text-xs font-medium tabular-nums text-[#2b4eff]">
                  5.0 / 5 · {item.platform}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#111827]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6">
                <div className="text-sm font-medium text-[#111827]">{item.author}</div>
                <div className="text-xs text-[#6b7487]">{item.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CareersPage({ onOpenModal }) {
  const roles = [
    { title: 'Senior React & Next.js Engineer', location: 'Remote · Global' },
    { title: 'Lead Java Spring Boot Architect', location: 'Remote · Global' },
    { title: 'Senior WordPress & Shopify Developer', location: 'Remote · Global' },
    { title: 'AI / LLM Systems Engineer', location: 'Remote · Global' },
  ]

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#2b4eff]">Careers</p>
        <h1 className="mt-2 text-[clamp(32px,4.2vw,52px)] font-medium tracking-[-0.03em] text-[#111827]">
          Careers &amp; engineering culture
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4b5565]">
          Remote-first engineering culture, high-ownership product squads, and
          direct collaboration with global founders.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {roles.map((role) => (
            <div
              key={role.title}
              className="flex items-center justify-between rounded-2xl bg-[#f5f7fa] p-6"
            >
              <div>
                <h2 className="text-base font-medium text-[#111827]">{role.title}</h2>
                <div className="mt-1 text-xs text-[#6b7487]">
                  {role.location}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenModal}
                className="h-9 cursor-pointer rounded-lg bg-[#111827] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
