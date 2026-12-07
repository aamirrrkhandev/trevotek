import { SPECIALIZED_PAGES } from '../data/pagesData'

export default function SpecializedServicePage({ path, onOpenModal }) {
  const page = SPECIALIZED_PAGES[path] ?? SPECIALIZED_PAGES['/mobile-app-development']

  return (
    <div className="bg-white text-[#111827]">
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#2b4eff]">{page.badge}</p>
            <h1 className="mt-3 text-[clamp(32px,4.2vw,52px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
              {page.title} {page.highlight}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4b5565] sm:text-lg">
              {page.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenModal}
                className="h-12 cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
              >
                Book discovery call
              </button>
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-lg bg-[#f5f7fa] px-6 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
              >
                Request proposal →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#f5f7fa] p-3">
              <img
                src={page.image}
                alt={page.highlight}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Capabilities</p>
          <h2 className="mt-2 text-[clamp(26px,3vw,38px)] font-medium tracking-[-0.03em] text-[#111827]">
            Core engineering deliverables
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {page.highlights.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-7">
                <h3 className="text-lg font-medium text-[#111827]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
