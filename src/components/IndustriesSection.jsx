import { useState } from 'react'
import { INDUSTRY_SECTORS } from '../data/pagesData'

export default function IndustriesSection({ onOpenModal }) {
  const [activeId, setActiveId] = useState(INDUSTRY_SECTORS[0].id)
  const activeSector =
    INDUSTRY_SECTORS.find((item) => item.id === activeId) ?? INDUSTRY_SECTORS[0]

  return (
    <section id="industries" className="bg-[#f5f7fa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">Industries</p>
            <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[40px]">
              Domain-specific software engineered for regulated markets
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            Architecture, compliance, and product workflows tailored to how
            enterprise teams operate in each sector.
          </p>
        </div>

        {/* Sector Tabs */}
        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
          {INDUSTRY_SECTORS.map((sector) => {
            const isActive = sector.id === activeId
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`h-9 shrink-0 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#111827] text-white'
                    : 'bg-white text-[#4b5565] hover:bg-[#eceff4] hover:text-[#111827]'
                }`}
              >
                {sector.label}
              </button>
            )
          })}
        </div>

        {/* Active Industry Split Showcase */}
        <div className="mt-6 grid items-center gap-8 rounded-2xl bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#6b7487]">
              {activeSector.label}
            </p>
            <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#111827] sm:text-3xl">
              {activeSector.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
              {activeSector.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {activeSector.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-lg bg-[#f5f7fa] px-3.5 py-1.5 text-xs font-medium text-[#111827]"
                >
                  {cap}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-lg bg-[#2b4eff] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
              >
                Discuss a {activeSector.label.toLowerCase()} build →
              </a>
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#f5f7fa] px-5 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
              >
                Schedule discovery call
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl bg-[#f5f7fa]">
              <img
                src={activeSector.image}
                alt={activeSector.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
