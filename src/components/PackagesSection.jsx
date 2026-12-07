const PACKAGES = [
  {
    name: 'Essential Starter',
    badge: 'Startups',
    price: '$99',
    billing: 'One-time',
    description:
      'For early-stage teams needing a fast brand identity or WordPress and HTML/CSS landing presence.',
    features: [
      '2 brand or UI design concepts',
      '3 revision rounds and source files',
      'Responsive HTML, CSS, and Bootstrap build',
      '48-hour turnaround with full IP ownership',
    ],
    featured: false,
  },
  {
    name: 'Professional Growth',
    badge: 'Most popular',
    price: '$299',
    billing: 'One-time',
    description:
      'For growing companies launching custom WordPress, Shopify, React, or Next.js web platforms.',
    features: [
      '5 concepts with unlimited revisions',
      'Custom Tailwind CSS and smooth UI motion',
      'SEO-ready architecture and social media kit',
      'All vector and production source files',
    ],
    featured: true,
  },
  {
    name: 'Complete Enterprise',
    badge: 'Full stack',
    price: '$799',
    billing: 'Starting at',
    description:
      'End-to-end brand identity, Shopify, PHP, or React web platform, and iOS/Android app roadmap.',
    features: [
      'Discovery workshop and brand guidelines',
      'Full-stack web build (PHP, React, or Next.js)',
      'E-commerce and payment gateway integration',
      'Priority support with a dedicated lead',
    ],
    featured: false,
  },
]

const ADD_ONS = [
  { label: 'Rush 24-hour delivery', price: '+30%' },
  { label: 'Extra revision round', price: '$49' },
  { label: 'Conversion copywriting', price: '$149' },
  { label: 'Priority monthly support', price: '$99/mo' },
]

export default function PackagesSection({ onOpenModal }) {
  return (
    <section id="packages" className="bg-[#f5f7fa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2b4eff]">Pricing</p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[40px]">
            Clear packages for every stage
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            Straightforward pricing for WordPress, Shopify, PHP, React,
            Next.js, and mobile builds with full IP ownership.
          </p>
        </div>

        {/* 3-Column Flat Pricing Cards (No Borders, No Shadows) */}
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col justify-between rounded-2xl p-7 ${
                pkg.featured ? 'bg-[#111827] text-white' : 'bg-white text-[#111827]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-medium">{pkg.name}</h3>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      pkg.featured
                        ? 'bg-white/12 text-white'
                        : 'bg-[#f5f7fa] text-[#4b5565]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-medium tabular-nums tracking-[-0.03em]">
                    {pkg.price}
                  </span>
                  <span
                    className={`text-xs ${
                      pkg.featured ? 'text-white/65' : 'text-[#6b7487]'
                    }`}
                  >
                    {pkg.billing}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    pkg.featured ? 'text-white/75' : 'text-[#4b5565]'
                  }`}
                >
                  {pkg.description}
                </p>

                <ul
                  className={`mt-6 space-y-3 border-t pt-6 ${
                    pkg.featured ? 'border-white/12' : 'border-[#111827]/8'
                  }`}
                >
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-sm ${
                        pkg.featured ? 'text-white/90' : 'text-[#111827]'
                      }`}
                    >
                      <svg
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          pkg.featured ? 'text-[#7c95ff]' : 'text-[#2b4eff]'
                        }`}
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8.2l3 3 6-6.2"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onOpenModal}
                className={`mt-8 h-11 w-full cursor-pointer rounded-lg text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
                  pkg.featured
                    ? 'bg-[#2b4eff] text-white hover:bg-[#1f3ed9]'
                    : 'bg-[#111827] text-white hover:bg-[#2b4eff]'
                }`}
              >
                Choose {pkg.name}
              </button>
            </div>
          ))}
        </div>

        {/* Flexible Add-Ons Strip */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADD_ONS.map((addon) => (
            <div
              key={addon.label}
              className="flex items-center justify-between rounded-xl bg-white px-5 py-3.5 text-sm"
            >
              <span className="text-[#4b5565]">{addon.label}</span>
              <span className="font-medium tabular-nums text-[#111827]">
                {addon.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
