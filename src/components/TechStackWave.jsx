import Reveal from './Reveal'

const TECH_ITEMS = [
  {
    name: 'React',
    delay: '0s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Next.js',
    delay: '-0.4s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#111113" />
        <path d="M9 15.5V8.5l7.5 9.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 8.5v4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    delay: '-0.8s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
        <path
          d="M7 12h4.5M9.25 12v5.8M15 12.4c-.9 0-1.6.4-1.6 1.1 0 1.4 3.1.9 3.1 2.4 0 .8-.7 1.4-1.7 1.4-.9 0-1.6-.3-2-.7"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    delay: '-1.2s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#539E43" />
        <path
          d="M9.5 10v3.8c0 1 .8 1.8 1.8 1.8s1.7-.8 1.7-1.8V10"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    delay: '-1.6s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.2c-3 0-4 1.3-4 3v2h4v1H6.4C4.7 9.2 3.4 10.5 3.4 12.8s1.3 3.5 3 3.5H8v-2c0-1.5 1.2-2.5 2.8-2.5h4.4c1.3 0 2.3-1 2.3-2.3V6.2c0-1.7-1.5-3-5.5-3z"
          fill="#3776AB"
        />
        <path
          d="M12 20.8c3 0 4-1.3 4-3v-2h-4v-1h5.6c1.7 0 3-1.3 3-3.6s-1.3-3.5-3-3.5H16v2c0 1.5-1.2 2.5-2.8 2.5H8.8c-1.3 0-2.3 1-2.3 2.3v3.3c0 1.7 1.5 3 5.5 3z"
          fill="#FFD43B"
        />
        <circle cx="9.8" cy="5.8" r="0.8" fill="#FFFFFF" />
        <circle cx="14.2" cy="18.2" r="0.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    delay: '-2.0s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 10.5c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.4 5.3 2.8 1 .2 2-.2 2.7-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.4-5.3-2.8-1-.2-2 .2-2.7 1.3z"
          fill="#06B6D4"
        />
        <path
          d="M3.5 16c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.4 5.3 2.8 1 .2 2-.2 2.7-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.4-5.3-2.8-1-.2-2 .2-2.7 1.3z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  {
    name: 'AWS',
    delay: '-2.4s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <text
          x="12"
          y="12"
          textAnchor="middle"
          fill="#232F3E"
          fontSize="7"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          aws
        </text>
        <path d="M5.5 15.2c3.8 2.8 9.2 2.8 13 0" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16.6 14.3l2.2.5-.6 2.1" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    delay: '-2.8s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3.5 13.5h13.8c1.5 0 2.7-.8 3.2-2.2-.8-.5-1.8-.6-2.5-.2-.2-1-.9-1.8-1.9-2.1-.6.9-.6 2-.1 2.9H3.5v1.6z"
          fill="#2496ED"
        />
        <path d="M3.5 13.5c.3 3.5 3.1 6 7 6 4.5 0 7.7-2.4 8.7-6H3.5z" fill="#2496ED" />
        <rect x="6" y="10" width="2.2" height="2" fill="#2496ED" />
        <rect x="9" y="10" width="2.2" height="2" fill="#2496ED" />
        <rect x="12" y="10" width="2.2" height="2" fill="#2496ED" />
        <rect x="9" y="7.2" width="2.2" height="2" fill="#2496ED" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    delay: '-3.2s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" fill="#336791" fillOpacity="0.18" stroke="#336791" strokeWidth="1.6" />
        <path d="M5.5 6.5v11c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-11" stroke="#336791" strokeWidth="1.6" />
        <path d="M5.5 12c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8" stroke="#336791" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    delay: '-3.6s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13.5 3L5 11.5l2.8 2.8L19 3h-5.5z" fill="#54C5F8" />
        <path d="M13.5 12.2l-4.2 4.2 4.2 4.3H19l-4.2-4.3 4.2-4.2h-5.5z" fill="#01579B" />
        <path d="M9.3 16.4l2.8 2.8 2.7-2.8-2.7-2.7-2.8 2.7z" fill="#29B6F6" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    delay: '-4.0s',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.8c2.8 3.2 4.5 6.4 4.5 9.8 0 3.3-1.8 5.8-4.5 7.4-2.7-1.6-4.5-4.1-4.5-7.4 0-3.4 1.7-6.6 4.5-9.8z"
          fill="#47A248"
        />
        <path d="M12 10v11.2" stroke="#1F4D24" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function TechStackWave() {
  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Reveal>
          <p className="mb-10 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#80868b]">
            Powered by modern full-stack technologies
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="marquee-wrapper relative overflow-hidden py-8">
            {/* Soft left & right edge fade masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
            />

            {/* Seamless infinite marquee track */}
            <div className="animate-marquee flex w-max items-center">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  aria-hidden={loopIndex === 1}
                  className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
                >
                  {TECH_ITEMS.map((tech) => (
                    <div
                      key={`${loopIndex}-${tech.name}`}
                      style={{ animationDelay: tech.delay }}
                      className="animate-wave-float group relative flex flex-col items-center"
                    >
                      <div className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-[#f7f8fa] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#f1f3f8] lg:h-24 lg:w-24">
                        {tech.icon}
                      </div>

                      <span className="mt-2.5 text-xs font-medium text-[#5f6368] transition-colors duration-200 group-hover:font-semibold group-hover:text-[#131314]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
