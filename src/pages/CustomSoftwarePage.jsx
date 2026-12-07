import { useState } from 'react'
import realEngineeringImg from '../assets/real-engineering-team.jpg'
import serviceBackendImg from '../assets/service-backend.jpg'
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
        <rect x="3" y="4" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 20h8M3 9h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Enterprise SaaS Platforms',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'API & Microservices',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Cloud Modernization',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 18h10a4 4 0 00.6-7.95A5.5 5.5 0 007 8.5 4.5 4.5 0 007 18z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Legacy System Migration',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 8h13m0 0l-3-3m3 3l-3 3M20 16H7m0 0l3-3m-3 3l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Mobile App Engineering',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Data & BI Pipelines',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 19V11M12 19V5M19 19v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'AI & LLM Integration',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'E-Commerce Architecture',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 7h12l1 13H5L6 7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 7V6a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'DevOps & Security Audits',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8C8 19.2 5 15.5 5 11V6l7-3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.5 12l1.8 1.8 3.5-3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const SIX_PILLARS = [
  { title: 'Fixed-Price Milestones', desc: 'Predictable delivery with transparent milestone sign-offs.' },
  { title: 'Dedicated Squads', desc: 'Full-stack engineers, designers, and QA embedded with you.' },
  { title: 'Senior Architects', desc: 'Principal engineers leading system design from day one.' },
  { title: '100% IP Ownership', desc: 'Clean repositories and full intellectual property handover.' },
  { title: 'SOC2 / ISO Standards', desc: 'Security-first engineering aligned with global audits.' },
  { title: 'Post-Launch SLA', desc: '24/7 monitoring, rapid patching, and continuous scaling.' },
]

const CUSTOM_FAQS = [
  {
    q: 'How do you price custom software development projects?',
    a: 'We offer MVP Validation, Dedicated Pods, Enterprise Modernization, and Fixed-Milestone models depending on your scope and timeline.',
  },
  {
    q: 'Do you comply with ISO 27001, HIPAA, and PCI DSS standards?',
    qId: 'compliance',
    a: 'Yes. All enterprise builds follow ISO 27001 ISMS, HIPAA, PCI DSS, and global data protection guidelines.',
  },
  {
    q: 'Can we meet your engineering leads in Dubai?',
    a: 'Yes. You can book a 30-minute Discovery Call online or meet our team at Business Bay in Dubai.',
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
    <div className="bg-white text-[#16233F]">
      {/* 1. Enterprise Hero */}
      <section className="relative flex items-center bg-[#080C16] py-16 text-white lg:min-h-[calc(100svh-74px)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A1120] via-[#121723]/90 to-[#080C16]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
              Dubai &amp; Global Enterprise Engineering
            </span>
            <h1 className="mt-5 text-[clamp(30px,4vw,54px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              Custom Software Development Built for Mission-Critical Scale
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Architecting resilient web platforms, enterprise SaaS, and cloud-native
              ecosystems from Business Bay, Dubai for global market leaders.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-[#4461A9] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#365091]"
              >
                Request a Custom Software Proposal
              </a>
              <button
                type="button"
                onClick={onOpenModal}
                className="cursor-pointer rounded-full bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Schedule Technical Discovery
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] bg-white/5 p-2">
              <img
                src={serviceBackendImg}
                alt="Enterprise custom software architecture"
                className="aspect-[4/3] w-full rounded-[20px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Client Logos Strip */}
      <section className="bg-[#F7F9FD] py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 sm:gap-12">
          {TRUST_BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-sm font-extrabold uppercase tracking-widest text-[#5F6E8A]"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* 3. 10 End-to-End Development Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            10 End-to-End Development Services
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TEN_SERVICES.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] bg-[#F7F9FD] p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#4461A9]">
                  {item.icon}
                </div>
                <div className="mt-3.5 text-sm font-bold text-[#16233F]">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Impact Metrics */}
      <section className="bg-[#F7F9FD] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-[24px] bg-white p-6">
            <div className="text-3xl font-black text-[#4461A9]">150+</div>
            <div className="mt-1 text-sm text-[#5F6E8A]">Enterprise Projects Delivered</div>
          </div>
          <div className="rounded-[24px] bg-white p-6">
            <div className="text-3xl font-black text-[#16233F]">99.99%</div>
            <div className="mt-1 text-sm text-[#5F6E8A]">Production Uptime Guarantee</div>
          </div>
          <div className="rounded-[24px] bg-white p-6">
            <div className="text-3xl font-black text-[#4461A9]">4.9/5</div>
            <div className="mt-1 text-sm text-[#5F6E8A]">Engineering Satisfaction</div>
          </div>
          <div className="rounded-[24px] bg-white p-6">
            <div className="text-3xl font-black text-[#16233F]">24/7</div>
            <div className="mt-1 text-sm text-[#5F6E8A]">Dedicated SLA Support</div>
          </div>
        </div>
      </section>

      {/* 5. Industry Verticals (7 Sectors) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Global Industry Verticals
          </h2>

          <div className="no-scrollbar mt-8 flex gap-2.5 overflow-x-auto pb-2">
            {INDUSTRY_SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveSectorId(sector.id)}
                className={`shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  activeSectorId === sector.id
                    ? 'bg-[#4461A9] text-white'
                    : 'bg-[#F7F9FD] text-[#5F6E8A] hover:bg-[#E8EDF5] hover:text-[#16233F]'
                }`}
              >
                {sector.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-8 rounded-[28px] bg-[#F7F9FD] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-2xl font-bold text-[#16233F]">
                {activeSector.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6E8A] sm:text-base">
                {activeSector.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {activeSector.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#16233F]"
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
                className="aspect-[16/10] w-full rounded-[20px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (6 Pillars) + Clutch & RightFirms Recognition */}
      <section className="bg-[#F7F9FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Why Enterprises Choose Us
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-[24px] bg-white p-7">
                <h3 className="text-lg font-bold text-[#16233F]">{pillar.title}</h3>
                <p className="mt-2 text-sm text-[#5F6E8A]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-[#16233F]">
              2026 Clutch &amp; RightFirms Industry Recognition
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-4">
              {['Clutch Top Software 2026', 'RightFirms Top Agency', 'GoodFirms Verified', 'ISO 27001 Aligned'].map(
                (award) => (
                  <div key={award} className="rounded-[24px] bg-white p-5 text-sm font-bold text-[#4461A9]">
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
          <h2 className="text-[clamp(28px,3.5vw,44px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Featured Enterprise Transformations
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredCases.map((item) => (
              <div key={item.id} className="rounded-[24px] bg-[#F7F9FD] p-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-5 text-xl font-bold text-[#16233F]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#5F6E8A]">{item.subtitle}</p>
                <div className="mt-4 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#4461A9]">
                  {item.metrics}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Global Regulatory Standards (White Theme) */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Global Regulatory Standards
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#5F6E8A]">
            Security-first software engineered for regulated healthcare, fintech,
            and enterprise workloads.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REGULATORY_STANDARDS.map((std) => (
              <div key={std.code} className="rounded-[24px] bg-[#F7F9FD] p-6">
                <div className="text-sm font-extrabold text-[#4461A9]">{std.code}</div>
                <div className="mt-2 text-base font-bold text-[#16233F]">{std.title}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#5F6E8A]">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Tailored Solutions & 6-Phase Process */}
      <section className="bg-[#F7F9FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Tailored Enterprise Solutions
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TAILORED_SOLUTIONS.map((sol) => (
              <div key={sol.title} className="rounded-[24px] bg-white p-6">
                <h3 className="text-base font-bold text-[#16233F]">{sol.title}</h3>
                <p className="mt-1.5 text-sm text-[#5F6E8A]">{sol.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-20 text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            6-Phase Engineering Process
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_PHASES.map((phase) => (
              <div key={phase.step} className="rounded-[24px] bg-white p-6">
                <span className="text-xs font-bold text-[#4461A9]">{phase.step}</span>
                <h3 className="mt-2 text-lg font-bold text-[#16233F]">{phase.title}</h3>
                <p className="mt-1.5 text-sm text-[#5F6E8A]">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Investment & Pricing Models (Hover shifts to dark featured style) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-extrabold tracking-[-0.035em] text-[#16233F]">
            Investment &amp; Pricing Models
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_MODELS.map((model) => (
              <div
                key={model.name}
                className="group flex flex-col justify-between rounded-[24px] bg-[#F7F9FD] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#16233F] hover:text-white"
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4461A9] group-hover:bg-[#4461A9] group-hover:text-white">
                    {model.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#16233F] group-hover:text-white">
                    {model.name}
                  </h3>
                  <div className="mt-2 text-lg font-extrabold text-[#4461A9] group-hover:text-[#93C5FD]">
                    {model.price}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5F6E8A] group-hover:text-slate-300">
                    {model.desc}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#475569] group-hover:text-slate-200">
                    {model.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenModal}
                  className="mt-6 w-full cursor-pointer rounded-full bg-[#4461A9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#365091]"
                >
                  Select Model
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Dubai Office Card */}
      <section className="bg-[#F7F9FD] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[28px] bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img
                src={realEngineeringImg}
                alt="TREVOTEK Dubai Engineering Office"
                className="aspect-[4/3] w-full rounded-[20px] object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#16233F] sm:text-3xl">
                Connect With Your Software Development Partner in Dubai
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5F6E8A] sm:text-base">
                Meet our solution architects in person or schedule a technical
                discovery call with our global engineering pods.
              </p>
              <div className="mt-6 rounded-2xl bg-[#F7F9FD] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#4461A9]">
                  Dubai Office
                </div>
                <div className="mt-1 text-sm font-semibold text-[#16233F]">
                  Business Bay, Dubai, United Arab Emirates
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Business+Bay+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#F7F9FD] px-6 py-3 text-xs font-semibold text-[#16233F] hover:bg-[#E8EDF5]"
                >
                  Google Directions →
                </a>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="cursor-pointer rounded-full bg-[#4461A9] px-6 py-3 text-xs font-semibold text-white hover:bg-[#365091]"
                >
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Clean FAQs Accordion */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-[#16233F]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-[#E8EDF5]">
            {CUSTOM_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-base font-bold text-[#16233F]"
                  >
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F7F9FD] text-sm text-[#4461A9]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#5F6E8A]">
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
