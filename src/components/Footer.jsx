import { useEffect, useState } from 'react'
import logoImg from '../assets/logo.png'

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear())

  useEffect(() => {
    const timer = setInterval(() => {
      const nextYear = new Date().getFullYear()
      setCurrentYear((prev) => (prev === nextYear ? prev : nextYear))
    }, 60_000)
    return () => clearInterval(timer)
  }, [])

  function handleNav(e, path) {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(path)
    }
  }

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-[#111827]/8 bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Global Offices */}
          <div>
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="flex items-center gap-[5px] text-[#111827] no-underline"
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

            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4b5565]">
              <p>
                Global software studio building custom web platforms, mobile
                apps, and e-commerce systems worldwide.
              </p>
              <p className="text-xs text-[#6b7487]">
                Dedicated WordPress, Shopify, PHP, Java, React, and mobile
                engineering teams.
              </p>
            </div>
          </div>

          {/* Column 2: Six Core Solutions */}
          <div>
            <h3 className="text-sm font-medium text-[#111827]">Solutions</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4b5565]">
              <li>
                <a href="/solutions/healthcare-solutions/" onClick={(e) => handleNav(e, '/solutions/healthcare-solutions/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Healthcare Solutions
                </a>
              </li>
              <li>
                <a href="/solutions/education-solutions/" onClick={(e) => handleNav(e, '/solutions/education-solutions/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Education Solutions
                </a>
              </li>
              <li>
                <a href="/solutions/digital-technology/" onClick={(e) => handleNav(e, '/solutions/digital-technology/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Digital Technology
                </a>
              </li>
              <li>
                <a href="/solutions/engineering-solutions/" onClick={(e) => handleNav(e, '/solutions/engineering-solutions/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Engineering Solutions
                </a>
              </li>
              <li>
                <a href="/solutions/procurement-sourcing/" onClick={(e) => handleNav(e, '/solutions/procurement-sourcing/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Procurement &amp; Sourcing
                </a>
              </li>
              <li>
                <a href="/solutions/project-implementation/" onClick={(e) => handleNav(e, '/solutions/project-implementation/')} className="transition-colors duration-150 hover:text-[#111827]">
                  Project Implementation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-[#111827]">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4b5565]">
              <li>
                <a href="/social-automation" onClick={(e) => handleNav(e, '/social-automation')} className="transition-colors duration-150 hover:text-[#111827]">
                  Social AI Hub
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={(e) => handleNav(e, '/portfolio')} className="transition-colors duration-150 hover:text-[#111827]">
                  Case Studies &amp; Portfolio
                </a>
              </li>
              <li>
                <a href="/process" onClick={(e) => handleNav(e, '/process')} className="transition-colors duration-150 hover:text-[#111827]">
                  Engineering Process
                </a>
              </li>
              <li>
                <a href="/about-us" onClick={(e) => handleNav(e, '/about-us')} className="transition-colors duration-150 hover:text-[#111827]">
                  About Us &amp; Leadership
                </a>
              </li>
              <li>
                <a href="/testimonials" onClick={(e) => handleNav(e, '/testimonials')} className="transition-colors duration-150 hover:text-[#111827]">
                  Client Testimonials
                </a>
              </li>
              <li>
                <a href="/life-at-inceptives" onClick={(e) => handleNav(e, '/life-at-inceptives')} className="transition-colors duration-150 hover:text-[#111827]">
                  Careers &amp; Culture
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div>
            <h3 className="text-sm font-medium text-[#111827]">
              Updates &amp; contact
            </h3>
            <p className="mt-3 text-sm text-[#4b5565]">
              Engineering notes from our global teams.
            </p>
            {subscribed ? (
              <div className="mt-3 rounded-lg bg-[#f5f7fa] px-3.5 py-2.5 text-xs font-medium text-[#16a34a]">
                Subscribed. Watch your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="h-9 w-full rounded-lg bg-[#f5f7fa] px-3 text-sm text-[#111827] outline-none placeholder:text-[#6b7487]"
                />
                <button
                  type="submit"
                  className="h-9 shrink-0 cursor-pointer rounded-lg bg-[#111827] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2b4eff]"
                >
                  Join
                </button>
              </form>
            )}

            <div className="mt-4 space-y-1.5 text-sm text-[#4b5565]">
              <div>
                <a href="mailto:info@trevotek.com" className="transition-colors duration-150 hover:text-[#111827]">
                  info@trevotek.com
                </a>
              </div>
              <div>
                <a href="tel:+923412373293" className="tabular-nums transition-colors duration-150 hover:text-[#111827]">
                  +92 341 2373293
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#111827]/8 pt-8 text-center text-xs tabular-nums text-[#6b7487]">
          © {currentYear} Trevotek · All Rights Reserved · Built for Worldwide Market Dominance.
        </div>
      </div>
    </footer>
  )
}
