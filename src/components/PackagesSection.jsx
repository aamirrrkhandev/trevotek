const PACKAGES = [
  {
    name: 'Essential Starter',
    badge: 'Startups',
    price: '$99',
    billing: 'One-time',
    description:
      'Ideal for early-stage startups needing a fast brand identity or WordPress / HTML & CSS landing presence.',
    features: [
      '2 Unique Brand / UI Concepts',
      '3 Revision Rounds & Source Files',
      'Responsive HTML, CSS & Bootstrap Ready',
      '48-Hour Turnaround & Full Ownership',
    ],
    featured: false,
  },
  {
    name: 'Professional Growth',
    badge: 'Most Popular',
    price: '$299',
    billing: 'One-time',
    description:
      'Built for growing brands launching custom WordPress, Shopify, React, or Next.js digital experiences.',
    features: [
      '5 Unique Concepts & Unlimited Revisions',
      'Custom Tailwind CSS & Slow-Motion UI',
      'SEO-Ready Structure & Social Media Kit',
      'All Vector & Production Source Files',
    ],
    featured: true,
  },
  {
    name: 'Complete Enterprise',
    badge: 'Full Stack',
    price: '$799',
    billing: 'Starting at',
    description:
      'End-to-end brand identity, Shopify / PHP / React web platform, and Android & iOS mobile app roadmap.',
    features: [
      'Discovery Workshop & 30+ Page Brand Guide',
      'Full-Stack Web (PHP / React / Next.js)',
      'E-Commerce & Payment Gateway Setup',
      'Priority Support & Dedicated Engineering Lead',
    ],
    featured: false,
  },
]

const ADD_ONS = [
  { label: 'Rush 24-Hour Delivery', price: '+30%' },
  { label: 'Extra Revision Round', price: '$49' },
  { label: 'Conversion Copywriting', price: '$149' },
  { label: 'Priority Monthly Support', price: '$99/mo' },
]

export default function PackagesSection({ onOpenModal }) {
  return (
    <section id="packages" className="bg-[#f7f8fa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
            Transparent Packages
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-[42px]">
            Packages Built for{' '}
            <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text text-transparent">
              Every Stage
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5f6368] sm:text-base">
            Clear, transparent pricing for WordPress, Shopify, PHP, React,
            Next.js, and Mobile App brands with full IP ownership.
          </p>
        </div>

        {/* 3-Column Flat Pricing Cards (No Borders, No Shadows) */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? 'bg-gradient-to-br from-[#f0f3ff] via-white to-[#f5f0ff]'
                  : 'bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#131314]">{pkg.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      pkg.featured
                        ? 'bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] text-white'
                        : 'bg-[#f5f6f8] text-[#444746]'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-[#131314]">
                    {pkg.price}
                  </span>
                  <span className="text-xs font-medium text-[#5f6368]">
                    {pkg.billing}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#5f6368]">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#f0f1f4] pt-6">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#1f1f1f]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] text-[10px] text-white">
                        ✓
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onOpenModal}
                className={`mt-8 w-full cursor-pointer rounded-full py-3 text-sm font-semibold transition-opacity hover:opacity-95 ${
                  pkg.featured
                    ? 'bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] text-white'
                    : 'bg-[#131314] text-white'
                }`}
              >
                Pick {pkg.name}
              </button>
            </div>
          ))}
        </div>

        {/* Flexible Add-Ons Strip */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ADD_ONS.map((addon) => (
            <div
              key={addon.label}
              className="flex items-center justify-between rounded-2xl bg-white px-5 py-3.5 text-sm"
            >
              <span className="font-medium text-[#444746]">{addon.label}</span>
              <span className="font-bold text-[#6d28d9]">{addon.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
