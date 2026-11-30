import { useState } from 'react'
import serviceUiUxImg from '../assets/service-uiux.jpg'
import serviceWebMobileImg from '../assets/service-web-mobile.jpg'

const PLATFORMS = [
  { id: 'facebook', name: 'Facebook', handle: '@trevotek.official', color: '#1877F2' },
  { id: 'instagram', name: 'Instagram', handle: '@trevotek.hq', color: '#E4405F' },
  { id: 'tiktok', name: 'TikTok', handle: '@trevotek.ai', color: '#131314' },
  { id: 'x', name: 'X (Twitter)', handle: '@trevotek', color: '#0F172A' },
]

const PLANS = [
  { id: 'starter', name: 'Starter', price: '$19/mo', posts: '60 scheduled posts/mo' },
  { id: 'pro', name: 'Pro AI Agent', price: '$29/mo', posts: 'Unlimited posts + AI Image & Hashtags' },
  { id: 'agency', name: 'Agency Scale', price: '$79/mo', posts: '10 brands + Team seats' },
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
    'Launch post for our new e-commerce website & mobile app development service'
  )
  const [generatedPost, setGeneratedPost] = useState({
    caption:
      'Turn visitors into loyal buyers with custom Shopify, WordPress & Mobile Apps built for sub-second speed. Ready to scale your brand worldwide?',
    hashtags: '#WebDevelopment #ShopifyExperts #MobileAppDesign #ReactJS #DigitalGrowth #TREVOTEK',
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
    const cleanPrompt = promptText.trim() || 'custom software & AI growth'
    setGeneratedPost({
      caption: `Unlock faster growth with ${cleanPrompt}. Designed for high conversion, clean UX, and global performance with TREVOTEK AI.`,
      hashtags: '#TrendingNow #DigitalAgency #AIAutomation #NextJS #Shopify #WordPress #TREVOTEK',
    })
    setPublishStatus('AI Agent generated high-ranking caption, hashtags & visual.')
  }

  function handleOneClickPublish() {
    const activeNames = PLATFORMS.filter((p) => connected[p.id]).map((p) => p.name)
    if (!activeNames.length) {
      setPublishStatus('Please connect at least one platform first.')
      return
    }
    setPublishStatus(`Published in 1 click to ${activeNames.join(', ')}!`)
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
    <div className="bg-white text-[#16233F]">
      {/* 1. HERO SECTION (Matching Image 1 Design) */}
      <section className="overflow-hidden bg-white pb-10 pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mx-auto max-w-4xl text-[clamp(32px,5vw,58px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#131314]">
            The Future of Social{' '}
            <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text text-transparent">
              Subscriptions
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5f6368] sm:text-lg">
            Publish to Facebook, Instagram, TikTok &amp; X in <strong>1 click</strong>,
            generate AI images &amp; ranking hashtags from a single prompt, and
            schedule your entire month from one dashboard.
          </p>

          {/* Centered Email Capture + Get Started */}
          <form
            onSubmit={handleHeroStart}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={heroEmail}
              onChange={(e) => setHeroEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 rounded-xl bg-[#f5f6f8] px-4 py-3.5 text-sm text-[#131314] outline-none placeholder:text-[#80868b]"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#131314] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gradient-to-r hover:from-[#2b4eff] hover:to-[#9b2cff]"
            >
              Get Started
            </button>
          </form>
          <p className="mt-2.5 text-xs text-[#80868b]">
            *Connect Facebook, Instagram &amp; TikTok in 60 seconds · Cancel anytime.
          </p>

          {/* Centered Phone Mockup + Floating Pastel Cards (Matching Image 1) */}
          <div className="relative mx-auto mt-12 max-w-4xl pb-4 pt-4">
            <div className="grid items-center gap-6 md:grid-cols-12">
              {/* Left Floating Pastel Cards */}
              <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
                <div className="w-full max-w-[230px] rounded-2xl bg-[#6DD5FA]/35 p-5 text-left">
                  <div className="text-lg">✨</div>
                  <div className="mt-2 text-sm font-bold text-[#131314]">
                    1-Click Multi-Publish
                  </div>
                  <p className="mt-1 text-xs text-[#444746]">
                    Post simultaneously to Facebook, Instagram &amp; TikTok.
                  </p>
                </div>

                <div className="w-full max-w-[230px] rounded-2xl bg-[#FEF08A]/70 p-5 text-left">
                  <div className="text-xs font-bold text-[#131314]">
                    AI Hashtag &amp; SEO Agent
                  </div>
                  <p className="mt-1 text-[11px] text-[#444746]">
                    Prompt → Viral copy, ranking keywords &amp; AI images.
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-[#131314] px-3 py-1 text-[10px] font-semibold text-white">
                    Auto-Ranking
                  </span>
                </div>
              </div>

              {/* Center Smartphone Feed Mockup */}
              <div className="mx-auto w-full max-w-[280px] rounded-[34px] bg-[#131314] p-3 text-left text-white md:col-span-4">
                <div className="rounded-[26px] bg-white p-4 text-[#131314]">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>TREVOTEK AI</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
                      Live
                    </span>
                  </div>

                  <div className="mt-3 rounded-2xl bg-[#131314] p-3.5 text-white">
                    <div className="text-[11px] text-slate-300">
                      AI Agent Ready · 3 Platforms Linked
                    </div>
                    <div className="mt-1 text-xs font-semibold">
                      Scheduled 24 posts this month
                    </div>
                  </div>

                  <div className="mt-4 text-xs font-bold text-[#131314]">
                    Latest Feed
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="rounded-xl bg-[#f7f8fa] p-2.5">
                      <div className="text-[11px] font-bold">Instagram + TikTok Reel</div>
                      <div className="text-[10px] text-[#5f6368]">
                        Published via 1-Click · #WebDev
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#f7f8fa] p-2.5">
                      <div className="text-[11px] font-bold">Facebook Campaign</div>
                      <div className="text-[10px] text-[#5f6368]">
                        AI Image + Trending Keywords
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Floating Pastel Card */}
              <div className="flex flex-col gap-4 md:col-span-4 md:items-start">
                <div className="w-full max-w-[235px] rounded-2xl bg-[#F5D0FE]/55 p-5 text-left">
                  <div className="text-sm font-bold text-[#131314]">
                    ⚡ Pro Monthly Pack
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#444746]">
                    Connect your card once for unlimited AI posts, images &amp;
                    scheduling.
                  </p>
                  <div className="mt-3 text-sm font-extrabold text-[#131314]">
                    $29 / month
                  </div>
                </div>

                <a
                  href="#social-dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f8] px-5 py-2.5 text-xs font-bold text-[#131314] hover:bg-[#e5e7eb]"
                >
                  <span>Open Dashboard →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DASHBOARD & SUBSCRIPTION SECTION (Matching Image 2) */}
      <section id="social-dashboard" className="bg-[#f4f8fd] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(28px,3.5vw,44px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#131314]">
                Create, schedule, and publish across every social channel.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#5f6368] sm:text-base">
                Sign up, connect your card for a monthly subscription, link
                Facebook, Instagram &amp; TikTok, and let our AI Agent handle
                prompts, ranking hashtags, visuals, and scheduling.
              </p>
            </div>
          </div>

          {/* Interactive SaaS Dashboard Frame */}
          <div className="mt-10 grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-12">
            {/* Sidebar */}
            <div className="bg-[#f8fafc] p-5 lg:col-span-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#80868b]">
                TREVOTEK Social Hub
              </div>
              <div className="mt-4 flex flex-col gap-1.5">
                {[
                  { id: 'composer', label: 'AI Agent & 1-Click Post' },
                  { id: 'accounts', label: 'Connect Social Accounts' },
                  { id: 'billing', label: 'Monthly Card Subscription' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDashTab(tab.id)}
                    className={`cursor-pointer rounded-xl px-4 py-3 text-left text-xs font-semibold transition-colors sm:text-sm ${
                      dashTab === tab.id
                        ? 'bg-[#131314] text-white'
                        : 'text-[#444746] hover:bg-white'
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
                    <h3 className="text-lg font-bold text-[#131314]">
                      AI Agent Prompt Studio &amp; Scheduler
                    </h3>
                    <span className="rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-semibold text-[#2b4eff]">
                      1-Click Multi-Publish Ready
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      value={promptText}
                      onChange={(e) => setPromptText(e.target.value)}
                      placeholder="Enter your post prompt..."
                      className="flex-1 rounded-xl bg-[#f7f8fa] px-4 py-3 text-sm text-[#131314] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAiGenerate}
                      className="cursor-pointer rounded-xl bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] px-5 py-3 text-xs font-semibold text-white"
                    >
                      Generate AI Post &amp; Hashtags
                    </button>
                  </div>

                  <div className="grid gap-5 md:grid-cols-12">
                    <div className="space-y-3 rounded-2xl bg-[#f7f8fa] p-5 md:col-span-7">
                      <div className="text-xs font-bold uppercase text-[#5f6368]">
                        Generated Caption &amp; Ranking Hashtags
                      </div>
                      <p className="text-sm text-[#131314]">{generatedPost.caption}</p>
                      <p className="text-xs font-semibold text-[#6d28d9]">
                        {generatedPost.hashtags}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#f7f8fa] p-3 md:col-span-5">
                      <img
                        src={serviceUiUxImg}
                        alt="AI generated social post visual"
                        className="h-36 w-full rounded-xl object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleOneClickPublish}
                      className="cursor-pointer rounded-full bg-[#131314] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#2b2b2e]"
                    >
                      Publish in 1 Click to All
                    </button>
                    <input
                      type="datetime-local"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="rounded-full bg-[#f7f8fa] px-4 py-2 text-xs text-[#131314] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSchedulePost}
                      className="cursor-pointer rounded-full bg-[#eef2ff] px-5 py-2.5 text-xs font-semibold text-[#2b4eff]"
                    >
                      Schedule Post
                    </button>
                  </div>

                  {publishStatus && (
                    <div className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#047857]">
                      {publishStatus}
                    </div>
                  )}
                </div>
              )}

              {dashTab === 'accounts' && (
                <div>
                  <h3 className="text-lg font-bold text-[#131314]">
                    Connect Facebook, Instagram, TikTok &amp; X
                  </h3>
                  <p className="mt-1 text-sm text-[#5f6368]">
                    Link your social channels once to publish or schedule from
                    your TREVOTEK dashboard.
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {PLATFORMS.map((plat) => {
                      const isLinked = connected[plat.id]
                      return (
                        <div
                          key={plat.id}
                          className="flex items-center justify-between rounded-2xl bg-[#f7f8fa] p-4"
                        >
                          <div>
                            <div className="text-sm font-bold text-[#131314]">
                              {plat.name}
                            </div>
                            <div className="text-xs text-[#5f6368]">{plat.handle}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setConnected((prev) => ({
                                ...prev,
                                [plat.id]: !prev[plat.id],
                              }))
                            }
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                              isLinked
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-[#131314] text-white'
                            }`}
                          >
                            {isLinked ? 'Connected ✓' : 'Connect'}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {dashTab === 'billing' && (
                <div>
                  <h3 className="text-lg font-bold text-[#131314]">
                    Sign Up &amp; Connect Card for Monthly Subscription
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`cursor-pointer rounded-2xl p-4 text-left transition-colors ${
                          selectedPlan === plan.id
                            ? 'bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] text-white'
                            : 'bg-[#f7f8fa] text-[#131314]'
                        }`}
                      >
                        <div className="text-sm font-bold">{plan.name}</div>
                        <div className="mt-1 text-lg font-extrabold">{plan.price}</div>
                        <div className="mt-1 text-[11px] opacity-85">{plan.posts}</div>
                      </button>
                    ))}
                  </div>

                  {subscribed ? (
                    <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-sm font-semibold text-[#047857]">
                      Subscription active on the{' '}
                      {PLANS.find((p) => p.id === selectedPlan)?.name} plan! Your
                      dashboard access is unlocked for {cardForm.email}.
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
                        placeholder="Account Email *"
                        className="rounded-xl bg-[#f7f8fa] px-4 py-3 text-sm outline-none sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.cardNumber}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, cardNumber: e.target.value }))
                        }
                        placeholder="Card Number (e.g. 4242 •••• •••• 4242) *"
                        className="rounded-xl bg-[#f7f8fa] px-4 py-3 text-sm outline-none sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.expiry}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, expiry: e.target.value }))
                        }
                        placeholder="MM / YY"
                        className="rounded-xl bg-[#f7f8fa] px-4 py-3 text-sm outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={cardForm.cvc}
                        onChange={(e) =>
                          setCardForm((p) => ({ ...p, cvc: e.target.value }))
                        }
                        placeholder="CVC"
                        className="rounded-xl bg-[#f7f8fa] px-4 py-3 text-sm outline-none"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[#131314] py-3 text-sm font-semibold text-white hover:bg-[#2b2b2e] sm:col-span-2"
                      >
                        Activate Monthly Subscription &amp; Access Dashboard
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Trusted Pastel Integration Tiles (Matching Image 2) */}
          <div className="mt-14">
            <p className="text-center text-xs font-semibold text-[#5f6368]">
              Supported social platforms &amp; AI publishing channels
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-5">
              {[
                { name: 'Facebook', bg: 'bg-[#EEF2FF]' },
                { name: 'Instagram', bg: 'bg-[#FCE7F3]' },
                { name: 'TikTok', bg: 'bg-[#ECFEFF]' },
                { name: 'YouTube', bg: 'bg-[#FEF2F2]' },
                { name: 'LinkedIn', bg: 'bg-[#F0FDF4]' },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`flex h-20 items-center justify-center rounded-2xl text-sm font-bold text-[#131314] ${item.bg}`}
                >
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STACKED PASTEL FEATURE ROWS (Matching Image 2 Right Column) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl bg-[#eefcf5] p-8 sm:p-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-2xl font-bold text-[#131314]">
                1-Click Cross-Platform Publishing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#444746]">
                Connect your Facebook, Instagram, and TikTok accounts inside
                your dashboard and publish campaigns everywhere in one click.
              </p>
            </div>
            <div className="md:col-span-5">
              <img
                src={serviceWebMobileImg}
                alt="1-Click Cross-Platform Publishing"
                className="h-44 w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="grid items-center gap-8 rounded-3xl bg-[#f6f0ff] p-8 sm:p-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <img
                src={serviceUiUxImg}
                alt="AI Agent Hashtag and Image Generator"
                className="h-44 w-full rounded-2xl object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <h3 className="text-2xl font-bold text-[#131314]">
                AI Agent: Ranking Hashtags &amp; Custom Images
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#444746]">
                Enter a single prompt — our AI Agent writes SEO-optimized copy,
                picks trending ranking hashtags, and generates studio-grade
                post visuals.
              </p>
            </div>
          </div>

          <div className="grid items-center gap-8 rounded-3xl bg-[#fdf7ed] p-8 sm:p-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-2xl font-bold text-[#131314]">
                Smart Content Calendar &amp; Monthly Card Billing
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#444746]">
                Schedule weeks of posts ahead of time and link your card once
                for automated monthly subscription renewals.
              </p>
            </div>
            <div className="rounded-2xl bg-[#131314] p-6 text-white md:col-span-5">
              <div className="text-xs text-slate-300">Auto-Renewal Active</div>
              <div className="mt-2 text-2xl font-extrabold">$29.00 / month</div>
              <div className="mt-1 text-xs text-emerald-400">
                ✓ Unlimited AI Posts &amp; Scheduling
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 24/7 SUPPORT & TESTIMONIAL (Matching Image 2 Bottom) */}
      <section className="bg-[#fafbfd] py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-[#131314]">
            We are here 24/7 to help with anything
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { title: 'Email + Chat Support', desc: 'Instant help connecting Facebook, Instagram & TikTok.' },
              { title: 'AI Prompt Templates', desc: 'Ready-made viral prompts for every industry.' },
              { title: 'Dedicated Onboarding', desc: 'Guided setup for your monthly subscription team.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-6 text-left">
                <div className="text-sm font-bold text-[#131314]">{item.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5f6368]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-white p-8 text-left">
            <p className="text-base font-medium leading-relaxed text-[#131314]">
              &ldquo;TREVOTEK Social AI cut our content workflow from 10 hours a
              week to 15 minutes. One prompt creates the image, hashtags, and
              schedules Facebook, Instagram, and TikTok together.&rdquo;
            </p>
            <div className="mt-4 text-xs font-bold text-[#6d28d9]">
              Growth Lead · E-Commerce Brand
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
