const SERVICES = [
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Fast, bilingual (English & Arabic) business websites built for worldwide customers.',
    iconBg: 'bg-[#4F39F6]/10 text-[#4F39F6]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M3.5 9.5h17M3.5 14.5h17M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9s1.3-6.5 3.8-9z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    id: 'shopify-wordpress',
    title: 'Shopify & WordPress',
    description:
      'E-commerce stores with multi-currency pricing, Tabby/Tamara, COD and worldwide shipping.',
    iconBg: 'bg-[#10B981]/10 text-[#10B981]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 7h12l1 13H5L6 7z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9 7V6a3 3 0 016 0v1"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    description:
      'iOS & Android apps for bookings, delivery, loyalty and services.',
    iconBg: 'bg-[#8B39F6]/10 text-[#8B39F6]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'seo-system',
    title: 'SEO Management System',
    description:
      'Our own proprietary SEO platform — rankings, audits, backlinks and monthly reports.',
    iconBg: 'bg-[#F59E0B]/12 text-[#F59E0B]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    description:
      'Facebook, Instagram, TikTok & X — content creation, scheduling and analytics.',
    iconBg: 'bg-[#0EA5E9]/10 text-[#0EA5E9]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="18" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
]

export default function ServicesGrid() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#4F39F6]/8 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#4F39F6]">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#0B0F18] sm:text-4xl">
            Everything Your Business Needs
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Full-service digital solutions tailored for ambitious brands
            worldwide.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="group rounded-2xl border border-[#eef0f6] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#4F39F6]/30"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.iconBg}`}
              >
                {service.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#0B0F18]">
                {service.title}
              </h3>

              <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
                {service.description}
              </p>
            </div>
          ))}

          {/* 6th Action Banner Card */}
          <a
            href="#packages"
            style={{
              background: 'linear-gradient(135deg, #4F39F6 0%, #211A61 100%)',
            }}
            className="group flex flex-col justify-between rounded-2xl p-7 text-white transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#00F4FE]">
                Full Suite
              </span>
              <h3 className="mt-4 text-2xl font-extrabold leading-snug">
                Explore tailored packages for your worldwide growth.
              </h3>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-base font-bold text-[#00F4FE] transition-transform group-hover:translate-x-1">
              <span>All services →</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
