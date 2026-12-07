import { SOLUTIONS_CATALOG } from '../../data/solutions'

export default function SolutionsOverviewPage({ onNavigate, onOpenModal }) {
  return (
    <div className="bg-white text-[#111827]">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">
            Global Solutions Provider
          </p>
          <h1 className="mt-3 max-w-3xl text-[clamp(34px,4.5vw,56px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
            Integrated solutions for corporate, government, and institutional projects
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4b5565] sm:text-lg">
            Trevotek connects healthcare, education, digital technology,
            engineering, global procurement, and project implementation under
            one coordinated delivery framework.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_CATALOG.map((item) => (
              <a
                key={item.slug}
                href={`/solutions/${item.slug}/`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate?.(`/solutions/${item.slug}/`)
                }}
                className="group flex flex-col justify-between rounded-2xl bg-[#f5f7fa] p-6 transition-colors duration-150 hover:bg-[#eceff4]"
              >
                <div>
                  <div className="overflow-hidden rounded-xl bg-white">
                    <img
                      src={item.hero.image}
                      alt={item.hero.imageAlt}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="mt-5 text-xs font-medium tabular-nums text-[#2b4eff]">
                    {item.number} · {item.primaryKeyword}
                  </div>
                  <h2 className="mt-1.5 text-xl font-medium text-[#111827]">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                    {item.shortDesc}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#2b4eff]">
                  <span>View solution page</span>
                  <span className="transition-transform duration-150 group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-16 rounded-2xl bg-[#111827] p-8 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
                  Planning a multi-disciplinary institutional initiative?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Share your scope, procurement requirements, or technical
                  roadmap to discuss an integrated delivery approach.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://leads.trevotek.com/free-audit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                >
                  Request a consultation →
                </a>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="h-11 cursor-pointer rounded-lg bg-white/10 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/18"
                >
                  Schedule call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
