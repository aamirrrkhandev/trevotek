import { useState } from 'react'
import logoImg from '../assets/logo.png'

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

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
    <footer className="border-t border-[#E8EDF5] bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Global Offices */}
          <div>
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="flex items-center gap-[5px] text-[#16233F] no-underline"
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

            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#5F6E8A]">
              <div>
                <strong className="text-[#16233F]">Global Headquarters:</strong>{' '}
                Serving ambitious enterprises worldwide.
              </div>
              <div>
                <strong className="text-[#16233F]">Remote Engineering:</strong>{' '}
                Dedicated WordPress, Shopify, PHP, Java, React &amp; Mobile teams.
              </div>
            </div>
          </div>

          {/* Column 2: Services Directory */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#16233F]">
              Engineering Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#5F6E8A]">
              <li>
                <a href="/custom-software-development" onClick={(e) => handleNav(e, '/custom-software-development')} className="hover:text-[#4461A9]">
                  Custom Software
                </a>
              </li>
              <li>
                <a href="/mobile-app-development" onClick={(e) => handleNav(e, '/mobile-app-development')} className="hover:text-[#4461A9]">
                  Mobile Apps (iOS &amp; Android)
                </a>
              </li>
              <li>
                <a href="/services/shopify-development" onClick={(e) => handleNav(e, '/services/shopify-development')} className="hover:text-[#4461A9]">
                  Shopify &amp; WordPress
                </a>
              </li>
              <li>
                <a href="/services/php-development" onClick={(e) => handleNav(e, '/services/php-development')} className="hover:text-[#4461A9]">
                  PHP, Java &amp; React
                </a>
              </li>
              <li>
                <a href="/ai-development-services" onClick={(e) => handleNav(e, '/ai-development-services')} className="hover:text-[#4461A9]">
                  AI &amp; Automation
                </a>
              </li>
              <li>
                <a href="/blockchain-development" onClick={(e) => handleNav(e, '/blockchain-development')} className="hover:text-[#4461A9]">
                  Blockchain &amp; Web3
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#16233F]">
              Company
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#5F6E8A]">
              <li>
                <a href="/social-automation" onClick={(e) => handleNav(e, '/social-automation')} className="hover:text-[#4461A9]">
                  Social AI Hub
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={(e) => handleNav(e, '/portfolio')} className="hover:text-[#4461A9]">
                  Case Studies &amp; Portfolio
                </a>
              </li>
              <li>
                <a href="/process" onClick={(e) => handleNav(e, '/process')} className="hover:text-[#4461A9]">
                  Engineering Process
                </a>
              </li>
              <li>
                <a href="/about-us" onClick={(e) => handleNav(e, '/about-us')} className="hover:text-[#4461A9]">
                  About Us &amp; Leadership
                </a>
              </li>
              <li>
                <a href="/testimonials" onClick={(e) => handleNav(e, '/testimonials')} className="hover:text-[#4461A9]">
                  Client Testimonials
                </a>
              </li>
              <li>
                <a href="/life-at-inceptives" onClick={(e) => handleNav(e, '/life-at-inceptives')} className="hover:text-[#4461A9]">
                  Careers &amp; Culture
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#16233F]">
              Newsletter &amp; Contact
            </h3>
            <p className="mt-3 text-xs text-[#5F6E8A]">
              Engineering insights from Dubai &amp; global teams.
            </p>
            {subscribed ? (
              <div className="mt-3 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-[#047857]">
                Subscribed! Watch your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full rounded-full bg-[#F7F9FD] px-4 py-2 text-xs text-[#16233F] outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#4461A9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#365091]"
                >
                  Join
                </button>
              </form>
            )}

            <div className="mt-4 space-y-1 text-xs text-[#5F6E8A]">
              <div>
                <a href="mailto:info@trevotek.com" className="hover:text-[#4461A9]">
                  info@trevotek.com
                </a>
              </div>
              <div>
                <a href="tel:+923472373293" className="hover:text-[#4461A9]">
                  +92 347 2373293
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E8EDF5] pt-8 text-center text-xs text-[#5F6E8A]">
          © 2026 Trevotek · All Rights Reserved · Built for Worldwide Market Dominance.
        </div>
      </div>
    </footer>
  )
}
