import { lazy, Suspense, useEffect, useState } from 'react'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import TechStackWave from './components/TechStackWave'
import TrustMarquee from './components/TrustMarquee'
import { getServiceBySlug } from './data/servicesData'
import { getSolutionBySlug } from './data/solutions'
import { useDocumentMeta } from './utils/seoMeta'

const SolutionsOverviewSection = lazy(() => import('./components/SolutionsOverviewSection'))
const ServicesBento = lazy(() => import('./components/ServicesBento'))
const IndustriesSection = lazy(() => import('./components/IndustriesSection'))
const TechStackMatrix = lazy(() => import('./components/TechStackMatrix'))
const PackagesSection = lazy(() => import('./components/PackagesSection'))
const ProcessSection = lazy(() => import('./components/ProcessSection'))
const CaseStudies = lazy(() => import('./components/CaseStudies'))
const WhyTrevotek = lazy(() => import('./components/WhyTrevotek'))
const ProjectEstimator = lazy(() => import('./components/ProjectEstimator'))
const ScheduleMeetingModal = lazy(() => import('./components/ScheduleMeetingModal'))

const CustomSoftwarePage = lazy(() => import('./pages/CustomSoftwarePage'))
const SocialAutomationPage = lazy(() => import('./pages/SocialAutomationPage'))
const SpecializedServicePage = lazy(() => import('./pages/SpecializedServicePage'))
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'))

const SolutionsOverviewPage = lazy(() => import('./pages/solutions/SolutionsOverviewPage'))
const HealthcareSolutions = lazy(() => import('./pages/solutions/HealthcareSolutions'))
const EducationSolutions = lazy(() => import('./pages/solutions/EducationSolutions'))
const DigitalTechnology = lazy(() => import('./pages/solutions/DigitalTechnology'))
const EngineeringSolutions = lazy(() => import('./pages/solutions/EngineeringSolutions'))
const ProcurementSourcing = lazy(() => import('./pages/solutions/ProcurementSourcing'))
const ProjectImplementation = lazy(() => import('./pages/solutions/ProjectImplementation'))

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

const SOLUTION_COMPONENTS = {
  'healthcare-solutions': HealthcareSolutions,
  'education-solutions': EducationSolutions,
  'digital-technology': DigitalTechnology,
  'engineering-solutions': EngineeringSolutions,
  'procurement-sourcing': ProcurementSourcing,
  'project-implementation': ProjectImplementation,
}

const PAGE_META = {
  '/solutions': {
    title: 'Integrated Global Solutions | Healthcare, Education, Digital & Procurement — TREVOTEK',
    description:
      'Explore Trevotek’s six integrated B2B and institutional solution practices: Healthcare, Education, Digital Technology, Engineering, Global Procurement, and Project Implementation.',
  },
  '/custom-software-development': {
    title: 'Custom Software Development | Global Engineering — TREVOTEK',
    description: 'Enterprise custom software, SaaS, cloud modernization, ISO 27001, HIPAA, and global engineering.',
  },
  '/portfolio': {
    title: 'Case Studies & Portfolio | TREVOTEK',
    description: 'Explore flagship Shopify, WordPress, PHP, React, Next.js, Fintech, and Mobile App case studies.',
  },
  '/projects': {
    title: 'Projects & Case Studies | TREVOTEK',
    description: 'Explore flagship software, e-commerce, mobile, and institutional delivery case studies.',
  },
  '/process': {
    title: 'Our Engineering Process | TREVOTEK',
    description: 'Dual-track agile sprints, automated QA, and zero-downtime CI/CD delivery pipelines.',
  },
  '/about-us': {
    title: 'About Us & Leadership | TREVOTEK',
    description: 'Global solutions provider and digital engineering studio serving organizations worldwide.',
  },
  '/contact-us': {
    title: 'Contact & Free Consultation | TREVOTEK',
    description: 'Schedule a 30-minute discovery call or submit an NDA-protected project proposal.',
  },
  '/contact': {
    title: 'Contact & Free Consultation | TREVOTEK',
    description: 'Schedule a 30-minute discovery call or submit an NDA-protected project proposal.',
  },
  '/testimonials': {
    title: 'Client Testimonials & Reviews | TREVOTEK',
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

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

function getSlugFromPath(pathname) {
  const match = pathname.match(/^\/services\/([^/]+)\/?$/)
  return match ? match[1] : null
}

function getSolutionSlugFromPath(pathname) {
  const match = pathname.match(/^\/solutions\/([^/]+)\/?$/)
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
      if (normalizePath(pathname) !== '/') {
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

  const cleanPath = normalizePath(pathname)
  const serviceSlug = getSlugFromPath(cleanPath)
  const activeService = serviceSlug ? getServiceBySlug(serviceSlug) : null

  const solutionSlug = getSolutionSlugFromPath(cleanPath)
  const activeSolution = solutionSlug ? getSolutionBySlug(solutionSlug) : null

  const staticMeta = PAGE_META[cleanPath]

  useDocumentMeta({
    title: activeSolution
      ? activeSolution.metaTitle
      : activeService
        ? activeService.metaTitle
        : staticMeta?.title ??
          'TREVOTEK | Global Solutions Provider — Healthcare, Education, Digital Technology & Engineering',
    description: activeSolution
      ? activeSolution.metaDescription
      : activeService
        ? activeService.metaDescription
        : staticMeta?.description ??
          'Trevotek is a global solutions provider delivering healthcare, education, digital technology, engineering, procurement & sourcing, and project implementation worldwide.',
    keywords: activeSolution
      ? [activeSolution.primaryKeyword, ...activeSolution.secondaryKeywords].join(', ')
      : 'Global Solutions Provider, Healthcare Solutions, Education Solutions, Digital Technology, Engineering Solutions, Global Procurement Services, Project Implementation, Shopify, WordPress, React, Next.js, Mobile Apps',
    path: activeSolution ? `/solutions/${activeSolution.slug}/` : cleanPath,
    service: activeService,
    solution: activeSolution,
  })

  function renderMainContent() {
    if (cleanPath === '/solutions') {
      return (
        <SolutionsOverviewPage
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (activeSolution && SOLUTION_COMPONENTS[activeSolution.slug]) {
      const SolutionPage = SOLUTION_COMPONENTS[activeSolution.slug]
      return (
        <SolutionPage
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (activeService) {
      return <ServiceDetailPage service={activeService} onNavigate={navigate} />
    }
    if (cleanPath === '/custom-software-development') {
      return (
        <CustomSoftwarePage
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (SPECIALIZED_ROUTES.has(cleanPath)) {
      return (
        <SpecializedServicePage
          path={cleanPath}
          onNavigate={navigate}
          onOpenModal={() => setMeetingModalOpen(true)}
        />
      )
    }
    if (cleanPath === '/portfolio' || cleanPath === '/projects') {
      return <PortfolioPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (cleanPath === '/process') {
      return <ProcessPage />
    }
    if (cleanPath === '/about-us') {
      return <AboutUsPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (cleanPath === '/contact-us' || cleanPath === '/contact') {
      return <ContactUsPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (cleanPath === '/testimonials') {
      return <TestimonialsPage />
    }
    if (cleanPath === '/life-at-inceptives') {
      return <CareersPage onOpenModal={() => setMeetingModalOpen(true)} />
    }
    if (cleanPath === '/social-automation') {
      return <SocialAutomationPage />
    }

    return (
      <>
        <Hero />
        <TechStackWave />
        <TrustMarquee />
        <SolutionsOverviewSection onNavigate={navigate} />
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
      {meetingModalOpen && (
        <Suspense fallback={null}>
          <ScheduleMeetingModal
            open={meetingModalOpen}
            onClose={() => setMeetingModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
