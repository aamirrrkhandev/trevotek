import { useState } from 'react'
import { SOLUTIONS_CATALOG } from '../../data/solutions'

export default function SolutionPageLayout({ solution, onNavigate, onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(0)

  if (!solution) return null

  const relatedSolutions = (solution.relatedSlugs ?? [])
    .map((slug) => SOLUTIONS_CATALOG.find((item) => item.slug === slug))
    .filter(Boolean)

  return (
    <article className="bg-white text-[#111827]">
      {/* 1. SEO Hero + Breadcrumbs */}
      <section className="bg-white pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6b7487]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/')
              }}
              className="transition-colors duration-150 hover:text-[#111827]"
            >
              Home
            </a>
            <span>/</span>
            <a
              href="/solutions/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.('/solutions/')
              }}
              className="transition-colors duration-150 hover:text-[#111827]"
            >
              Solutions
            </a>
            <span>/</span>
            <span className="font-medium text-[#111827]">{solution.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#2b4eff]">
                {solution.number} · {solution.hero.eyebrow}
              </p>
              <h1 className="mt-3 text-[clamp(32px,4.4vw,54px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
                {solution.hero.h1}
              </h1>

              <div className="mt-5 space-y-3.5 text-base leading-relaxed text-[#4b5565]">
                {solution.hero.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://leads.trevotek.com/free-audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  {solution.hero.primaryCta}
                </a>
                <a
                  href="#solution-areas"
                  className="inline-flex h-12 items-center rounded-lg bg-[#f5f7fa] px-6 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
                >
                  {solution.hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl bg-[#f5f7fa] p-3">
                <img
                  src={solution.hero.image}
                  alt={solution.hero.imageAlt}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Introduction */}
      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#2b4eff]">Overview</p>
            <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              {solution.intro.heading}
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
              {solution.intro.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {solution.intro.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm text-[#111827]"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2b4eff]"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8.2l3 3 6-6.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-[#4b5565]">
              {solution.intro.closing}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-white p-3">
              <img
                src={solution.intro.image}
                alt={solution.intro.imageAlt}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Challenges We Help Address */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">Challenges</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              Challenges we help address
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {solution.challenges.map((challenge, idx) => (
              <div key={challenge.title} className="rounded-2xl bg-[#f5f7fa] p-7">
                <div className="text-xs font-medium tabular-nums text-[#2b4eff]">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 text-lg font-medium text-[#111827]">
                  {challenge.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {challenge.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Solution Areas & Deliverables */}
      <section id="solution-areas" className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">Capabilities</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              Solution areas &amp; core deliverables
            </h2>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {solution.solutionAreas.map((area) => (
              <div key={area.title} className="rounded-2xl bg-white p-7">
                <h3 className="text-xl font-medium text-[#111827]">
                  {area.title}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#4b5565]">
                  {area.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {area.bullets?.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-[#111827]/8 pt-4 text-sm text-[#111827]">
                    {area.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b4eff]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Organizations & Industries We Support */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">Who we support</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              Organizations &amp; institutions we serve
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {solution.organizations.map((org) => (
              <div key={org.title} className="rounded-2xl bg-[#f5f7fa] p-6">
                <h3 className="text-base font-medium text-[#111827]">
                  {org.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {org.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 5-Stage Project Approach */}
      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">Project approach</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              Five-stage delivery framework
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {solution.approach.map((stage) => (
              <div key={stage.step} className="rounded-2xl bg-white p-6">
                <div className="text-xs font-medium tabular-nums text-[#2b4eff]">
                  Step {stage.step}
                </div>
                <h3 className="mt-3 text-base font-medium text-[#111827]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Consider Trevotek + Strategic Foundations */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#2b4eff]">Why Trevotek</p>
              <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[38px]">
                {solution.foundations.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
                {solution.foundations.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {solution.whyTrevotek.map((item) => (
                <div key={item.title} className="rounded-2xl bg-[#f5f7fa] p-6">
                  <h3 className="text-base font-medium text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Related Solutions (Internal SEO Linking) */}
      {relatedSolutions.length > 0 && (
        <section className="bg-[#f5f7fa] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#2b4eff]">
                  Integrated solutions
                </p>
                <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#111827] sm:text-3xl">
                  Explore related Trevotek solutions
                </h2>
              </div>
              <a
                href="/solutions/"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.('/solutions/')
                }}
                className="text-sm font-medium text-[#2b4eff] hover:text-[#1f3ed9]"
              >
                View all six solutions →
              </a>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedSolutions.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/solutions/${rel.slug}/`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate?.(`/solutions/${rel.slug}/`)
                  }}
                  className="group flex flex-col justify-between rounded-2xl bg-white p-6 transition-colors duration-150 hover:bg-[#eceff4]"
                >
                  <div>
                    <div className="text-xs font-medium tabular-nums text-[#6b7487]">
                      {rel.number}
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-[#111827]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                      {rel.shortDesc}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#2b4eff]">
                    <span>Explore solution</span>
                    <span className="transition-transform duration-150 group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. FAQs Accordion */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium text-[#2b4eff]">FAQs</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[38px]">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#111827]/8">
            {solution.faqs.map((faq, idx) => {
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

      {/* 10. Final Dark Consultation CTA */}
      <section className="bg-white pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#111827] p-8 text-white sm:p-12 lg:p-14">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-sm font-medium text-[#7c95ff]">
                  Start a conversation
                </p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                  {solution.cta.heading}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {solution.cta.text}
                </p>
                <p className="mt-2 text-xs text-white/60">
                  {solution.cta.supportingText}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href="https://leads.trevotek.com/free-audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  {solution.cta.buttonLabel} →
                </a>
                {onOpenModal && (
                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="h-12 cursor-pointer rounded-lg bg-white/10 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/18"
                  >
                    Schedule call
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  )
}
