import heroAgencyImg from '../assets/hero-agency.webp'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'

const GUARANTEES = [
  {
    title: 'Global compliance',
    description:
      'Built to meet GDPR, international data privacy, and consumer protection standards worldwide.',
    image: serviceUiUxImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 2.5l6 2.5v4.8c0 3.8-2.5 7-6 8.2-3.5-1.2-6-4.4-6-8.2V5l6-2.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: '100% IP ownership',
    description:
      'Clean, documented repositories with full intellectual property handover at every milestone.',
    image: serviceWebMobileImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 7.5h5M7.5 10.5h5M7.5 13.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Dedicated sprint teams',
    description:
      'Senior product engineers and global account leads assigned directly to your roadmap.',
    image: serviceDesignSystemImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="6.5" r="2.8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.5 16.5c.6-2.8 2.8-4.2 5.5-4.2s4.9 1.4 5.5 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '24/7 SLA & monitoring',
    description:
      'Continuous uptime monitoring, timely security patches, and direct WhatsApp support.',
    image: heroAgencyImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6.5V10l2.5 1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function WhyTrevotek() {
  return (
    <section id="why-trevotek" className="bg-[#f5f7fa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2b4eff]">Why Trevotek</p>
          <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[40px]">
            Built for long-term reliability
          </h2>
        </div>

        {/* 4-Card Strip (Flat, No Borders, No Shadows, Calm Image Reveal on Hover) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((item) => (
            <div
              key={item.title}
              className="group relative flex min-h-[260px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 sm:min-h-[300px]"
            >
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-[#0b0f19]/55 to-[#0b0f19]/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f5f7fa] text-[#111827] transition-colors duration-200 group-hover:bg-white/15 group-hover:text-white">
                  {item.icon}
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="text-base font-medium text-[#111827] transition-colors duration-200 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565] transition-colors duration-200 group-hover:text-white/85">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
