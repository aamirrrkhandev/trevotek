import { useState } from 'react'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'

const PLATFORMS = [
  { id: 'facebook', name: 'Facebook', handle: '@trevotek.official' },
  { id: 'instagram', name: 'Instagram', handle: '@trevotek.hq' },
  { id: 'tiktok', name: 'TikTok', handle: '@trevotek.ai' },
  { id: 'x', name: 'X (Twitter)', handle: '@trevotek' },
]

const PLANS = [
  { id: 'starter', name: 'Starter', price: '$19/mo', posts: '60 scheduled posts per month' },
  { id: 'pro', name: 'Pro AI Agent', price: '$29/mo', posts: 'Unlimited posts, AI visuals and hashtags' },
  { id: 'agency', name: 'Agency Scale', price: '$79/mo', posts: '10 brands and team seats' },
]

export default function SocialAutomationPage() {
  const [heroEmail, setHeroEmail] = useState('')
  const [dashTab, setDashTab] = useState('composer')
  const [connected, setConnected] = useState({
    facebook: true,
    instagram: true,
    tiktok: true,
    x: false,
  })
  const [promptText, setPromptText] = useState(
    'Launch post for our new e-commerce website and mobile app development service'
  )
  const [generatedPost, setGeneratedPost] = useState({
    caption:
      'Turn store visits into repeat orders with custom Shopify, WordPress, and mobile apps engineered for fast load times.',
    hashtags: '#WebDevelopment #Shopify #MobileApps #ReactJS #DigitalGrowth #TREVOTEK',
  })
  const [scheduleDate, setScheduleDate] = useState('2026-12-05T10:00')
  const [publishStatus, setPublishStatus] = useState('')
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [cardForm, setCardForm] = useState({
    email: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  })
  const [subscribed, setSubscribed] = useState(false)

  function handleHeroStart(e) {
    e.preventDefault()
    if (heroEmail.trim()) {
      setCardForm((prev) => ({ ...prev, email: heroEmail.trim() }))
    }
    setDashTab('billing')
    document.getElementById('social-dashboard')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleAiGenerate() {
    const cleanPrompt = promptText.trim() || 'custom software and AI engineering'
    setGeneratedPost({
      caption: `Ship faster with ${cleanPrompt}. Built for clear UX, measurable conversion, and reliable performance with Trevotek.`,
      hashtags: '#DigitalAgency #AIAutomation #NextJS #Shopify #WordPress #TREVOTEK',
    })
    setPublishStatus('Draft caption, hashtags, and visual updated.')
  }

  function handleOneClickPublish() {
    const activeNames = PLATFORMS.filter((p) => connected[p.id]).map((p) => p.name)
    if (!activeNames.length) {
      setPublishStatus('Connect at least one social platform first.')
      return
    }
    setPublishStatus(`Published to ${activeNames.join(', ')}.`)
  }

  function handleSchedulePost() {
    const activeNames = PLATFORMS.filter((p) => connected[p.id]).map((p) => p.name)
    setPublishStatus(
      `Scheduled for ${scheduleDate.replace('T', ' ')} across ${activeNames.join(', ') || 'selected channels'}.`
    )
  }

  function handleSubscribe(e) {
    e.preventDefault()
    if (!cardForm.email.trim() || !cardForm.cardNumber.trim()) return
    setSubscribed(true)
  }

  return (
    <div className="bg-white text-[#111827]">
      {/* 1. HERO SECTION */}
      <section className="overflow-hidden bg-white pb-16 pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2b4eff]">Social AI Hub</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-[clamp(34px,4.8vw,56px)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
            Publish and schedule every social channel from one workspace
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4b5565] sm:text-lg">
            Publish to Facebook, Instagram, TikTok, and X in one click,
            generate post visuals and hashtags from a single prompt, and
            schedule your monthly calendar in one place.
          </p>

          <form
            onSubmit={handleHeroStart}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={heroEmail}
              onChange={(e) => setHeroEmail(e.target.value)}
              placeholder="Work email"
              className="h-11 flex-1 rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
            />
            <button
              type="submit"
              className="h-11 cursor-pointer rounded-lg bg-[#2b4eff] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
            >
              Get started
            </button>
          </form>
          <p className="mt-2.5 text-xs text-[#6b7487]">
            Connect Facebook, Instagram, and TikTok in under a minute. Cancel anytime.
          </p>

          {/* Product Preview Grid */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="grid items-center gap-4 md:grid-cols-12">
              <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
                <div className="w-full rounded-2xl bg-[#f5f7fa] p-5 text-left">
                  <svg className="h-5 w-5 text-[#2b4eff]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="mt-3 text-sm font-medium text-[#111827]">
                    1-click multi-publish
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">
                    Post simultaneously to Facebook, Instagram, and TikTok.
                  </p>
                </div>

                <div className="w-full rounded-2xl bg-[#f5f7fa] p-5 text-left">
                  <div className="text-sm font-medium text-[#111827]">
                    AI hashtag &amp; copy assistant
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">
                    Turn one brief into captions, relevant keywords, and post visuals.
                  </p>
                </div>
              </div>

              {/* Center Smartphone Feed Mockup */}
              <div className="mx-auto w-full max-w-[280px] rounded-[28px] bg-[#111827] p-3 text-left text-white md:col-span-4">
                <div className="rounded-[20px] bg-white p-4 text-[#111827]">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>Trevotek Social</span>
                    <span className="rounded-md bg-[#f5f7fa] px-2 py-0.5 text-[11px] text-[#16a34a]">
                      Active
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl bg-[#111827] p-3.5 text-white">
                    <div className="text-[11px] text-white/65">
                      3 platforms linked
                    </div>
                    <div className="mt-1 text-xs font-medium tabular-nums">
                      24 posts scheduled this month
                    </div>
                  </div>

                  <div className="mt-4 text-xs font-medium text-[#111827]">
                    Recent queue
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="rounded-lg bg-[#f5f7fa] p-2.5">
                      <div className="text-xs font-medium">Instagram + TikTok Reel</div>
                      <div className="text-[11px] text-[#6b7487]">
                        Published · #WebDev
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#f5f7fa] p-2.5">
                      <div className="text-xs font-medium">Facebook Campaign</div>
                      <div className="text-[11px] text-[#6b7487]">
                        Visual + search keywords
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 md:col-span-4 md:items-start">
                <div className="w-full rounded-2xl bg-[#f5f7fa] p-5 text-left">
                  <svg className="h-5 w-5 text-[#2b4eff]" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="3" y="4.5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3 8.5h14" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <div className="mt-3 text-sm font-medium text-[#111827]">
                    Pro monthly plan
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">
                    Connect your card once for unlimited AI drafts, visuals, and scheduling.
                  </p>
                  <div className="mt-3 text-base font-medium tabular-nums text-[#111827]">
                    $29 / month
                  </div>
                </div>

                <a
                  href="#social-dashboard"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111827] px-5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
                >
                  <span>Open dashboard →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DASHBOARD & SUBSCRIPTION SECTION */}
      <section id="social-dashboard" className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(28px,3.5vw,40px)] font-medium leading-[1.12] tracking-[-0.03em] text-[#111827]">
                Create, schedule, and publish across every social channel
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#4b5565] sm:text-base">
                Sign up, link Facebook, Instagram, and TikTok, and manage
                drafts, hashtags, visuals, and scheduling from one dashboard.
              </p>
            </div>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-2xl bg-white lg:grid-cols-12">
            {/* Sidebar */}
            <div className="bg-[#eceff4] p-5 lg:col-span-3">
              <div className="text-xs font-medium text-[#6b7487]">
                Trevotek Social Hub
              </div>
              <div className="mt-4 flex flex-col gap-1.5">
                {[
                  { id: 'composer', label: 'AI composer & publisher' },
                  { id: 'accounts', label: 'Connected accounts' },
                  { id: 'billing', label: 'Monthly subscription' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDashTab(tab.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                      dashTab === tab.id
                        ? 'bg-[#111827] text-white'
                        : 'text-[#4b5565] hover:bg-white hover:text-[#111827]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Dashboard Workspace */}
            <div className="p-6 sm:p-8 lg:col-span-9">
              {dashTab === 'composer' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-medium text-[#111827]">
                      Prompt studio &amp; scheduler
                    </h3>
                    <span className="rounded-md bg-[#f5f7fa] px-2.5 py-1 text-xs text-[#4b5565]">
                      3 channels connected
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      value={promptText}
                      onChange={(e) => setPromptText(e.target.value)}
                      placeholder="Describe the post you want to create"
                      className="h-11 flex-1 rounded-lg bg-[#f5f7fa] px-4 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                    />
                    <button
                      type="button"
                      onClick={handleAiGenerate}
                      className="h-11 cursor-pointer rounded-lg bg-[#2b4eff] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9]"
                    >
                      Generate draft
                    </button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-12">
                    <div className="space-y-3 rounded-xl bg-[#f5f7fa] p-5 md:col-span-7">
                      <div className="text-xs font-medium text-[#6b7487]">
                        Generated caption &amp; hashtags
                      </div>
                      <p className="text-sm leading-relaxed text-[#111827]">
                        {generatedPost.caption}
                      </p>
                      <p className="text-xs font-medium text-[#2b4eff]">
                        {generatedPost.hashtags}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#f5f7fa] p-3 md:col-span-5">
                      <img
                        src={serviceUiUxImg}
                        alt="Generated social post visual"
                        className="h-36 w-full rounded-lg object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOneClickPublish}
                      className="h-10 cursor-pointer rounded-lg bg-[#111827] px-5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
                    >
                      Publish to all connected
                    </button>
                    <input
                      type="datetime-local"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="h-10 rounded-lg bg-[#f5f7fa] px-3.5 text-xs text-[#111827] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSchedulePost}
                      className="h-10 cursor-pointer rounded-lg bg-[#f5f7fa] px-4 text-xs font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4]"
                    >
                      Schedule post
                    </button>
                  </div>

                  {publishStatus && (
                    <div className="rounded-lg bg-[#f5f7fa] px-4 py-3 text-xs font-medium text-[#16a34a]">
                      {publishStatus}
                    </div>
                  )}
                </div>
              )}

              {dashTab === 'accounts' && (
                <div>
                  <h3 className="text-lg font-medium text-[#111827]">
                    Connect Facebook, Instagram, TikTok &amp; X
                  </h3>
                  <p className="mt-1 text-sm text-[#4b5565]">
                    Link your social accounts once to publish or schedule from
                    your Trevotek dashboard.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {PLATFORMS.map((plat) => {
                      const isLinked = connected[plat.id]
                      return (
                        <div
                          key={plat.id}
                          className="flex items-center justify-between rounded-xl bg-[#f5f7fa] p-4"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#111827]">
                              {plat.name}
                            </div>
                            <div className="text-xs text-[#6b7487]">{plat.handle}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setConnected((prev) => ({
                                ...prev,
                                [plat.id]: !prev[plat.id],
                              }))
                            }
                            className={`h-8 cursor-pointer rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                              isLinked
                                ? 'bg-white text-[#16a34a]'
                                : 'bg-[#111827] text-white hover:bg-[#2b4eff]'
                            }`}
                          >
                            {isLinked ? 'Connected' : 'Connect'}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {dashTab === 'billing' && (
                <div>
                  <h3 className="text-lg font-medium text-[#111827]">
                    Choose a monthly plan
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`cursor-pointer rounded-xl p-4 text-left transition-colors duration-150 ${
                          selectedPlan === plan.id
                            ? 'bg-[#111827] text-white'
                            : 'bg-[#f5f7fa] text-[#111827] hover:bg-[#eceff4]'
                        }`}
                      >
                        <div className="text-sm font-medium">{plan.name}</div>
                        <div className="mt-1 text-lg font-medium tabular-nums">
                          {plan.price}
                        </div>
                        <div className="mt-1 text-xs opacity-75">{plan.posts}</div>
                      </button>
                    ))}
                  </div>

                  {subscribed ? (
                    <div className="mt-6 rounded-xl bg-[#f5f7fa] p-5 text-sm font-medium text-[#16a34a]">
                      Subscription active on the{' '}
                      {PLANS.find((p) => p.id === selectedPlan)?.name} plan for{' '}
                      {cardForm.email}.
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="mt-6 grid gap-3 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        value={cardForm.email}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="Account email"
                        className="h-11 rounded-lg bg-[#f5f7fa] px-4 text-sm outline-none placeholder:text-[#6b7487] sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.cardNumber}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, cardNumber: e.target.value }))
                        }
                        placeholder="Card number"
                        className="h-11 rounded-lg bg-[#f5f7fa] px-4 text-sm outline-none placeholder:text-[#6b7487] sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.expiry}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, expiry: e.target.value }))
                        }
                        placeholder="MM / YY"
                        className="h-11 rounded-lg bg-[#f5f7fa] px-4 text-sm outline-none placeholder:text-[#6b7487]"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.cvc}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, cvc: e.target.value }))
                        }
                        placeholder="CVC"
                        className="h-11 rounded-lg bg-[#f5f7fa] px-4 text-sm outline-none placeholder:text-[#6b7487]"
                      />
                      <button
                        type="submit"
                        className="h-11 cursor-pointer rounded-lg bg-[#2b4eff] text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1f3ed9] sm:col-span-2"
                      >
                        Activate subscription
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Supported Platforms */}
          <div className="mt-14">
            <p className="text-center text-xs text-[#6b7487]">
              Supported publishing channels
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {['Facebook', 'Instagram', 'TikTok', 'YouTube', 'LinkedIn'].map((name) => (
                <div
                  key={name}
                  className="flex h-16 items-center justify-center rounded-xl bg-white text-sm font-medium text-[#111827]"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STACKED FEATURE ROWS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-2xl bg-[#f5f7fa] p-8 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-2xl font-medium text-[#111827]">
                Cross-platform publishing in one click
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5565]">
                Connect your Facebook, Instagram, and TikTok accounts once and
                publish campaigns across every channel together.
              </p>
            </div>
            <div className="md:col-span-5">
              <img
                src={serviceWebMobileImg}
                alt="Cross-platform publishing"
                className="h-44 w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="grid items-center gap-8 rounded-2xl bg-[#f5f7fa] p-8 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src={serviceUiUxImg}
                alt="AI hashtag and image generator"
                className="h-44 w-full rounded-xl object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <h3 className="text-2xl font-medium text-[#111827]">
                Prompt-driven copy, hashtags, and visuals
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5565]">
                Enter a short brief to generate structured captions, targeted
                hashtags, and matching campaign visuals.
              </p>
            </div>
          </div>

          <div className="grid items-center gap-8 rounded-2xl bg-[#f5f7fa] p-8 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-2xl font-medium text-[#111827]">
                Content calendar &amp; predictable monthly billing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4b5565]">
                Queue weeks of posts ahead of time with straightforward monthly
                renewals and no per-post fees.
              </p>
            </div>
            <div className="rounded-xl bg-[#111827] p-6 text-white md:col-span-5">
              <div className="text-xs text-white/65">Pro plan</div>
              <div className="mt-2 text-2xl font-medium tabular-nums">
                $29.00 / month
              </div>
              <div className="mt-1.5 text-xs text-white/80">
                Unlimited drafts and scheduled posts
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUPPORT & QUOTE */}
      <section className="bg-[#f5f7fa] py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#111827]">
            Direct support when your team needs it
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Email & chat support', desc: 'Help connecting Facebook, Instagram, and TikTok channels.' },
              { title: 'Prompt library', desc: 'Structured campaign templates for product launches and updates.' },
              { title: 'Guided onboarding', desc: 'Hands-on setup for teams migrating their social calendar.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 text-left">
                <div className="text-sm font-medium text-[#111827]">{item.title}</div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b5565]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-2xl rounded-2xl bg-white p-8 text-left">
            <p className="text-base leading-relaxed text-[#111827]">
              &ldquo;Trevotek Social AI cut our weekly content scheduling from
              ten hours to fifteen minutes. One brief produces the visual,
              hashtags, and scheduled posts across Facebook, Instagram, and
              TikTok.&rdquo;
            </p>
            <div className="mt-4 text-xs font-medium text-[#6b7487]">
              Growth Lead · E-Commerce Brand
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
