import { SOLUTIONS_CATALOG } from '../data/solutions'

export default function SolutionsOverviewSection({ onNavigate }) {
  return (
    <section id="solutions" className="bg-[#f5f7fa] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2b4eff]">
              Integrated global solutions
            </p>
            <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[40px]">
              Six specialized practices for institutional and B2B delivery
            </h2>
          </div>

          <a
            href="/solutions/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate?.('/solutions/')
            }}
            className="text-sm font-medium text-[#2b4eff] transition-colors duration-150 hover:text-[#1f3ed9]"
          >
            View all solutions →
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS_CATALOG.map((item) => (
            <a
              key={item.slug}
              href={`/solutions/${item.slug}/`}
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.(`/solutions/${item.slug}/`)
              }}
              className="group flex flex-col justify-between rounded-2xl bg-white p-6 transition-colors duration-150 hover:bg-[#eceff4]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#6b7487]">
                  <span className="font-medium tabular-nums text-[#2b4eff]">
                    {item.number}
                  </span>
                  <span>{item.primaryKeyword}</span>
                </div>
                <h3 className="mt-4 text-xl font-medium text-[#111827]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {item.shortDesc}
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#2b4eff]">
                <span>Explore {item.name}</span>
                <span className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
