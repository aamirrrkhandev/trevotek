import heroAgencyImg from '../assets/hero-agency.jpg'
import serviceDesignSystemImg from '../assets/service-design-system.jpg'
import serviceUiUxImg from '../assets/service-uiux.jpg'
import serviceWebMobileImg from '../assets/service-web-mobile.jpg'

const GUARANTEES = [
  {
    title: 'Global Legal & Compliance',
    description:
      'Full compliance with GDPR, international data privacy, and consumer protection laws worldwide.',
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
    title: '100% IP Ownership',
    description:
      'Clean, thoroughly documented codebases with full IP handover upon milestone completion.',
    image: serviceWebMobileImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 7.5h5M7.5 10.5h5M7.5 13.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Sprint Teams',
    description:
      'Senior product engineers and Dubai-based account leads assigned exclusively to your platform.',
    image: serviceDesignSystemImg,
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="6.5" r="2.8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.5 16.5c.6-2.8 2.8-4.2 5.5-4.2s4.9 1.4 5.5 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Enterprise SLA & 24/7',
    description:
      'Continuous monitoring, real-time security patches, and direct WhatsApp VIP channel.',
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
    <section id="why-trevotek" className="bg-[#f5f6f8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#131314] sm:text-[42px]">
            Why Worldwide Leaders Choose
            <br />
            Trevotek
          </h2>
        </div>

        {/* 4-Card Strip (Flat, No Borders, No Shadows, Hover Full-Bleed Image Reveal) */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((item) => (
            <div
              key={item.title}
              className="group relative flex min-h-[260px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 transition-all duration-300 sm:min-h-[320px]"
            >
              {/* Hover Background Image + Dark Scrim */}
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F18]/90 via-[#0B0F18]/55 to-[#0B0F18]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Top Icon Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f5f6f8] text-[#131314] transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                  {item.icon}
                </span>
              </div>

              {/* Bottom Text Box */}
              <div className="relative z-10 rounded-xl p-2 -m-2 transition-colors duration-300 group-hover:bg-white/10 group-hover:backdrop-blur-md">
                <h3 className="text-[17px] font-semibold text-[#131314] transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5f6368] transition-colors duration-300 group-hover:text-white/85">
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
