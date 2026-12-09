import { useState } from 'react'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'
import Reveal from './Reveal'

const SERVICES_LIST = [
  {
    num: '01',
    title: 'UI/UX Design',
    count: '4',
    description:
      'Creating clean, modern, and user-centered interfaces focused on usability, accessibility, and seamless user experience.',
    primaryImage: serviceUiUxImg,
    secondaryImage: serviceDesignSystemImg,
  },
  {
    num: '02',
    title: 'Website Design',
    count: '8',
    description:
      'Designing responsive and visually polished websites that reflect brand identity while improving engagement and conversion.',
    primaryImage: serviceWebMobileImg,
    secondaryImage: serviceUiUxImg,
  },
  {
    num: '03',
    title: 'Mobile App Design',
    count: '4',
    description:
      'Crafting intuitive mobile app experiences with smooth navigation, consistent layouts, and user-friendly interactions.',
    primaryImage: serviceWebMobileImg,
    secondaryImage: serviceDesignSystemImg,
  },
  {
    num: '04',
    title: 'Wireframing & Prototyping',
    count: '7',
    description:
      'Transforming ideas into structured wireframes and interactive prototypes to visualize user flow before development.',
    primaryImage: serviceDesignSystemImg,
    secondaryImage: serviceWebMobileImg,
  },
  {
    num: '05',
    title: 'Design Systems',
    count: '3',
    description:
      'Building scalable design systems with reusable components, typography, spacing, and consistent visual guidelines.',
    primaryImage: serviceDesignSystemImg,
    secondaryImage: serviceUiUxImg,
  },
  {
    num: '06',
    title: 'User Research',
    count: '2',
    description:
      'Understanding user behavior, pain points, and goals to create more effective and meaningful product experiences.',
    primaryImage: serviceUiUxImg,
    secondaryImage: serviceWebMobileImg,
  },
]

function ArrowUpRight({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5l7-7m0 0H6m5.5 0V10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ServicePreviewCards({ service }) {
  return (
    <div className="relative hidden h-24 w-52 shrink-0 sm:block">
      <img
        src={service.primaryImage}
        alt={`${service.title} preview`}
        className="absolute left-0 top-1 h-22 w-28 -rotate-3 rounded-xl object-cover transition-transform duration-300 group-hover:-rotate-6"
      />
      <img
        src={service.secondaryImage}
        alt={`${service.title} interface`}
        className="absolute right-0 top-0 h-22 w-28 rotate-6 rounded-xl object-cover transition-transform duration-300 group-hover:rotate-3"
      />
    </div>
  )
}

export default function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="services" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[32px] bg-[#f7f8fa] px-5 py-12 sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-16">
            {/* Top Centered Header */}
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-[#444746]">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#2b4eff] to-[#9b2cff]" />
                <span>Services</span>
              </div>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#131314] sm:text-[44px]">
                Designing digital experiences
                <br className="hidden sm:block" /> that feel simple &amp; human
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#5f6368] sm:text-[15px]">
                We help brands and startups worldwide create intuitive, visually
                engaging, and user-focused digital products that balance aesthetics
                with usability.
              </p>

              <div className="mt-7">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#131314] px-5 py-2.5 text-xs font-medium text-white transition-all duration-200 hover:bg-gradient-to-r hover:from-[#2b4eff] hover:to-[#9b2cff]"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Numbered Services Rows */}
            <div className="mt-14 divide-y divide-[#e6e8ec] border-t border-[#e6e8ec]">
              {SERVICES_LIST.map((service, index) => {
                const isActive = activeIndex === index

                return (
                  <div
                    key={service.num}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className="group flex cursor-pointer items-center justify-between gap-6 py-7 transition-colors sm:py-8"
                  >
                    {/* Left: Number + Title + Description */}
                    <div className="max-w-lg">
                      <div className="flex items-start gap-1.5">
                        <h3
                          className={`text-xl font-medium tracking-[-0.02em] transition-colors sm:text-[26px] ${
                            isActive
                              ? 'text-[#131314]'
                              : 'text-[#6b7280] group-hover:text-[#131314]'
                          }`}
                        >
                          {service.num} — {service.title}
                        </h3>
                        <span className="mt-1 text-[11px] font-medium text-[#9ca3af]">
                          ({service.count})
                        </span>
                      </div>

                      <p
                        className={`mt-2 text-xs leading-relaxed transition-colors sm:text-[13.5px] ${
                          isActive
                            ? 'text-[#4b5563]'
                            : 'text-[#9ca3af] group-hover:text-[#5f6368]'
                        }`}
                      >
                        {service.description}
                      </p>
                    </div>

                    {/* Right: Preview Cards (on active row) + Arrow */}
                    <div className="flex items-center gap-6 sm:gap-10">
                      {isActive && <ServicePreviewCards service={service} />}

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isActive
                            ? 'bg-white text-[#131314]'
                            : 'text-[#9ca3af] group-hover:text-[#131314]'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
