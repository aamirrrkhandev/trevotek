import { useState } from 'react'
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
        <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
          Case Studies &amp; Portfolio
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5F6E8A]">
          Enterprise transformations across Fintech, Healthcare, Logistics,
          Shopify, WordPress, PHP, React, and Mobile Apps.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
                filter === cat
                  ? 'bg-[#4461A9] text-white'
                  : 'bg-[#F7F9FD] text-[#5F6E8A] hover:bg-[#E8EDF5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col justify-between rounded-[24px] bg-[#F7F9FD] p-6">
              <div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full rounded-2xl object-cover"
                />
                <div className="mt-4 text-xs font-bold uppercase tracking-wider text-[#4461A9]">
                  {item.category}
                </div>
                <h2 className="mt-1 text-xl font-bold text-[#16233F]">{item.title}</h2>
                <p className="mt-1 text-xs text-[#5F6E8A]">{item.subtitle}</p>
                <div className="mt-4 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#16233F]">
                  {item.metrics}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#5F6E8A]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenModal}
                className="mt-6 w-full cursor-pointer rounded-full bg-[#4461A9] py-2.5 text-xs font-semibold text-white hover:bg-[#365091]"
              >
                Discuss Similar Project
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
        <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
          Our Engineering Process
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5F6E8A]">
          Dual-track Agile sprints, continuous code reviews, automated QA, and
          zero-downtime CI/CD deployment pipelines.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_PHASES.map((phase) => (
            <div key={phase.step} className="rounded-[24px] bg-[#F7F9FD] p-7">
              <div className="text-sm font-extrabold text-[#4461A9]">{phase.step}</div>
              <h2 className="mt-3 text-xl font-bold text-[#16233F]">{phase.title}</h2>
              <p className="mt-2 text-sm text-[#5F6E8A]">{phase.desc}</p>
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
        <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
          About TREVOTEK
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5F6E8A] sm:text-lg">
          Headquartered globally, TREVOTEK unites senior software architects,
          UI/UX designers, and AI engineers to ship mission-critical digital
          products worldwide.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-[24px] bg-[#F7F9FD] p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4461A9]">
              Global Operations
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#16233F]">Worldwide</h2>
            <p className="mt-2 text-sm text-[#5F6E8A]">
              Serving enterprise fintech, e-commerce, and digital innovators
              worldwide.
            </p>
          </div>
          <div className="rounded-[24px] bg-[#F7F9FD] p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#4461A9]">
              Global Delivery
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#16233F]">Remote Engineering Labs</h2>
            <p className="mt-2 text-sm text-[#5F6E8A]">
              Dedicated full-stack squads delivering Shopify, WordPress, PHP,
              Java, React, and Mobile Apps worldwide.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="mt-10 cursor-pointer rounded-full bg-[#4461A9] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#365091]"
        >
          Meet Our Leadership Team →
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

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setSent(true)
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h1 className="text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Start a Conversation
          </h1>
          <p className="mt-3 text-base text-[#5F6E8A]">
            Scope-ready proposal with automatic NDA protection or a direct
            30-minute Discovery Call.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-[24px] bg-[#F7F9FD] p-6">
              <div className="text-xs font-bold uppercase text-[#4461A9]">Dubai Office</div>
              <div className="mt-1 text-sm font-semibold text-[#16233F]">
                Business Bay, Dubai, United Arab Emirates
              </div>
            </div>
            <div className="rounded-[24px] bg-[#F7F9FD] p-6">
              <div className="text-xs font-bold uppercase text-[#4461A9]">Direct Email</div>
              <div className="mt-1 text-sm font-semibold text-[#16233F]">
                info@trevotek.com · +92 347 2373293
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenModal}
              className="w-full cursor-pointer rounded-full bg-[#16233F] py-3.5 text-sm font-semibold text-white"
            >
              Book 30-Min Discovery Call
            </button>
          </div>
        </div>

        <div className="rounded-[28px] bg-[#F7F9FD] p-7 sm:p-10 lg:col-span-7">
          {sent ? (
            <div className="rounded-2xl bg-emerald-50 p-6 text-sm font-semibold text-[#047857]">
              Proposal request received for {form.service}! Our Dubai
              engineering leads will reply to {form.email}.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Full Name *"
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#16233F] outline-none"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="Work Email *"
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#16233F] outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <select
                  value={form.service}
                  onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#16233F] outline-none"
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
                  className="rounded-xl bg-white px-4 py-3 text-sm text-[#16233F] outline-none"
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
                placeholder="Tell us about your project goals, timeline, and tech stack..."
                className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#16233F] outline-none"
              />
              <label className="flex items-center gap-2 text-xs text-[#5F6E8A]">
                <input
                  type="checkbox"
                  checked={form.nda}
                  onChange={(e) => setForm((p) => ({ ...p, nda: e.target.checked }))}
                />
                <span>Include mutual NDA protection with this inquiry</span>
              </label>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#4461A9] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#365091]"
              >
                Send Proposal Request →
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
        <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
          Client Testimonials &amp; Reviews
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5F6E8A]">
          Rated 4.9 / 5 stars across 150+ delivered web, mobile, and enterprise
          platforms on Clutch, GoodFirms, and Google.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS_LIST.map((item) => (
            <div key={item.company} className="flex flex-col justify-between rounded-[24px] bg-[#F7F9FD] p-7">
              <div>
                <div className="text-base text-[#F59E0B]">★★★★★</div>
                <p className="mt-4 text-sm leading-relaxed text-[#16233F]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6">
                <div className="text-sm font-bold text-[#16233F]">{item.author}</div>
                <div className="text-xs text-[#5F6E8A]">{item.company}</div>
                <div className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#4461A9]">
                  {item.platform}
                </div>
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
    { title: 'Senior React & Next.js Engineer', location: 'Dubai / Remote' },
    { title: 'Lead Java Spring Boot Architect', location: 'Dubai / Hybrid' },
    { title: 'Senior WordPress & Shopify Developer', location: 'Remote' },
    { title: 'AI / LLM Systems Engineer', location: 'Dubai / Remote' },
  ]

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-[clamp(30px,4vw,52px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
          Life at TREVOTEK &amp; Careers
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5F6E8A]">
          Remote-first global engineering culture, quarterly AI hackathons, and
          high-ownership product teams in Dubai &amp; worldwide.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {roles.map((role) => (
            <div
              key={role.title}
              className="flex items-center justify-between rounded-[24px] bg-[#F7F9FD] p-6"
            >
              <div>
                <h2 className="text-lg font-bold text-[#16233F]">{role.title}</h2>
                <div className="mt-1 text-xs font-medium text-[#5F6E8A]">
                  {role.location}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenModal}
                className="cursor-pointer rounded-full bg-[#4461A9] px-5 py-2 text-xs font-semibold text-white"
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
