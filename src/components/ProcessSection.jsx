const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Pick a Plan or Request a Quote',
    description:
      'Select a transparent TREVOTEK package or submit your WordPress, Shopify, PHP, React, or Mobile App brief.',
  },
  {
    step: '02',
    title: 'Consultation Within 24 Hours',
    description:
      'Our solution leads review your brief and respond within 24 business hours with a clear scope and roadmap.',
  },
  {
    step: '03',
    title: 'Project Kickoff',
    description:
      'Engineering and UI/UX kick off immediately on an agreed timeline, milestone plan, and tech stack.',
  },
  {
    step: '04',
    title: 'Design, Refinement & Launch',
    description:
      'Iterative design and development rounds leading smoothly into SEO optimization, testing, and live launch.',
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#f5f6f8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-[42px]">
            Simple, Fast{' '}
            <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text text-transparent">
              4-Step Workflow
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5f6368] sm:text-base">
            From your initial brief to final launch, every TREVOTEK project
            follows a structured, predictable process.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl bg-[#f7f8fa] p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] bg-clip-text text-base font-extrabold text-transparent">
                {item.step}
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#131314]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
