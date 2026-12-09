import { useState } from 'react'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'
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
            <p className="text-sm font-medium text-[#2b4eff]">Services</p>
            <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[40px]">
              Engineering teams built around
              <br className="hidden sm:block" /> your product stack
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            From WordPress and Shopify to PHP, Java, React, and native mobile
            apps — explore each dedicated engineering practice.
          </p>
        </div>

        {/* 3-Column Flat Bento Grid (No Borders, No Shadows) */}
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {/* Column 1: Tall Card */}
          <div
            onClick={() => onNavigate?.('/services/react-development')}
            className="flex cursor-pointer flex-col justify-between rounded-2xl bg-[#f5f7fa] p-6 transition-colors duration-150 hover:bg-[#eceff4]"
          >
            <div>
              <div className="overflow-hidden rounded-xl bg-white">
                <img
                  src={serviceUiUxImg}
                  alt="React and web service development preview"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <h3 className="mt-6 text-lg font-medium leading-snug text-[#111827]">
                React &amp; Next.js Web Development
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                Fast, SEO-ready React interfaces for SaaS platforms, customer
                portals, and custom web applications.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <span className="text-xs text-[#6b7487]">React · Next.js · TypeScript</span>
              <span className="text-sm font-medium text-[#2b4eff]">
                Explore →
              </span>
            </div>
          </div>

          {/* Column 2: Two Stacked Cards */}
          <div className="flex flex-col gap-4">
            <div
              onClick={() => onNavigate?.('/services/java-development')}
              className="cursor-pointer rounded-2xl bg-[#f5f7fa] p-6 transition-colors duration-150 hover:bg-[#eceff4]"
            >
              <h3 className="text-lg font-medium leading-snug text-[#111827]">
                PHP, Laravel &amp; Java Enterprise
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                Reliable backend architectures, Spring Boot microservices, and
                dedicated engineering squads.
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-[#6b7487]">PHP 8 · Laravel · Spring Boot</span>
                <span className="text-sm font-medium text-[#2b4eff]">
                  Explore →
                </span>
              </div>
            </div>

            <div
              onClick={() => onNavigate?.('/services/shopify-development')}
              className="flex flex-1 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-[#f5f7fa] px-6 pt-6 transition-colors duration-150 hover:bg-[#eceff4]"
            >
              <div>
                <h3 className="text-lg font-medium leading-snug text-[#111827]">
                  Shopify &amp; WordPress Commerce
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  High-converting storefronts with multi-currency pricing,
                  Tabby and Tamara, and automated global shipping.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-t-xl bg-white">
                <img
                  src={serviceWebMobileImg}
                  alt="Shopify and WordPress e-commerce mockup"
                  loading="lazy"
                  decoding="async"
                  className="h-36 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Column 3: Two Stacked Cards */}
          <div className="flex flex-col gap-4">
            <div
              onClick={() => onNavigate?.('/services/mobile-app-development')}
              className="flex flex-1 cursor-pointer flex-col justify-between rounded-2xl bg-[#f5f7fa] p-6 transition-colors duration-150 hover:bg-[#eceff4]"
            >
              <div>
                <div className="overflow-hidden rounded-xl bg-white">
                  <img
                    src={serviceDesignSystemImg}
                    alt="Mobile App UI and UX design showcase"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <h3 className="mt-6 text-lg font-medium leading-snug text-[#111827]">
                  Mobile Apps &amp; Product Design
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  Native iOS, Android, and Flutter apps built with consistent
                  design systems.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-[#6b7487]">iOS · Android · Flutter</span>
                <span className="text-sm font-medium text-[#2b4eff]">
                  Explore →
                </span>
              </div>
            </div>

            <div
              id="seo-growth"
              onClick={() => onNavigate?.('/services/wordpress-development')}
              className="cursor-pointer rounded-2xl bg-[#f5f7fa] p-6 transition-colors duration-150 hover:bg-[#eceff4]"
            >
              <h3 className="text-lg font-medium leading-snug text-[#111827]">
                WordPress &amp; Technical SEO
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                Custom WordPress blocks, WooCommerce stores, and Core Web
                Vitals optimization built to rank.
              </p>
            </div>
          </div>
        </div>

        {/* Searchable Core Stack Directory */}
        <div className="mt-12 rounded-2xl bg-[#f5f7fa] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-medium text-[#111827]">
                All core services
              </h3>
              <p className="mt-1 text-sm text-[#4b5565]">
                Filter by platform or stack to view deliverables, FAQs, and timelines.
              </p>
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services"
              className="h-10 w-full rounded-lg bg-white px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487] sm:w-72"
            />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => onNavigate?.(`/services/${service.slug}`)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl bg-white p-5 text-left transition-colors duration-150 hover:bg-[#eceff4]"
              >
                <div>
                  <span className="text-xs text-[#6b7487]">
                    {service.badge}
                  </span>
                  <div className="mt-1 text-base font-medium text-[#111827]">
                    {service.name}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4b5565]">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#2b4eff]">
                  <span>View service details</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">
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
