const TESTIMONIALS = [
  {
    quote: 'Our Shopify store went live in 3 weeks and sales doubled.',
    author: 'Al Noor Perfumes',
    location: 'Dubai',
  },
  {
    quote: 'Instagram and TikTok are now our biggest source of bookings.',
    author: 'Desert Bloom Café',
    location: 'Abu Dhabi',
  },
  {
    quote: 'We reached page one on Google for our key areas.',
    author: 'Gulf Prime Real Estate',
    location: 'Sharjah',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#F59E0B]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
            Client Stories
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#0B0F18] sm:text-4xl">
            What Worldwide Clients Say
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Trusted by growing businesses across Dubai, Abu Dhabi, Sharjah, and all
            7 Emirates.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-[#eef0f6] bg-[#F8FAFC] p-7"
            >
              <div>
                <div className="text-lg tracking-wider text-[#F59E0B]" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <p className="mt-4 text-base font-medium leading-relaxed text-[#0B0F18]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                <div className="text-sm font-bold text-[#0B0F18]">{item.author}</div>
                <div className="text-xs font-medium text-[#64748b]">{item.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
