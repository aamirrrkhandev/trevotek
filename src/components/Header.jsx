import { useEffect, useRef, useState } from 'react'
import logoImg from '../assets/logo.png'

const SERVICE_ROUTES = [
  { label: 'Custom Software Development', desc: 'Enterprise SaaS, APIs & Cloud', path: '/custom-software-development' },
  { label: 'Mobile App Development', desc: 'iOS, Android, Flutter & React Native', path: '/mobile-app-development' },
  { label: 'WordPress Development', desc: 'Custom themes & WooCommerce', path: '/services/wordpress-development' },
  { label: 'Shopify Development', desc: 'Shopify Plus & Headless Commerce', path: '/services/shopify-development' },
  { label: 'PHP & Laravel Systems', desc: 'Custom portals & REST APIs', path: '/services/php-development' },
  { label: 'Java Enterprise', desc: 'Spring Boot & Kafka microservices', path: '/services/java-development' },
  { label: 'React & Next.js', desc: 'Fast SPAs & SEO web platforms', path: '/services/react-development' },
  { label: 'AI & Intelligent Automation', desc: 'LLMs, RAG pipelines & AI agents', path: '/ai-development-services' },
  { label: 'Blockchain & Web3', desc: 'Smart contracts, DeFi & dApps', path: '/blockchain-development' },
  { label: 'Product Strategy', desc: 'Discovery sprints & MVP roadmaps', path: '/product-strategy' },
  { label: 'Product Support (24/7)', desc: 'Managed SLA, DevOps & tuning', path: '/product-support' },
]

const NAV_LINKS = [
  { label: 'Services', path: '/custom-software-development', hasDropdown: true },
  { label: 'Social AI', path: '/social-automation' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Process', path: '/process' },
  { label: 'About', path: '/about-us' },
  { label: 'Testimonials', path: '/testimonials' },
]

export default function Header({ onNavigate, onOpenModal }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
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
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 120)
  }

  useEffect(() => () => cancelClose(), [])

  function handleNavClick(e, path) {
    e.preventDefault()
    setServicesOpen(false)
    setMobileOpen(false)
    onNavigate(path)
  }

  return (
    <header
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-50 w-full border-b border-[#E8EDF5] bg-white/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Preserved Bold TREVOTEK Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center gap-[5px] text-[#16233F] no-underline focus:outline-none"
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
            if (link.hasDropdown) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    cancelClose()
                    setServicesOpen(true)
                  }}
                >
                  <a
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className="inline-flex items-center gap-1 py-2 text-[14.5px] font-medium text-[#16233F] transition-colors hover:text-[#4461A9]"
                  >
                    <span>{link.label}</span>
                    <svg className="h-3.5 w-3.5 text-[#5F6E8A]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              )
            }

            return (
              <a
                key={link.label}
                href={link.path}
                onMouseEnter={() => setServicesOpen(false)}
                onClick={(e) => handleNavClick(e, link.path)}
                className="text-[14.5px] font-medium text-[#475569] transition-colors hover:text-[#4461A9]"
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenModal}
            className="hidden cursor-pointer rounded-full bg-[#F7F9FD] px-4 py-2 text-[13.5px] font-semibold text-[#16233F] transition-colors hover:bg-[#E8EDF5] sm:inline-flex"
          >
            Schedule Call
          </button>

          <a
            href="https://leads.trevotek.com/free-audit"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#4461A9] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#365091] md:inline-flex"
          >
            Get Proposal
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F7F9FD] text-[#16233F] lg:hidden"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Services Mega Menu */}
      {servicesOpen && (
        <div className="hidden border-t border-[#E8EDF5] bg-white py-8 lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-8">
            {SERVICE_ROUTES.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className="rounded-2xl bg-[#F7F9FD] p-4 transition-colors hover:bg-[#EEF2FA]"
              >
                <div className="text-[14.5px] font-bold text-[#16233F]">
                  {item.label}
                </div>
                <div className="mt-1 text-xs text-[#5F6E8A]">{item.desc}</div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-[#E8EDF5] bg-white px-4 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#16233F] hover:bg-[#F7F9FD]"
              >
                <span>Services</span>
                <span className="text-xs text-[#5F6E8A]">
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
                      className="rounded-xl bg-[#F7F9FD] px-3 py-2 text-xs font-medium text-[#16233F]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {NAV_LINKS.filter((l) => !l.hasDropdown).map((link) => (
              <a
                key={link.label}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#16233F] hover:bg-[#F7F9FD]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact-us"
              onClick={(e) => handleNavClick(e, '/contact-us')}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#16233F] hover:bg-[#F7F9FD]"
            >
              Contact Us
            </a>
            <a
              href="/life-at-inceptives"
              onClick={(e) => handleNavClick(e, '/life-at-inceptives')}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#16233F] hover:bg-[#F7F9FD]"
            >
              Careers &amp; Culture
            </a>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenModal()
              }}
              className="cursor-pointer rounded-full bg-[#F7F9FD] px-4 py-2.5 text-xs font-semibold text-[#16233F]"
            >
              Schedule Call
            </button>
            <a
              href="https://leads.trevotek.com/free-audit"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#4461A9] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Get Proposal
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
