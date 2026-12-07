import { lazy, Suspense, useEffect, useState } from 'react'
import CaseStudies from './components/CaseStudies'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import IndustriesSection from './components/IndustriesSection'
import PackagesSection from './components/PackagesSection'
import ProcessSection from './components/ProcessSection'
import ProjectEstimator from './components/ProjectEstimator'
import ScheduleMeetingModal from './components/ScheduleMeetingModal'
import ServicesBento from './components/ServicesBento'
import TechStackMatrix from './components/TechStackMatrix'
import TechStackWave from './components/TechStackWave'
import TrustMarquee from './components/TrustMarquee'
import WhyTrevotek from './components/WhyTrevotek'
import { getServiceBySlug } from './data/servicesData'
import { useDocumentMeta } from './utils/seoMeta'

const CustomSoftwarePage = lazy(() => import('./pages/CustomSoftwarePage'))
const SocialAutomationPage = lazy(() => import('./pages/SocialAutomationPage'))
const SpecializedServicePage = lazy(() => import('./pages/SpecializedServicePage'))
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'))

const PortfolioPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.PortfolioPage }))
)
const ProcessPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.ProcessPage }))
)
const AboutUsPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.AboutUsPage }))
)
const ContactUsPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.ContactUsPage }))
)
const TestimonialsPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.TestimonialsPage }))
)
const CareersPage = lazy(() =>
  import('./pages/CompanyPages').then((m) => ({ default: m.CareersPage }))
)

const SPECIALIZED_ROUTES = new Set([
  '/mobile-app-development',
  '/blockchain-development',
  '/ai-development-services',
  '/product-strategy',
  '/product-support',
])

const PAGE_META = {
  '/custom-software-development': {
    title: 'Custom Software Development | Global Engineering — TREVOTEK',
    description: 'Enterprise custom software, SaaS, cloud modernization, ISO 27001, HIPAA, and global engineering.',
  },
  '/portfolio': {
    title: 'Case Studies & Portfolio | TREVOTEK',
    description: 'Explore flagship Shopify, WordPress, PHP, React, Next.js, Fintech, and Mobile App case studies.',
  },
  '/process': {
    title: 'Our Engineering Process | TREVOTEK',
    description: 'Dual-track agile sprints, automated QA, and zero-downtime CI/CD delivery pipelines.',
  },
  '/about-us': {
    title: 'About Us & Leadership | TREVOTEK',
    description: 'Global digital transformation firm serving enterprises worldwide.',
  },
  '/contact-us': {
    title: 'Contact & Free Consultation | TREVOTEK',
    description: 'Schedule a 30-minute discovery call or submit an NDA-protected project proposal.',
  },
  '/testimonials': {
    title: 'Client Testimonials & 4.9★ Reviews | TREVOTEK',
    description: 'Verified Clutch, GoodFirms, and Google reviews across 150+ delivered software products.',
  },
  '/life-at-inceptives': {
    title: 'Careers & Engineering Culture | TREVOTEK',
    description: 'Join our remote-first engineering teams worldwide.',
  },
  '/social-automation': {
    title: 'Social Media AI & Monthly Subscription Dashboard | TREVOTEK',
    description:
      'Subscribe monthly to connect Facebook, Instagram & TikTok, generate AI images and ranking hashtags, and publish or schedule in 1 click.',
  },
}

function getSlugFromPath(pathname) {
  const match = pathname.match(/^\/services\/([^/]+)\/?$/)
  return match ? match[1] : null
}

function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )
  const [meetingModalOpen, setMeetingModalOpen] = useState(false)

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(targetPath) {
    if (targetPath.startsWith('#')) {
      if (pathname !== '/') {
        window.history.pushState({}, '', '/')
        setPathname('/')
        setTimeout(() => {
          document.querySelector(targetPath)?.scrollIntoView({ behavior: 'smooth' })
        }, 80)
      } else {
        document.querySelector(targetPath)?.scrollIntoView({ behavior: 'smooth' })
      }
      return
    }

    if (targetPath !== pathname) {
      window.history.pushState({}, '', targetPath)
      setPathname(targetPath)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const serviceSlug = getSlugFromPath(pathname)
  const activeService = serviceSlug ? getServiceBySlug(serviceSlug) : null
  const staticMeta = PAGE_META[pathname]

  useDocumentMeta({
    title: activeService
      ? activeService.metaTitle
      : staticMeta?.title ??
        'TREVOTEK | Shopify, WordPress, HTML, CSS, PHP, React, Next.js & Mobile App Agency',
    description: activeService
      ? activeService.metaDescription
      : staticMeta?.description ??
        'TREVOTEK engineers custom Shopify, WordPress, HTML, CSS, PHP, Bootstrap, Tailwind CSS, React, Next.js, and Android & iOS mobile apps.',
    keywords:
      'Shopify, WordPress, HTML, CSS, PHP, Bootstrap, Tailwind CSS, React, Next.js, Android, iOS, Mobile App Development, Slow Motion UI, Java, Laravel',
    path: pathname,
    service: activeService,
  })

  function renderMainContent() {
    if (activeService) {
      return <ServiceDetailPage service={activeService} onNavigate={navigate} />
    }
    if (pathname === '/custom-software-development') {
      return (
        <CustomSoftwarePage
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (SPECIALIZED_ROUTES.has(pathname)) {
      return (
        <SpecializedServicePage
          path={pathname}
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (pathname === '/portfolio') {
      return <PortfolioPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (pathname === '/process') {
      return <ProcessPage />
    }
    if (pathname === '/about-us') {
      return <AboutUsPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (pathname === '/contact-us') {
      return <ContactUsPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (pathname === '/testimonials') {
      return <TestimonialsPage />
    }
    if (pathname === '/life-at-inceptives') {
      return <CareersPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (pathname === '/social-automation') {
      return <SocialAutomationPage />
    }

    return (
      <>
        <Hero />
        <TechStackWave />
        <TrustMarquee />
        <ServicesBento onNavigate={navigate} />
        <IndustriesSection onOpenModal={() => setMeetingModalOpen(true)} />
        <TechStackMatrix />
        <PackagesSection onOpenModal={() => setMeetingModalOpen(true)} />
        <ProcessSection />
        <CaseStudies />
        <WhyTrevotek />
        <ProjectEstimator />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Header
        onNavigate={navigate}
        onOpenModal={() => setMeetingModalOpen(true)}
      />
      <main>
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-24 text-center text-sm text-[#6b7487]">
              Loading...
            </div>
          }
        >
          {renderMainContent()}
        </Suspense>
      </main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
      <ScheduleMeetingModal
        open={meetingModalOpen}
        onClose={() => setMeetingModalOpen(false)}
      />
    </div>
  )
}

export default App
