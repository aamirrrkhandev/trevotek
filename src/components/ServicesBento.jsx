import { useState } from 'react'
import serviceDesignSystemImg from '../assets/service-design-system.jpg'
import serviceUiUxImg from '../assets/service-uiux.jpg'
import serviceWebMobileImg from '../assets/service-web-mobile.jpg'
import { SERVICES_CATALOG } from '../data/servicesData'

export default function ServicesBento({ onNavigate }) {
  const [query, setQuery] = useState('')

  const filteredServices = SERVICES_CATALOG.filter(
    (s) =>
      s.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.trim().toLowerCase()) ||
      s.badge.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Split Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f8] px-3.5 py-1.5 text-xs font-medium text-[#444746]">
              <svg className="h-3.5 w-3.5 text-[#6d28d9]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2.5 5.5h11M2.5 10.5h7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Our services</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[#131314] sm:text-[42px]">
              Professional Services That
              <br className="hidden sm:block" /> Showcase Our Expertise.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#5f6368] sm:text-[15px]">
            From WordPress and Shopify to PHP, Java, React, and Mobile Apps —
            explore each dedicated service page.
          </p>
        </div>

        {/* 3-Column Flat Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Column 1: Tall Card */}
          <div
            onClick={() => onNavigate?.('/services/react-development')}
            className="flex cursor-pointer flex-col justify-between rounded-3xl bg-[#f7f8fa] p-6 transition-colors duration-200 hover:bg-[#f1f3f8]"
          >
            <div>
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src={serviceUiUxImg}
                  alt="React and web service development preview"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <h3 className="mt-6 text-lg font-semibold leading-snug text-[#131314]">
                React &amp; Next.js Web Development
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5f6368]">
                We develop fast, SEO-ready React interfaces for SaaS platforms,
                enterprise portals, and custom web apps.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  title="Framer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#131314] text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4 2h16v7h-8L4 2zm0 7h8l8 7H4V9zm0 7h8v6l-8-6z" />
                  </svg>
                </span>
                <span
                  title="JavaScript"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7DF1E] text-[#131314]"
                >
                  <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M11.4 16.9c0 1.9-1.1 2.8-2.7 2.8-1.5 0-2.3-.8-2.8-1.7l1.5-.9c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2V10h1.8v6.9zm3.4 2.8c-1.7 0-2.8-.8-3.4-1.9l1.5-.9c.4.6.9 1.1 1.9 1.1.8 0 1.3-.4 1.3-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.9 1.6l-1.5 1c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.7.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.8-3.4 2.8z" />
                  </svg>
                </span>
              </div>
              <span className="text-xs font-semibold text-[#6d28d9]">
                Explore Page →
              </span>
            </div>
          </div>

          {/* Column 2: Two Stacked Pastel Cards */}
          <div className="flex flex-col gap-5">
            <div
              onClick={() => onNavigate?.('/services/java-development')}
              className="cursor-pointer rounded-3xl bg-[#f1efff] p-6 transition-colors duration-200 hover:bg-[#ebe8ff]"
            >
              <h3 className="text-lg font-semibold leading-snug text-[#131314]">
                PHP, Laravel &amp; Java Enterprise Teams
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5f6368]">
                Mission-critical backend architectures, Spring Boot microservices,
                and dedicated engineering squads.
              </p>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex -space-x-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE68A] text-xs font-bold text-[#92400E] ring-2 ring-[#f1efff]">
                    PHP
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#BAE6FD] text-xs font-bold text-[#075985] ring-2 ring-[#f1efff]">
                    JV
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDD6FE] text-xs font-bold text-[#5B21B6] ring-2 ring-[#f1efff]">
                    API
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#6d28d9]">
                  Explore Page →
                </span>
              </div>
            </div>

            <div
              onClick={() => onNavigate?.('/services/shopify-development')}
              className="flex flex-1 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#e8f5ff] px-6 pt-6 transition-colors duration-200 hover:bg-[#dff1ff]"
            >
              <div>
                <h3 className="text-lg font-semibold leading-snug text-[#131314]">
                  Shopify &amp; WordPress E-Commerce
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5f6368]">
                  High-converting storefronts with multi-currency pricing, Tabby/Tamara, and
                  automated worldwide courier dispatch.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-t-2xl bg-[#131314] p-1.5 pb-0">
                <img
                  src={serviceWebMobileImg}
                  alt="Shopify and WordPress e-commerce mockup"
                  className="h-36 w-full rounded-t-xl object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Column 3: Two Stacked Light Gray Cards */}
          <div className="flex flex-col gap-5">
            <div
              onClick={() => onNavigate?.('/services/mobile-app-development')}
              className="flex flex-1 cursor-pointer flex-col justify-between rounded-3xl bg-[#f7f8fa] p-6 transition-colors duration-200 hover:bg-[#f1f3f8]"
            >
              <div>
                <div className="overflow-hidden rounded-2xl bg-white">
                  <img
                    src={serviceDesignSystemImg}
                    alt="Mobile App UI and UX design showcase"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold leading-snug text-[#131314]">
                  Mobile Apps &amp; UX/UI Design
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5f6368]">
                  Native iOS, Android, and Flutter apps crafted with scalable
                  design systems.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    title="Figma"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#131314]"
                  >
                    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M8.5 3.5A2.75 2.75 0 008.5 9h3.5V3.5H8.5z" fill="#F24E1E" />
                      <path d="M12 3.5V9h3.5a2.75 2.75 0 000-5.5H12z" fill="#FF7262" />
                      <path d="M8.5 9a2.75 2.75 0 000 5.5H12V9H8.5z" fill="#A259FF" />
                      <path d="M12 11.75A2.75 2.75 0 1117.5 11.75 2.75 2.75 0 0112 11.75z" fill="#1ABCFE" />
                      <path d="M8.5 14.5a2.75 2.75 0 102.75 2.75V14.5H8.5z" fill="#0ACF83" />
                    </svg>
                  </span>
                  <span
                    title="Framer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#131314] text-white"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4 2h16v7h-8L4 2zm0 7h8l8 7H4V9zm0 7h8v6l-8-6z" />
                    </svg>
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#6d28d9]">
                  Explore Page →
                </span>
              </div>
            </div>

            <div
              id="seo-growth"
              onClick={() => onNavigate?.('/services/wordpress-development')}
              className="cursor-pointer rounded-3xl bg-[#f7f8fa] p-6 transition-colors duration-200 hover:bg-[#f1f3f8]"
            >
              <h3 className="text-lg font-semibold leading-snug text-[#131314]">
                WordPress &amp; SEO Growth Systems
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
                Custom WordPress blocks, WooCommerce, and technical SEO built to
                rank and convert.
              </p>
            </div>
          </div>
        </div>

        {/* Searchable Core Stack Directory (WordPress, Shopify, PHP, Java, React, Mobile) */}
        <div className="mt-14 rounded-3xl bg-[#f7f8fa] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-[#131314]">
                Explore All Core Services
              </h3>
              <p className="mt-1 text-sm text-[#5f6368]">
                Search and open any 8-section service page with FAQs, tech stack,
                and instant proposal form.
              </p>
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search WordPress, Shopify, PHP, Java, React..."
              className="w-full rounded-full bg-white px-5 py-2.5 text-sm text-[#131314] outline-none placeholder:text-[#9ca3af] sm:w-80"
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => onNavigate?.(`/services/${service.slug}`)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl bg-white p-5 text-left transition-colors hover:bg-[#f4f6ff]"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6d28d9]">
                    {service.badge}
                  </span>
                  <div className="mt-1.5 text-base font-bold text-[#131314]">
                    {service.name}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5f6368]">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2b4eff]">
                  <span>View Full Service Page</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
