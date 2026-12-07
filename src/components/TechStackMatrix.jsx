import { useState } from 'react'

function TechLogo({ name }) {
  switch (name) {
    case 'Swift':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.2 16.4c.8-2.4.1-5.6-2-8.2 1 1.9 1.2 4.1.2 5.9-2.8-1.9-5.8-4.8-8.1-7.8 1.5 2.4 3.4 4.8 5.6 6.7-2.6-1.4-5.4-3.6-7.7-6.2 1.8 2.9 4.5 5.6 7.5 7.6-2.5.9-5.8.6-8.7-1.1 2.4 2.7 6.3 4.2 10 3.7 1.3-.2 2.4.3 3.4 1.3.4.4.8.1.6-.4-.2-.6-.6-1.1-.8-1.5z"
            fill="#F05138"
          />
        </svg>
      )
    case 'Kotlin':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 3h18L12 12l9 9H3V3z" fill="#7F52FF" />
          <path d="M3 3h9L3 12V3z" fill="#C711E1" />
          <path d="M3 21l9-9 9 9H3z" fill="#E44857" />
        </svg>
      )
    case 'Flutter':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.5 3L5 11.5l2.8 2.8L19 3h-5.5z" fill="#54C5F8" />
          <path d="M13.5 12.2l-4.2 4.2 4.2 4.3H19l-4.2-4.3 4.2-4.2h-5.5z" fill="#01579B" />
          <path d="M9.3 16.4l2.8 2.8 2.7-2.8-2.7-2.7-2.8 2.7z" fill="#29B6F6" />
        </svg>
      )
    case 'React Native':
    case 'React':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#087EA4" strokeWidth="1.5" />
        </svg>
      )
    case 'Android SDK':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 11a5.5 5.5 0 0111 0v1h-11v-1z" fill="#3DDC84" />
          <path d="M8.5 5.2L7 3.5M15.5 5.2L17 3.5" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.8" cy="8.8" r="0.8" fill="#FFFFFF" />
          <circle cx="14.2" cy="8.8" r="0.8" fill="#FFFFFF" />
          <rect x="6.5" y="12.8" width="11" height="7" rx="1.5" fill="#3DDC84" />
        </svg>
      )
    case 'iOS SDK':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15.4 6.2c.6-.8 1-1.9.9-3-1 .1-2.1.7-2.8 1.5-.6.7-1.1 1.8-.9 2.9 1.1.1 2.2-.5 2.8-1.4zM18.6 14.5c0-2.1 1.7-3.2 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.6-.4 6.4 1 8.5.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.7c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-3.2z"
            fill="#1D1D1F"
          />
        </svg>
      )
    case 'Next.js':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#111827" />
          <path d="M8.8 15.8V8.2l7.8 9.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.2 8.2v4.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'TypeScript':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <path d="M6.8 11.5h4.8M9.2 11.5v6.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.8 12.2c-.8-.3-1.8-.2-2.2.4-.5.8.2 1.4 1.3 1.8 1.2.4 1.8 1 1.6 2-.2 1-1.3 1.4-2.5 1.1-.7-.2-1.2-.5-1.5-.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'Vue':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M2.5 4.5h4.2L12 13.6l5.3-9.1h4.2L12 21 2.5 4.5z" fill="#41B883" />
          <path d="M6.7 4.5h3.5L12 7.8l1.8-3.3h3.5L12 13.6 6.7 4.5z" fill="#35495E" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 10.5c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.4 5.3 2.8 1 .2 2-.2 2.7-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.4-5.3-2.8-1-.2-2 .2-2.7 1.3z" fill="#06B6D4" />
          <path d="M3.5 16c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.4 5.3 2.8 1 .2 2-.2 2.7-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.4-5.3-2.8-1-.2-2 .2-2.7 1.3z" fill="#06B6D4" />
        </svg>
      )
    case 'JavaScript':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path d="M11 16.6c0 1.6-.9 2.3-2.2 2.3-1.2 0-1.9-.6-2.3-1.4l1.3-.8c.2.4.5.7 1 .7.5 0 .8-.2.8-1V10.5H11v6.1zm3.1 2.3c-1.5 0-2.4-.7-2.9-1.6l1.3-.8c.3.5.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.3-1.1l-.4-.2c-1.3-.5-2-1.2-2-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.3 1.2 2.3 2.7 0 1.5-1.2 2.4-2.9 2.4z" fill="#131314" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#539E43" />
          <path d="M9.5 10v3.8c0 1 .8 1.8 1.8 1.8s1.7-.8 1.7-1.8V10" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )
    case 'Python':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.2c-3 0-4 1.3-4 3v2h4v1H6.4C4.7 9.2 3.4 10.5 3.4 12.8s1.3 3.5 3 3.5H8v-2c0-1.5 1.2-2.5 2.8-2.5h4.4c1.3 0 2.3-1 2.3-2.3V6.2c0-1.7-1.5-3-5.5-3z" fill="#3776AB" />
          <path d="M12 20.8c3 0 4-1.3 4-3v-2h-4v-1h5.6c1.7 0 3-1.3 3-3.6s-1.3-3.5-3-3.5H16v2c0 1.5-1.2 2.5-2.8 2.5H8.8c-1.3 0-2.3 1-2.3 2.3v3.3c0 1.7 1.5 3 5.5 3z" fill="#FFD43B" />
        </svg>
      )
    case 'Golang':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 9.5h7.5M3 12.5h6.5M5 15.5h5" stroke="#00ADD8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="15.5" cy="12" r="4.5" stroke="#00ADD8" strokeWidth="2.2" />
          <path d="M15.5 12h4.2" stroke="#00ADD8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'AWS':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 11.5l1.6-4.8 1.6 4.8m-.4-1.4H6.9M12 6.7l1 4.8 1.2-3.6 1.2 3.6 1-4.8" stroke="#232F3E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 15.8c4 2.7 10 2.7 14 0" stroke="#FF9900" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M17.2 14.8l2.2.5-.6 2.1" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'Cloudflare':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.8 16.5H6.5a3.5 3.5 0 01-.5-6.95A4.8 4.8 0 0115.4 8.5a3.8 3.8 0 011.4 8z" fill="#F38020" />
          <path d="M16.5 16.5h2.2a2.3 2.3 0 00.2-4.6 3.1 3.1 0 00-2.4 1.1" fill="#FAAD3F" />
        </svg>
      )
    case 'Docker':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3.5 13.5h13.8c1.5 0 2.7-.8 3.2-2.2-.8-.5-1.8-.6-2.5-.2-.2-1-.9-1.8-1.9-2.1-.6.9-.6 2-.1 2.9H3.5v1.6z" fill="#2496ED" />
          <path d="M3.5 13.5c.3 3.5 3.1 6 7 6 4.5 0 7.7-2.4 8.7-6H3.5z" fill="#2496ED" />
        </svg>
      )
    case 'Kubernetes':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3l7.5 3.6 1.8 8.1-5.2 6.5H7.9L2.7 14.7 4.5 6.6 12 3z" fill="#326CE5" />
          <circle cx="12" cy="12" r="3" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M12 6.5V9M12 15v2.5M6.8 10.5L9 11.4M15 12.6l2.2.9" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case 'Firebase':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5.5 17.5L8 4.5l4.2 7.8-6.7 5.2z" fill="#FFA000" />
          <path d="M5.5 17.5l9.5-9 3.5 9-6.5 3.8-6.5-3.8z" fill="#FFCA28" />
        </svg>
      )
    case 'MongoDB':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.8c2.8 3.2 4.5 6.4 4.5 9.8 0 3.3-1.8 5.8-4.5 7.4-2.7-1.6-4.5-4.1-4.5-7.4 0-3.4 1.7-6.6 4.5-9.8z" fill="#47A248" />
          <path d="M12 10v11" stroke="#1F4D24" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case 'PostgreSQL':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" fill="#336791" fillOpacity="0.2" stroke="#336791" strokeWidth="1.6" />
          <path d="M5.5 6.5v11c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-11" stroke="#336791" strokeWidth="1.6" />
          <path d="M5.5 12c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8" stroke="#336791" strokeWidth="1.5" />
        </svg>
      )
    case 'Supabase':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.3 20.5c-.5.7-1.6.3-1.6-.5v-6.5h6.7c1.2 0 1.9 1.4 1.1 2.4l-6.2 4.6z" fill="#3ECF8E" />
          <path d="M10.7 3.5c.5-.7 1.6-.3 1.6.5v6.5H5.6c-1.2 0-1.9-1.4-1.1-2.4l6.2-4.6z" fill="#24B47E" />
        </svg>
      )
    case 'OpenAI':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#10A37F" strokeWidth="1.7" />
          <path d="M12 6.5l4.8 2.8v5.4L12 17.5l-4.8-2.8V9.3L12 6.5z" stroke="#10A37F" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )
    case 'LangChain':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9.5 14.5l-2 2a3 3 0 01-4.2-4.2l2-2m9.2-1.8l2-2a3 3 0 014.2 4.2l-2 2M8.5 15.5l7-7" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'PyTorch':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M16.8 8.2a6.8 6.8 0 11-9.6 0L12 3.5l1.5 1.5-4.7 4.7a4.6 4.6 0 106.5 6.5 4.6 4.6 0 001.5-8z" fill="#EE4C2C" />
          <circle cx="15.5" cy="5.5" r="1.4" fill="#EE4C2C" />
        </svg>
      )
    case 'Stripe':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#635BFF" />
          <path d="M14.5 9.2c-.8-.4-1.8-.6-2.7-.4-1 .2-1.5.7-1.4 1.3.1.8 1.1 1 2.2 1.3 1.7.4 2.8 1.1 2.8 2.6 0 1.7-1.4 2.7-3.5 2.7-1.2 0-2.4-.3-3.2-.8v-2c.9.5 2 .9 3 .9 1 0 1.6-.4 1.6-1 0-.6-.6-.9-1.9-1.3-1.6-.4-2.8-1.1-2.8-2.6 0-1.7 1.3-2.7 3.4-2.7 1.1 0 2 .2 2.5.5v1.5z" fill="#FFFFFF" />
        </svg>
      )
    case 'Tabby':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" fill="#3BFF9C" />
          <path d="M8.5 12h7M12 8.5v7" stroke="#131314" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    case 'Tamara':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#F472B6" />
          <path d="M8.5 9.5h7M12 9.5v6.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#2088FF" strokeWidth="1.8" />
          <circle cx="12" cy="8.5" r="1.5" fill="#2088FF" />
          <circle cx="9" cy="14.5" r="1.5" fill="#2088FF" />
          <circle cx="15" cy="14.5" r="1.5" fill="#2088FF" />
          <path d="M12 10v2l-2 1.5M12 12l2 1.5" stroke="#2088FF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
  }
}

const TECH_STACK = [
  { name: 'Swift', category: 'Mobile' },
  { name: 'Kotlin', category: 'Mobile' },
  { name: 'Flutter', category: 'Mobile' },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Android SDK', category: 'Mobile' },
  { name: 'iOS SDK', category: 'Mobile' },
  { name: 'React', category: 'Frontend & Web' },
  { name: 'Next.js', category: 'Frontend & Web' },
  { name: 'TypeScript', category: 'Frontend & Web' },
  { name: 'Vue', category: 'Frontend & Web' },
  { name: 'Tailwind CSS', category: 'Frontend & Web' },
  { name: 'JavaScript', category: 'Frontend & Web' },
  { name: 'Node.js', category: 'Backend & Cloud' },
  { name: 'Python', category: 'Backend & Cloud' },
  { name: 'Golang', category: 'Backend & Cloud' },
  { name: 'AWS', category: 'Backend & Cloud' },
  { name: 'Cloudflare', category: 'Backend & Cloud' },
  { name: 'Docker', category: 'Backend & Cloud' },
  { name: 'Kubernetes', category: 'Backend & Cloud' },
  { name: 'Firebase', category: 'AI & Data' },
  { name: 'MongoDB', category: 'AI & Data' },
  { name: 'PostgreSQL', category: 'AI & Data' },
  { name: 'Supabase', category: 'AI & Data' },
  { name: 'OpenAI', category: 'AI & Data' },
  { name: 'LangChain', category: 'AI & Data' },
  { name: 'PyTorch', category: 'AI & Data' },
  { name: 'Stripe', category: 'Payments & DevOps' },
  { name: 'Tabby', category: 'Payments & DevOps' },
  { name: 'Tamara', category: 'Payments & DevOps' },
  { name: 'GitHub Actions', category: 'Payments & DevOps' },
]

const TABS = [
  'All',
  'Mobile',
  'Frontend & Web',
  'Backend & Cloud',
  'AI & Data',
  'Payments & DevOps',
]

export default function TechStackMatrix() {
  const [activeTab, setActiveTab] = useState('All')

  const visibleItems =
    activeTab === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeTab)

  return (
    <section id="tech-stack" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#2b4eff]">Technology</p>
            <h2 className="mt-2 text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-[#111827] sm:text-[40px]">
              Full-stack tools selected
              <br />
              for each product
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#4b5565] sm:text-[15px] lg:col-span-6 lg:pt-6">
            Our custom software engineering services use proven programming
            languages, frameworks, SDKs, cloud platforms, databases, and AI tools
            matched to your product&apos;s scale and roadmap.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const isActive = tab === activeTab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`h-9 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#111827] text-white'
                    : 'bg-[#f5f7fa] text-[#4b5565] hover:bg-[#eceff4] hover:text-[#111827]'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* 5-Column Monochrome-to-Color Brand Logos */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {visibleItems.map((tech) => (
            <div
              key={tech.name}
              className="group flex cursor-pointer items-center gap-3 py-1.5"
            >
              <span className="shrink-0 grayscale opacity-75 transition-[filter,opacity] duration-200 group-hover:grayscale-0 group-hover:opacity-100">
                <TechLogo name={tech.name} />
              </span>
              <span className="text-sm font-medium text-[#4b5565] transition-colors duration-150 group-hover:text-[#111827]">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
