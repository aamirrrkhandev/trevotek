export default function ProjectEstimator() {
  return (
    <section id="estimator" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#f7f8fa] p-5 sm:p-10">
          <div className="mb-8 text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
              Free Audit &amp; Project Estimate
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
              Get Your Free Audit
            </h2>
            <p className="mt-2 text-sm text-[#5f6368]">
              Share your project details below for a custom roadmap, SEO audit,
              and proposal.
            </p>
          </div>

          <iframe
            src="https://leads.trevotek.com/free-audit"
            width="100%"
            height="680"
            style={{ border: 0, borderRadius: '12px' }}
            title="TREVOTEK Free Audit"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
