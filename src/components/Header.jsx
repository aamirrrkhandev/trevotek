import { useEffect, useRef, useState } from 'react'
import logoImg from '../assets/logo.png'

const SOLUTION_ROUTES = [
  { label: 'Healthcare Solutions', desc: 'Medical infrastructure, equipment & clinical tech', path: '/solutions/healthcare-solutions/' },
  { label: 'Education Solutions', desc: 'Campus infrastructure & digital learning systems', path: '/solutions/education-solutions/' },
  { label: 'Digital Technology', desc: 'Enterprise IT, integration & cloud systems', path: '/solutions/digital-technology/' },
  { label: 'Engineering Solutions', desc: 'Technical planning & infrastructure coordination', path: '/solutions/engineering-solutions/' },
  { label: 'Procurement & Sourcing', desc: 'Strategic global sourcing & equipment supply', path: '/solutions/procurement-sourcing/' },
  { label: 'Project Implementation', desc: 'Multi-stakeholder coordination & delivery', path: '/solutions/project-implementation/' },
]

const SERVICE_ROUTES = [
  { label: 'Custom Software Development', desc: 'SaaS platforms, APIs & cloud systems', path: '/custom-software-development' },
  { label: 'Mobile App Development', desc: 'iOS, Android, Flutter & React Native', path: '/mobile-app-development' },
  { label: 'WordPress Development', desc: 'Custom themes & WooCommerce', path: '/services/wordpress-development' },
  { label: 'Shopify Development', desc: 'Shopify Plus & headless commerce', path: '/services/shopify-development' },
  { label: 'PHP & Laravel Systems', desc: 'Custom portals & REST APIs', path: '/services/php-development' },
  { label: 'Java Enterprise', desc: 'Spring Boot & Kafka microservices', path: '/services/java-development' },
  { label: 'React & Next.js', desc: 'Fast web apps & technical SEO', path: '/services/react-development' },
  { label: 'AI & Intelligent Automation', desc: 'LLMs, RAG pipelines & workflow agents', path: '/ai-development-services' },
  { label: 'Blockchain & Web3', desc: 'Smart contracts, DeFi & dApps', path: '/blockchain-development' },
  { label: 'Product Strategy', desc: 'Discovery sprints & MVP roadmaps', path: '/product-strategy' },
  { label: 'Product Support', desc: 'Managed SLA, DevOps & monitoring', path: '/product-support' },
]

const NAV_LINKS = [
  { label: 'Solutions', path: '/solutions/', dropdownKey: 'solutions' },
  { label: 'Services', path: '/custom-software-development', dropdownKey: 'services' },
  { label: 'Social AI', path: '/social-automation' },
  { label: 'Projects', path: '/portfolio' },
  { label: 'About', path: '/about-us' },
  { label: 'Contact', path: '/contact-us' },
]

export default function Header({ onNavigate, onOpenModal }) {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const closeTimerRef = useRef(null)

  function cancelClose() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  function scheduleClose() {
    cancelClose()
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 140)
  }

  useEffect(() => () => cancelClose(), [])

  function handleNavClick(e, path) {
    e.preventDefault()
    setOpenMenu(null)
    setMobileOpen(false)
    onNavigate(path)
  }

  return (
    <header
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-50 w-full border-b border-[#111827]/8 bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Preserved Bold TREVOTEK Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center gap-[5px] text-[#111827] no-underline focus:outline-none"
        >
          <img
            src={logoImg}
            alt="Trevotek logo"
            className="block h-7 w-7 shrink-0 object-contain"
          />
          <span className="mt-2 inline-flex items-center text-[19px] font-bold uppercase leading-none tracking-[-0.02em]">
            Trevo
            <span className="bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] bg-clip-text font-bold text-transparent">
              Tek
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            if (link.dropdownKey) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    cancelClose()
                    setOpenMenu(link.dropdownKey)
                  }}
                >
                  <a
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[#111827] transition-colors duration-150 hover:text-[#2b4eff]"
                  >
                    <span>{link.label}</span>
                    <svg className="h-3.5 w-3.5 text-[#6b7487]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              )
            }

            return (
              <a
                key={link.label}
                href={link.path}
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => handleNavClick(e, link.path)}
                className="text-sm font-medium text-[#4b5565] transition-colors duration-150 hover:text-[#111827]"
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenModal}
            className="hidden h-9 cursor-pointer items-center rounded-lg bg-[#f5f7fa] px-4 text-sm font-medium text-[#111827] transition-colors duration-150 hover:bg-[#eceff4] active:scale-[0.98] sm:inline-flex"
          >
            Schedule call
          </button>

          <a
            href="https://leads.trevotek.com/free-audit"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-lg bg-[#111827] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff] active:scale-[0.98] md:inline-flex"
          >
            Get proposal
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#f5f7fa] text-[#111827] transition-colors duration-150 hover:bg-[#eceff4] lg:hidden"
          >
            {mobileOpen ? (
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Solutions Mega Menu */}
      {openMenu === 'solutions' && (
        <div className="hidden border-t border-[#111827]/8 bg-white py-6 lg:block">
          <div className="mx-auto max-w-7xl px-8">
            <div className="grid grid-cols-3 gap-3">
              {SOLUTION_ROUTES.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className="rounded-xl bg-[#f5f7fa] p-4 transition-colors duration-150 hover:bg-[#eceff4]"
                >
                  <div className="text-sm font-medium text-[#111827]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs text-[#6b7487]">{item.desc}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Services Mega Menu */}
      {openMenu === 'services' && (
        <div className="hidden border-t border-[#111827]/8 bg-white py-6 lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-8">
            {SERVICE_ROUTES.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className="rounded-xl bg-[#f5f7fa] p-4 transition-colors duration-150 hover:bg-[#eceff4]"
              >
                <div className="text-sm font-medium text-[#111827]">
                  {item.label}
                </div>
                <div className="mt-1 text-xs text-[#6b7487]">{item.desc}</div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-[#111827]/8 bg-white px-4 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <div>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#f5f7fa]"
              >
                <span>Solutions</span>
                <span className="text-xs text-[#6b7487]">
                  {mobileSolutionsOpen ? '−' : '+'}
                </span>
              </button>
              {mobileSolutionsOpen && (
                <div className="mt-1 grid gap-1 pl-3 sm:grid-cols-2">
                  {SOLUTION_ROUTES.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className="rounded-lg bg-[#f5f7fa] px-3 py-2 text-xs font-medium text-[#111827]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#f5f7fa]"
              >
                <span>Services</span>
                <span className="text-xs text-[#6b7487]">
                  {mobileServicesOpen ? '−' : '+'}
                </span>
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 grid gap-1 pl-3 sm:grid-cols-2">
                  {SERVICE_ROUTES.map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className="rounded-lg bg-[#f5f7fa] px-3 py-2 text-xs font-medium text-[#111827]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {NAV_LINKS.filter((l) => !l.dropdownKey).map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#f5f7fa]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/process"
              onClick={(e) => handleNavClick(e, '/process')}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#f5f7fa]"
            >
              Process
            </a>
            <a
              href="/testimonials"
              onClick={(e) => handleNavClick(e, '/testimonials')}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#111827] hover:bg-[#f5f7fa]"
            >
              Testimonials
            </a>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal()
              }}
              className="h-10 cursor-pointer rounded-lg bg-[#f5f7fa] px-4 text-xs font-medium text-[#111827]"
            >
              Schedule call
            </button>
            <a
              href="https://leads.trevotek.com/free-audit"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 items-center justify-center rounded-lg bg-[#111827] px-4 text-xs font-medium text-white"
            >
              Get proposal
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
