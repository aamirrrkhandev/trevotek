import logoImg from '../assets/logo.png'

const BOTTOM_FEATURES = [
  {
    title: 'A WORLD OF POSSIBILITIES',
    description:
      'Discover our full-stack web, mobile, and AI engineering capabilities.',
    href: '#services',
    icon: (
      <svg className="h-7 w-7 text-[#131314]" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="4" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M8 14h12M14 8v12" stroke="#D1D5DB" strokeWidth="1" />
        <circle cx="14" cy="10" r="2.2" fill="#131314" />
        <circle cx="10" cy="17" r="2.2" fill="#131314" />
        <circle cx="18" cy="17" r="2.2" fill="#131314" />
        <path d="M14 10l-4 7h8l-4-7z" stroke="#131314" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'QUALITY THAT YOU CAN TRUST',
    description:
      'Enterprise-grade architecture, clean codebases, and 99.4% on-time delivery.',
    href: '#why-trevotek',
    icon: (
      <svg className="h-7 w-7 text-[#131314]" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="4" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M6 6l16 16M22 6L6 22" stroke="#D1D5DB" strokeWidth="1" />
        <circle cx="14" cy="14" r="4" stroke="#131314" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="1.6" fill="#131314" />
      </svg>
    ),
  },
  {
    title: 'LAUNCH YOUR PRODUCT FASTER',
    description:
      'Rapid sprints, scalable cloud infrastructure, and dedicated engineering teams.',
    href: '#estimator',
    icon: (
      <svg className="h-7 w-7 text-[#131314]" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="4" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M8 8h12v12H8z" stroke="#D1D5DB" strokeWidth="1" />
        <circle cx="10" cy="18" r="2" fill="#131314" />
        <circle cx="14" cy="14" r="2" fill="#131314" />
        <circle cx="18" cy="10" r="2" fill="#131314" />
        <path d="M10 18l8-8" stroke="#131314" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

function MetaballGraphic() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] select-none">
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
        className="absolute inset-4 opacity-70"
      />

      <svg
        viewBox="0 0 420 340"
        fill="none"
        className="relative w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="meta-grad-1" x1="120" y1="20" x2="290" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2b4eff" />
            <stop offset="100%" stopColor="#9b2cff" />
          </linearGradient>
          <linearGradient id="meta-grad-2" x1="250" y1="140" x2="360" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>

        {/* Faint wireframe guide lines */}
        <rect x="44" y="34" width="120" height="120" rx="16" stroke="#e5e7eb" strokeWidth="1" />
        <rect x="234" y="180" width="110" height="110" rx="16" stroke="#e5e7eb" strokeWidth="1" />

        {/* Soft Neutral Light Gray Metaball Cluster */}
        <g fill="#f1f2f6">
          <rect x="40" y="130" width="90" height="44" rx="22" />
          <rect x="95" y="75" width="44" height="130" rx="22" />
          <rect x="130" y="155" width="150" height="50" rx="25" />
          <rect x="200" y="85" width="52" height="185" rx="26" />
          <rect x="155" y="245" width="110" height="46" rx="23" />
          <circle cx="170" cy="115" r="24" />
          <circle cx="290" cy="110" r="26" />
        </g>

        {/* Accent Gradient Cluster (Top) */}
        <g fill="url(#meta-grad-1)">
          <rect x="138" y="32" width="136" height="40" rx="20" />
          <rect x="176" y="16" width="40" height="90" rx="20" />
          <circle cx="268" cy="46" r="20" />
          <circle cx="136" cy="52" r="18" />
        </g>

        {/* Accent Soft Periwinkle/Lavender Cluster (Right) */}
        <g fill="url(#meta-grad-2)">
          <rect x="268" y="148" width="96" height="40" rx="20" />
          <rect x="312" y="128" width="40" height="112" rx="20" />
          <circle cx="276" cy="212" r="22" />
        </g>

        {/* Accent Small Connector Pill (Bottom Center) */}
        <g fill="url(#meta-grad-1)" fillOpacity="0.9">
          <rect x="154" y="196" width="34" height="66" rx="17" transform="rotate(-32 171 229)" />
        </g>
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="bg-white pt-10 sm:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Hero Split */}
        <div className="grid items-center gap-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Left Headline & Subtitle */}
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(24px,5.2vw,48px)] font-medium leading-[1.2] tracking-[-0.03em] text-[#131314]">
              <span className="inline-flex flex-wrap items-center gap-2">
                <span>Discover the joy of</span>
                <img
                  src={logoImg}
                  alt=""
                  aria-hidden="true"
                  className="inline-block h-7 w-7 object-contain sm:h-9 sm:w-9"
                />
              </span>
              <br />
              <span className="mt-1 inline-block rounded-2xl bg-[#e6e9ff] px-3 py-0.5 text-[#131314]">
                effortless
              </span>{' '}
              digital craft
              <br />
              built{' '}
              <span className="mt-1 inline-block rounded-2xl bg-[#e6e9ff] px-3 py-0.5 text-[#131314]">
                with{' '}
                <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text font-bold text-transparent">
                  Trevotek.
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-[#5f6368]">
              Trevotek&apos;s full-stack web, mobile, and AI engineering studio is
              ready to transform the way ambitious brands build and scale.
            </p>
          </div>

          {/* Right Geometric Metaball Graphic */}
          <div className="lg:col-span-5">
            <MetaballGraphic />
          </div>
        </div>

        {/* Bottom 4-Column Feature & Action Strip */}
        <div className="grid items-center divide-y divide-[#eceef2] border-y border-[#eceef2] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {/* Cell 1: GET STARTED Pill Button */}
          <div className="flex items-center py-7 sm:pr-6">
            <a
              href="https://leads.trevotek.com/free-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#131314] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-gradient-to-r hover:from-[#2b4eff] hover:to-[#9b2cff]"
            >
              GET STARTED
            </a>
          </div>

          {/* Cells 2-4: Feature Highlights */}
          {BOTTOM_FEATURES.map((feat) => (
            <a
              key={feat.title}
              href={feat.href}
              className="group flex items-start gap-4 py-7 transition-colors hover:bg-[#fafbfd] sm:px-6"
            >
              <div className="mt-0.5 shrink-0">{feat.icon}</div>
              <div>
                <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#131314]">
                  <span>{feat.title}</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    &gt;
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5f6368]">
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
