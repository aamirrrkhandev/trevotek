export default function CtaSection() {
  return (
    <section id="consultation" className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          style={{
            background: 'linear-gradient(135deg, #4F39F6 0%, #8B39F6 55%, #211A61 100%)',
          }}
          className="relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#00F4FE]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to grow worldwide?
            </h2>
            <p className="mt-3 text-base text-white/90 sm:text-lg">
              Book a free 30-minute consultation. No obligation.
            </p>
            <div className="mt-8">
              <a
                href="https://wa.me/923472373293"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-[#4F39F6] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#f8fafc]"
              >
                Book Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
