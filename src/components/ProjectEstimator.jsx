export default function ProjectEstimator() {
  return (
    <section id="estimator" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#f5f7fa] p-4 sm:p-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-medium text-[#2b4eff]">
              Free audit &amp; estimate
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-4xl">
              Request a free technical audit
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4b5565]">
              Share your project scope below to receive a custom roadmap, SEO
              review, and engineering estimate.
            </p>
          </div>

          <iframe
            src="https://leads.trevotek.com/free-audit"
            scrolling="no"
            className="block h-[1080px] w-full overflow-hidden rounded-xl border-0 sm:h-[940px]"
            title="TREVOTEK Free Audit"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
