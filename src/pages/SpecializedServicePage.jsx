import { SPECIALIZED_PAGES } from '../data/pagesData'

export default function SpecializedServicePage({ path, onOpenModal }) {
  const page = SPECIALIZED_PAGES[path] ?? SPECIALIZED_PAGES['/mobile-app-development']

  return (
    <div className="bg-white text-[#16233F]">
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-[#F7F9FD] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#4461A9]">
              {page.badge}
            </span>
            <h1 className="mt-5 text-[clamp(30px,4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#16233F]">
              {page.title}{' '}
              <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text text-transparent">
                {page.highlight}
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5F6E8A] sm:text-lg">
              {page.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenModal}
                className="cursor-pointer rounded-full bg-[#4461A9] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#365091]"
              >
                Book Discovery Call
              </button>
              <a
                href="https://leads.trevotek.com/free-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-[#F7F9FD] px-7 py-3.5 text-sm font-semibold text-[#16233F] hover:bg-[#E8EDF5]"
              >
                Request Proposal →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-[#F7F9FD] p-3">
              <img
                src={page.image}
                alt={page.highlight}
                className="aspect-[16/10] w-full rounded-[22px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold tracking-[-0.03em] text-[#16233F]">
            Core Capabilities
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {page.highlights.map((item) => (
              <div key={item.title} className="rounded-[24px] bg-white p-7">
                <h3 className="text-lg font-bold text-[#16233F]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6E8A]">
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
