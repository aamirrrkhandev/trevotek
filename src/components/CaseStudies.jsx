import { useEffect, useState } from 'react'
import realEngineeringImg from '../assets/real-engineering-team.jpg'
import serviceBackendImg from '../assets/service-backend.jpg'
import serviceDesignSystemImg from '../assets/service-design-system.jpg'
import serviceEcommerceImg from '../assets/service-ecommerce.jpg'
import serviceUiUxImg from '../assets/service-uiux.jpg'
import serviceWebMobileImg from '../assets/service-web-mobile.jpg'

const CASE_STUDIES = [
  {
    id: 'desert-bloom-shopify',
    category: 'Shopify',
    title: 'Desert Bloom Perfumes',
    subtitle: 'Headless Shopify Storefront with Slow-Motion Luxury UI',
    bgClass: 'bg-[#113248]',
    problem:
      'Slow checkout speeds and static product pages limited mobile conversions across worldwide markets.',
    built:
      'Headless Shopify store built with Next.js, Tailwind CSS, and smooth slow-motion scroll animations with Tabby checkout.',
    outcomes: [
      'AED 4.2M first-year Shopify sales',
      '1.6s mobile page load speed',
      '64% higher repeat customer orders',
    ],
    stack: ['Shopify', 'Next.js', 'Tailwind CSS', 'Slow Motion UI'],
    image: serviceEcommerceImg,
  },
  {
    id: 'al-noor-wordpress',
    category: 'WordPress',
    title: 'Al Noor Enterprise',
    subtitle: 'Custom WordPress, HTML, CSS, PHP & Bootstrap Portal',
    bgClass: 'bg-[#0A462F]',
    problem:
      'Bloated third-party builders slowed down organic rankings and broke bilingual Arabic/English layouts.',
    built:
      'Custom WordPress theme hand-coded with clean HTML, CSS, PHP 8, and Bootstrap 5 responsive grid.',
    outcomes: [
      '96/100 Google PageSpeed score',
      '+210% organic search impressions',
      'Zero plugin bloat & hardened PHP security',
    ],
    stack: ['WordPress', 'PHP', 'HTML', 'CSS', 'Bootstrap'],
    image: serviceWebMobileImg,
  },
  {
    id: 'primevault-mobile',
    category: 'Mobile (iOS & Android)',
    title: 'PrimeVault GCC',
    subtitle: 'Native Android & iOS Mobile Fintech Application',
    bgClass: 'bg-[#1B1B4B]',
    problem:
      'Legacy web portals caused slow onboarding and high drop-offs for mobile-first investors.',
    built:
      'High-performance iOS and Android mobile app with FaceID biometrics, live charts, and smooth micro-motion.',
    outcomes: [
      '85,000+ active iOS & Android users',
      '99.99% zero-downtime architecture',
      '4.9★ rating on App Store & Google Play',
    ],
    stack: ['Mobile App', 'iOS', 'Android', 'Flutter'],
    image: serviceUiUxImg,
  },
  {
    id: 'thelogocraft-react',
    category: 'React & Next.js',
    title: 'TheLogoCraft SaaS',
    subtitle: 'React, Next.js & Tailwind CSS with Slow-Motion Animations',
    bgClass: 'bg-[#2A1842]',
    problem:
      'Fragmented legacy templates and poor SEO visibility slowed down global SaaS signups.',
    built:
      'Server-rendered Next.js + React 19 platform styled with Tailwind CSS and silky slow-motion interactive transitions.',
    outcomes: [
      '+320% organic search traffic lift',
      'Page 1 Google rankings',
      '2.6x increase in paid upgrades',
    ],
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Slow Motion'],
    image: serviceDesignSystemImg,
  },
  {
    id: 'gulf-logistics-php',
    category: 'PHP & HTML/CSS',
    title: 'Gulf Logistics Hub',
    subtitle: 'Enterprise PHP, HTML, CSS & Bootstrap Operations Suite',
    bgClass: 'bg-[#1E293B]',
    problem:
      'Manual shipment spreadsheets caused dispatch delays across multiple regional warehouses.',
    built:
      'Custom PHP & Laravel ERP portal with clean HTML5, CSS3, Bootstrap dashboards, and automated courier tracking.',
    outcomes: [
      '75% faster warehouse dispatch',
      'Real-time fleet & barcode tracking',
      'Unified multi-branch PHP backend',
    ],
    stack: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
    image: serviceBackendImg,
  },
  {
    id: 'apex-health-mobile',
    category: 'Mobile (iOS & Android)',
    title: 'Apex Health Telehealth',
    subtitle: 'Connected Android, iOS & React Telemedicine Platform',
    bgClass: 'bg-[#0F3D3E]',
    problem:
      'Manual clinic scheduling and disconnected patient records created long wait times.',
    built:
      'Cross-platform iOS & Android mobile app paired with a React web portal and Tailwind CSS patient dashboard.',
    outcomes: [
      '60% less scheduling administration',
      '40% more video consultations delivered',
      'Seamless Apple Pay & Stripe billing',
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
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#f5f6f8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
              Case Studies
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-[40px]">
              Flagship Digital Products
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5f6368] sm:text-[15px]">
            Shopify, WordPress, PHP, HTML/CSS, Bootstrap, Tailwind CSS, React,
            Next.js, iOS &amp; Android mobile apps with smooth slow-motion UI.
          </p>
        </div>

        {/* Responsive 1 / 2 / 3-Column Slideable Viewport */}
        <div className="overflow-hidden">
          <div
            style={{ transform: `translateX(-${safeStart * (100 / visibleCount)}%)` }}
            className="grid auto-cols-[100%] grid-flow-col gap-5 transition-transform duration-700 ease-out md:auto-cols-[calc((100%-20px)/2)] lg:auto-cols-[calc((100%-40px)/3)]"
          >
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-white ${study.bgClass}`}
              >
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/75">{study.subtitle}</p>

                  <div className="mt-5 space-y-3.5 text-xs leading-relaxed text-white/85">
                    <div>
                      <div className="font-bold text-white">The Problem</div>
                      <p className="mt-0.5 text-white/75">{study.problem}</p>
                    </div>

                    <div>
                      <div className="font-bold text-white">What We Built</div>
                      <p className="mt-0.5 text-white/75">{study.built}</p>
                    </div>

                    <div>
                      <div className="font-bold text-white">Outcomes</div>
                      <ul className="mt-1 space-y-1 text-white/80">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/80" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Proper Project Image */}
                  <div className="mt-5 overflow-hidden rounded-2xl bg-white/10">
                    <img
                      src={study.image}
                      alt={`${study.title} showcase`}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Hover Overlay on Desktop / Always Visible on Mobile */}
                <div className="mt-6 flex justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:bg-gradient-to-t lg:from-black/70 lg:via-black/30 lg:to-transparent lg:pb-7 lg:pt-16 lg:opacity-0 lg:transition-opacity lg:duration-300 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setSelected(study)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4B63D6] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#5B73E8] lg:translate-y-6 lg:group-hover:translate-y-0"
                  >
                    <span>Read Full Case Study</span>
                    <span>↗</span>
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
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  safeStart === idx ? 'w-6 bg-[#2b4eff]' : 'w-2 bg-[#d1d5db]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case studies"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f5f6f8] text-sm text-[#131314] transition-colors hover:bg-[#e5e7eb]"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case studies"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f5f6f8] text-sm text-[#131314] transition-colors hover:bg-[#e5e7eb]"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.image}
              alt={selected.title}
              className="h-44 w-full rounded-2xl object-cover"
            />
            <h3 className="mt-5 text-2xl font-bold text-[#131314]">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-[#5f6368]">{selected.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#444746]">
              {selected.built}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm font-medium text-[#131314]">
              {selected.outcomes.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSelected(null)}
                className="rounded-full bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Start Similar Project →
              </a>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer text-sm text-[#5f6368] hover:text-[#131314]"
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
