const PARTNERS = [
  'PrimeVault',
  'Desert Bloom',
  'Al Noor Group',
  'Emirates FinTech',
  'TheLogoCraft',
  'Gulf Prime Realty',
  'Apex Health Global',
  'Commerce Hub',
]

export default function TrustMarquee() {
  return (
    <section className="bg-[#f5f7fa] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-[#6b7487] sm:text-sm">
          Selected organizations we have engineered software for worldwide
        </p>
      </div>

      <div className="marquee-wrapper relative mt-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#f5f7fa] to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#f5f7fa] to-transparent sm:w-32"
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
                  className="cursor-default text-base font-medium tracking-[-0.01em] text-[#4b5565] transition-colors duration-150 hover:text-[#111827] sm:text-lg"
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
