const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Choose a scope or request a quote',
    description:
      'Pick a fixed package or submit your WordPress, Shopify, PHP, React, or mobile app requirements.',
  },
  {
    step: '02',
    title: 'Technical review within 24 hours',
    description:
      'Our solution leads review your brief and reply within 24 business hours with a clear architecture and timeline.',
  },
  {
    step: '03',
    title: 'Sprint kickoff',
    description:
      'Design and engineering begin on an agreed milestone schedule with shared repository access.',
  },
  {
    step: '04',
    title: 'QA, optimization, and launch',
    description:
      'Iterative review cycles leading into technical SEO checks, performance testing, and production release.',
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2b4eff]">Process</p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-[#111827] sm:text-[40px]">
            A structured four-step workflow
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5565] sm:text-[15px]">
            From initial brief to production launch, every Trevotek engagement
            follows clear milestones and direct communication.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#f5f7fa] p-6"
            >
              <div className="text-xs font-medium tabular-nums text-[#2b4eff]">
                {item.step}
              </div>
              <h3 className="mt-4 text-base font-medium text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5565]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
