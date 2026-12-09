import { useState } from 'react'
import realEngineeringImg from '../assets/real-engineering-team.webp'
import serviceBackendImg from '../assets/service-backend.webp'
import {
  INDUSTRY_SECTORS,
  PORTFOLIO_ITEMS,
  PRICING_MODELS,
  PROCESS_PHASES,
  REGULATORY_STANDARDS,
  TAILORED_SOLUTIONS,
  TRUST_BRANDS,
} from '../data/pagesData'

const TEN_SERVICES = [
  {
    title: 'Custom Web Applications',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 20h8M3 9h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Enterprise SaaS Platforms',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'API & Microservices',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Cloud Modernization',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 18h10a4 4 0 00.6-7.95A5.5 5.5 0 007 8.5 4.5 4.5 0 007 18z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Legacy System Migration',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 8h13m0 0l-3-3m3 3l-3 3M20 16H7m0 0l3-3m-3 3l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Mobile App Engineering',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Data & BI Pipelines',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 19V11M12 19V5M19 19v-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'AI & LLM Integration',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'E-Commerce Architecture',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 7h12l1 13H5L6 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 7V6a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'DevOps & Security Audits',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8C8 19.2 5 15.5 5 11V6l7-3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9.5 12l1.8 1.8 3.5-3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const SIX_PILLARS = [
  { title: 'Fixed-price milestones', desc: 'Predictable delivery with transparent milestone sign-offs.' },
  { title: 'Dedicated squads', desc: 'Full-stack engineers, designers, and QA embedded with your team.' },
  { title: 'Principal architects', desc: 'Senior engineers leading system architecture from day one.' },
  { title: '100% IP ownership', desc: 'Clean repositories and full intellectual property handover.' },
  { title: 'SOC 2 & ISO alignment', desc: 'Security-first engineering aligned with global compliance audits.' },
  { title: 'Post-launch SLA', desc: '24/7 monitoring, timely patching, and capacity planning.' },
]

const CUSTOM_FAQS = [
  {
    q: 'How do you price custom software development projects?',
    a: 'We offer MVP Validation, Dedicated Pods, Enterprise Modernization, and Fixed-Milestone models depending on scope and timeline.',
  },
  {
    q: 'Do you comply with ISO 27001, HIPAA, and PCI DSS standards?',
    a: 'Yes. Enterprise builds follow ISO 27001 ISMS, HIPAA, PCI DSS, and international data protection guidelines.',
  },
  {
    q: 'How do we collaborate with your engineering leads across time zones?',
    a: 'You can book a 30-minute discovery call online and work directly with assigned senior architects on overlapping global schedules.',
  },
  {
    q: 'Will we own 100% of the source code and intellectual property?',
    a: 'Yes. All source code, cloud configurations, and design assets are transferred 100% to your organization upon milestone completion.',
  },
]

export default function CustomSoftwarePage({ onOpenModal }) {
  const [activeSectorId, setActiveSectorId] = useState(INDUSTRY_SECTORS[0].id)
  const [openFaq, setOpenFaq] = useState(0)

  const activeSector =
    INDUSTRY_SECTORS.find((s) => s.id === activeSectorId) ?? INDUSTRY_SECTORS[0]

  const featuredCases = PORTFOLIO_ITEMS.slice(0, 3)

  return (
    <div className="bg-white text-[#111827]">
      {/* 1. Enterprise Hero */}
      <section className="bg-[#111827] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#7c95ff]">
              Global enterprise engineering
            </p>
            <h1 className="mt-3 text-[clamp(32px,4.2vw,54px)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
              Custom software built for mission-critical scale
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Architecting resilient web platforms, enterprise SaaS, and
              cloud-native ecosystems for ambitious organizations worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
              >
                Request a proposal
              </a>
              <button
                type="button"
                onClick={onOpenModal}
                className="h-12 cursor-pointer rounded-lg bg-white/10 px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/18"
              >
                Schedule technical discovery
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-white/8 p-2.5">
              <img
                src={serviceBackendImg}
                alt="Enterprise custom software architecture"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Client Logos Strip */}
      <section className="bg-[#f5f7fa] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 sm:gap-12">
          {TRUST_BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-sm font-medium tracking-[-0.01em] text-[#4b5565]"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 3. 10 End-to-End Development Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Capabilities</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            End-to-end software development services
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEN_SERVICES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#f5f7fa] p-5 transition-colors duration-150 hover:bg-[#eceff4]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#2b4eff]">
                  {item.icon}
                </div>
                <div className="mt-4 text-sm font-medium text-[#111827]">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Impact Metrics */}
      <section className="bg-[#f5f7fa] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl font-medium tabular-nums text-[#2b4eff]">150+</div>
            <div className="mt-1 text-sm text-[#4b5565]">Enterprise projects delivered</div>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl font-medium tabular-nums text-[#111827]">99.99%</div>
            <div className="mt-1 text-sm text-[#4b5565]">Production uptime target</div>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl font-medium tabular-nums text-[#2b4eff]">4.9/5</div>
            <div className="mt-1 text-sm text-[#4b5565]">Client satisfaction rating</div>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl font-medium tabular-nums text-[#111827]">24/7</div>
            <div className="mt-1 text-sm text-[#4b5565]">Dedicated SLA support</div>
          </div>
        </div>
      </section>

      {/* 5. Industry Verticals */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Industries</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Global industry verticals
          </h2>

          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
            {INDUSTRY_SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveSectorId(sector.id)}
                className={`h-9 shrink-0 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${
                  activeSectorId === sector.id
                    ? 'bg-[#111827] text-white'
                    : 'bg-[#f5f7fa] text-[#4b5565] hover:bg-[#eceff4] hover:text-[#111827]'
                }`}
              >
                {sector.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-2xl bg-[#f5f7fa] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-2xl font-medium text-[#111827]">
                {activeSector.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
                {activeSector.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {activeSector.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-medium text-[#111827]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src={activeSector.image}
                alt={activeSector.title}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us + Recognition */}
      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Why Trevotek</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Why enterprises partner with us
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl bg-white p-6">
                <h3 className="text-base font-medium text-[#111827]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <p className="text-center text-sm text-[#6b7487]">
              Independent directory recognition
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {['Clutch Top Software 2026', 'RightFirms Top Agency', 'GoodFirms Verified', 'ISO 27001 Aligned'].map(
                (award) => (
                  <div key={award} className="rounded-xl bg-white p-4 text-center text-sm font-medium text-[#111827]">
                    {award}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Case Studies Highlight */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Case studies</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Featured enterprise builds
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {featuredCases.map((item) => (
              <div key={item.id} className="rounded-2xl bg-[#f5f7fa] p-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full rounded-xl object-cover"
                />
                <h3 className="mt-5 text-lg font-medium text-[#111827]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#6b7487]">{item.subtitle}</p>
                <div className="mt-4 rounded-lg bg-white px-3.5 py-2 text-xs font-medium text-[#2b4eff]">
                  {item.metrics}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Global Regulatory Standards */}
      <section className="bg-[#f5f7fa] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Compliance</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Global regulatory standards
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            Security-first software engineered for regulated healthcare, fintech,
            and enterprise workloads.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REGULATORY_STANDARDS.map((std) => (
              <div key={std.code} className="rounded-2xl bg-white p-6">
                <div className="text-xs font-medium text-[#2b4eff]">{std.code}</div>
                <div className="mt-2 text-base font-medium text-[#111827]">{std.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Tailored Solutions & 6-Phase Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Tailored enterprise solutions
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TAILORED_SOLUTIONS.map((sol) => (
              <div key={sol.title} className="rounded-2xl bg-[#f5f7fa] p-6">
                <h3 className="text-base font-medium text-[#111827]">{sol.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">{sol.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-20 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Six-phase engineering process
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_PHASES.map((phase) => (
              <div key={phase.step} className="rounded-2xl bg-[#f5f7fa] p-6">
                <span className="text-xs font-medium tabular-nums text-[#2b4eff]">{phase.step}</span>
                <h3 className="mt-2 text-base font-medium text-[#111827]">{phase.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Investment & Pricing Models */}
      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Engagement models</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-medium tracking-[-0.03em] text-[#111827]">
            Investment &amp; pricing models
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_MODELS.map((model) => (
              <div
                key={model.name}
                className="group flex flex-col justify-between rounded-2xl bg-white p-6 transition-colors duration-200 hover:bg-[#111827] hover:text-white"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#f5f7fa] px-2.5 py-1 text-xs font-medium text-[#4b5565] group-hover:bg-white/12 group-hover:text-white">
                    {model.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-medium text-[#111827] group-hover:text-white">
                    {model.name}
                  </h3>
                  <div className="mt-2 text-base font-medium tabular-nums text-[#2b4eff] group-hover:text-[#7c95ff]">
                    {model.price}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#4b5565] group-hover:text-white/75">
                    {model.desc}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#4b5565] group-hover:text-white/85">
                    {model.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#2b4eff] group-hover:bg-[#7c95ff]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenModal}
                  className="mt-6 h-10 w-full cursor-pointer rounded-lg bg-[#111827] text-xs font-medium text-white transition-colors duration-150 group-hover:bg-[#2b4eff]"
                >
                  Select model
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Global Engineering Partner Card */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-2xl bg-[#f5f7fa] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={realEngineeringImg}
                alt="Trevotek global software engineering team"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#2b4eff]">Global delivery</p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#111827] sm:text-3xl">
                Connect with a dedicated software engineering partner
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
                Schedule a technical discovery call with our solution architects
                and global engineering pods to review scope, architecture, and
                delivery milestones.
              </p>
              <div className="mt-6 rounded-xl bg-white p-5">
                <div className="text-xs font-medium text-[#6b7487]">
                  Global headquarters &amp; remote pods
                </div>
                <div className="mt-1 text-sm font-medium text-[#111827]">
                  Serving North America, Europe, Middle East, and Asia-Pacific
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://leads.trevotek.com/free-audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-lg bg-[#2b4eff] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  Start free audit →
                </a>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="h-10 cursor-pointer rounded-lg bg-white px-5 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
                >
                  Schedule consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Clean FAQs Accordion */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-medium tracking-[-0.03em] text-[#111827]">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-[#111827]/8">
            {CUSTOM_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-medium text-[#111827]"
                  >
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f5f7fa] text-sm text-[#4b5565]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4b5565]">
                      {faq.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
