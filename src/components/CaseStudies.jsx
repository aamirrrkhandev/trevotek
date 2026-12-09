import { useEffect, useState } from 'react'
import realEngineeringImg from '../assets/real-engineering-team.webp'
import serviceBackendImg from '../assets/service-backend.webp'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceEcommerceImg from '../assets/service-ecommerce.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'

const CASE_STUDIES = [
  {
    id: 'desert-bloom-shopify',
    category: 'Shopify',
    title: 'Desert Bloom Perfumes',
    subtitle: 'Headless Shopify storefront built with Next.js',
    bgClass: 'bg-[#111827]',
    problem:
      'Slow checkout speeds and static product pages limited mobile conversions across international markets.',
    built:
      'Headless Shopify store built with Next.js, Tailwind CSS, and Tabby checkout.',
    outcomes: [
      'AED 4.2M first-year Shopify sales',
      '1.6s mobile page load time',
      '64% higher repeat customer orders',
    ],
    stack: ['Shopify', 'Next.js', 'Tailwind CSS'],
    image: serviceEcommerceImg,
  },
  {
    id: 'al-noor-wordpress',
    category: 'WordPress',
    title: 'Al Noor Enterprise',
    subtitle: 'Custom WordPress, PHP 8, and Bootstrap portal',
    bgClass: 'bg-[#172033]',
    problem:
      'Heavy third-party page builders slowed down search rankings and broke bilingual layouts.',
    built:
      'Custom WordPress theme hand-coded with clean HTML, CSS, PHP 8, and a responsive Bootstrap grid.',
    outcomes: [
      '96/100 Google PageSpeed score',
      '+210% organic search impressions',
      'Zero plugin bloat with hardened PHP',
    ],
    stack: ['WordPress', 'PHP', 'HTML', 'CSS'],
    image: serviceWebMobileImg,
  },
  {
    id: 'primevault-mobile',
    category: 'Mobile (iOS & Android)',
    title: 'PrimeVault',
    subtitle: 'Native Android and iOS mobile fintech application',
    bgClass: 'bg-[#131b2b]',
    problem:
      'Legacy web portals caused slow onboarding and high drop-offs for mobile-first investors.',
    built:
      'Native iOS and Android application with FaceID biometrics and live portfolio charts.',
    outcomes: [
      '85,000+ active iOS and Android users',
      '99.99% uptime architecture',
      '4.9 rating on App Store and Google Play',
    ],
    stack: ['iOS', 'Android', 'Flutter'],
    image: serviceUiUxImg,
  },
  {
    id: 'thelogocraft-react',
    category: 'React & Next.js',
    title: 'TheLogoCraft SaaS',
    subtitle: 'Server-rendered React and Next.js web platform',
    bgClass: 'bg-[#192234]',
    problem:
      'Fragmented legacy templates and weak technical SEO slowed down global SaaS signups.',
    built:
      'Server-rendered Next.js and React 19 platform styled with Tailwind CSS and clean page transitions.',
    outcomes: [
      '+320% organic search traffic lift',
      'Page 1 rankings across core terms',
      '2.6x increase in paid upgrades',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS'],
    image: serviceDesignSystemImg,
  },
  {
    id: 'gulf-logistics-php',
    category: 'PHP & HTML/CSS',
    title: 'Gulf Logistics Hub',
    subtitle: 'Enterprise PHP and Laravel operations suite',
    bgClass: 'bg-[#141d2e]',
    problem:
      'Manual shipment spreadsheets caused dispatch delays across multiple regional warehouses.',
    built:
      'Custom PHP and Laravel ERP portal with live dispatch dashboards and courier tracking.',
    outcomes: [
      '75% faster warehouse dispatch',
      'Real-time fleet and barcode tracking',
      'Unified multi-branch PHP backend',
    ],
    stack: ['PHP', 'Laravel', 'Bootstrap'],
    image: serviceBackendImg,
  },
  {
    id: 'apex-health-mobile',
    category: 'Mobile (iOS & Android)',
    title: 'Apex Health Telehealth',
    subtitle: 'Connected Android, iOS, and React patient platform',
    bgClass: 'bg-[#182131]',
    problem:
      'Manual clinic scheduling and disconnected patient records created long wait times.',
    built:
      'Cross-platform iOS and Android app paired with a React web portal and Stripe billing.',
    outcomes: [
      '60% less scheduling administration',
      '40% more video consultations delivered',
      'Apple Pay and Stripe checkout',
    ],
    stack: ['Android', 'iOS', 'React', 'Tailwind CSS'],
    image: realEngineeringImg,
  },
]

export default function CaseStudies() {
  const [startIndex, setStartIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [visibleCount, setVisibleCount] = useState(() => {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth >= 1024) return 3
    if (window.innerWidth >= 768) return 2
    return 1
  })

  useEffect(() => {
    function updateCount() {
      if (window.innerWidth >= 1024) setVisibleCount(3)
      else if (window.innerWidth >= 768) setVisibleCount(2)
      else setVisibleCount(1)
    }
    window.addEventListener('resize', updateCount)
    return () => window.removeEventListener('resize', updateCount)
  }, [])

  const maxStart = Math.max(0, CASE_STUDIES.length - visibleCount)
  const safeStart = Math.min(startIndex, maxStart)

  function handlePrev() {
    if (maxStart === 0) return
    setStartIndex((prev) => (prev <= 0 ? maxStart : prev - 1))
  }

  function handleNext() {
    if (maxStart === 0) return
    setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1))
  }

  return (
    <section id="work" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#2b4eff]">Case studies</p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[40px]">
              Selected client work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            Production platforms shipped across Shopify, WordPress, PHP, React,
            Next.js, iOS, and Android.
          </p>
        </div>

        {/* Responsive 1 / 2 / 3-Column Slideable Viewport */}
        <div className="overflow-hidden">
          <div
            style={{ transform: `translateX(-${safeStart * (100 / visibleCount)}%)` }}
            className="grid auto-cols-[100%] grid-flow-col gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:auto-cols-[calc((100%-16px)/2)] lg:auto-cols-[calc((100%-32px)/3)]"
          >
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-white ${study.bgClass}`}
              >
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.01em] text-white">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/65">{study.subtitle}</p>

                  <div className="mt-5 space-y-3.5 text-xs leading-relaxed text-white/80">
                    <div>
                      <div className="font-medium text-white">The problem</div>
                      <p className="mt-0.5 text-white/70">{study.problem}</p>
                    </div>

                    <div>
                      <div className="font-medium text-white">What we built</div>
                      <p className="mt-0.5 text-white/70">{study.built}</p>
                    </div>

                    <div>
                      <div className="font-medium text-white">Outcomes</div>
                      <ul className="mt-1 space-y-1 text-white/80">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/70" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Image */}
                  <div className="mt-5 overflow-hidden rounded-xl bg-white/10">
                    <img
                      src={study.image}
                      alt={`${study.title} showcase`}
                      loading="lazy"
                      decoding="async"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                </div>

                {/* Bottom-Up Centered Hover Overlay on Desktop / Always Visible on Mobile */}
                <div className="mt-5 flex justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:bg-gradient-to-t lg:from-[#0b0f19]/90 lg:via-[#0b0f19]/45 lg:to-transparent lg:pb-6 lg:pt-16 lg:opacity-0 lg:transition-opacity lg:duration-200 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setSelected(study)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#2b4eff] px-5 text-xs font-medium text-white transition-[transform,background-color] duration-200 hover:bg-[#1f3ed9] lg:translate-y-4 lg:group-hover:translate-y-0"
                  >
                    <span>Read full case study</span>
                    <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Pagination Dots & Arrow Controls */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {Array.from({ length: maxStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-200 ${
                  safeStart === idx ? 'w-6 bg-[#2b4eff]' : 'w-1.5 bg-[#111827]/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case studies"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#f5f7fa] text-sm text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case studies"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#f5f7fa] text-sm text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="mt-5 text-xl font-medium text-[#111827]">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-[#6b7487]">{selected.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#4b5565]">
              {selected.built}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-[#111827]">
              {selected.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2b4eff]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSelected(null)}
                className="inline-flex h-10 items-center rounded-lg bg-[#2b4eff] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
              >
                Start a similar project →
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer text-sm text-[#4b5565] hover:text-[#111827]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
