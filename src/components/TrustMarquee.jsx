const PARTNERS = [
  'PRIMEVAULT GCC',
  'DESERT BLOOM',
  'AL NOOR GROUP',
  'EMIRATES FINTECH',
  'THELOGOCRAFT',
  'GULF PRIME REALTY',
  'DUBAI COMMERCE',
  'APEX HEALTH GLOBAL',
]

export default function TrustMarquee() {
  return (
    <section className="bg-[#fafbfd] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5f6368] sm:text-xs">
          TRUSTED BY 150+ FAST-GROWING ENTERPRISES &amp; VC-BACKED DISRUPTORS WORLDWIDE
        </p>
      </div>

      <div className="marquee-wrapper relative mt-7 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#fafbfd] to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#fafbfd] to-transparent sm:w-32"
        />

        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            >
              {PARTNERS.map((brand) => (
                <span
                  key={`${loopIndex}-${brand}`}
                  className="cursor-default text-base font-extrabold tracking-[0.12em] text-[#131314] opacity-55 transition duration-300 hover:opacity-100 sm:text-lg"
                >
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
