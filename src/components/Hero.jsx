import realEngineeringImg from '../assets/real-engineering-team.webp'

const BOTTOM_FEATURES = [
  {
    title: 'Full-stack product engineering',
    description:
      'Web applications, native mobile apps, e-commerce stores, and AI workflows.',
    href: '#services',
    icon: (
      <svg className="h-5 w-5 text-[#4b5565]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="2.5" y="3.5" width="15" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6.5 8.5l2 2-2 2M10.5 12.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Predictable sprint delivery',
    description:
      'Clean architecture, documented codebases, and 99.4% on-time milestone delivery.',
    href: '#why-trevotek',
    icon: (
      <svg className="h-5 w-5 text-[#4b5565]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 10.2l2 2 4-4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Direct senior teams',
    description:
      'Work directly with dedicated engineers across global time zones without agency layers.',
    href: '#estimator',
    icon: (
      <svg className="h-5 w-5 text-[#4b5565]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3.5l6 3.5v6l-6 3.5-6-3.5V7l6-3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 10v6.5M10 10l6-3M10 10L4 7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Hero() {
  return (
    <section id="home" className="bg-white pt-12 sm:pt-20 lg:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="grid items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pb-20">
          {/* Left Headline & Subtitle */}
          <div className="lg:col-span-6">
            <h1 className="text-[clamp(36px,4.8vw,60px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
              Software, mobile apps, and AI built to ship cleanly
            </h1>

            <p className="mt-6 max-w-lg text-base leading-[1.6] text-[#4b5565] sm:text-lg">
              Trevotek partners with growing companies worldwide to design,
              engineer, and maintain production web platforms, Shopify and
              WordPress stores, and custom mobile software.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9] active:scale-[0.98]"
              >
                Start a free audit
              </a>
              <a
                href="#work"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#f5f7fa] px-6 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4] active:scale-[0.98]"
              >
                View case studies
              </a>
            </div>
          </div>

          {/* Right Studio Visual */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-[#f5f7fa] p-3">
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={realEngineeringImg}
                  alt="Trevotek software engineering team collaborating on product architecture"
                  fetchPriority="high"
                  decoding="sync"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white px-4 py-3">
                  <div className="text-xs text-[#6b7487]">Shipped products</div>
                  <div className="mt-1 text-lg font-medium tabular-nums text-[#111827]">
                    150+
                  </div>
                </div>
                <div className="rounded-xl bg-white px-4 py-3">
                  <div className="text-xs text-[#6b7487]">On-time delivery</div>
                  <div className="mt-1 text-lg font-medium tabular-nums text-[#111827]">
                    99.4%
                  </div>
                </div>
                <div className="rounded-xl bg-white px-4 py-3">
                  <div className="text-xs text-[#6b7487]">Initial response</div>
                  <div className="mt-1 text-lg font-medium tabular-nums text-[#111827]">
                    24h
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Feature Strip */}
        <div className="grid divide-y divide-[#111827]/8 border-y border-[#111827]/8 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {BOTTOM_FEATURES.map((feat) => (
            <a
              key={feat.title}
              href={feat.href}
              className="group flex items-start gap-4 py-7 transition-colors duration-150 hover:bg-[#f5f7fa] lg:px-6 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f5f7fa] transition-colors duration-150 group-hover:bg-white">
                {feat.icon}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-medium text-[#111827]">
                  <span>{feat.title}</span>
                  <span className="text-[#6b7487] transition-transform duration-150 group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#4b5565]">
                  {feat.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
