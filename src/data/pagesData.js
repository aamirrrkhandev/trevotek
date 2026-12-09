import heroAgencyImg from '../assets/hero-agency.webp'
import serviceBackendImg from '../assets/service-backend.webp'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceEcommerceImg from '../assets/service-ecommerce.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'

export const TRUST_BRANDS = [
  'DPS Airem',
  'Halwar Group',
  'MyTango',
  'PrimeVault GCC',
  'Desert Bloom',
  'StakBread',
  'TheLogoCraft',
  'Apex Health',
]

export const INDUSTRY_SECTORS = [
  {
    id: 'fintech',
    label: 'Fintech',
    title: 'Compliant Fintech & Digital Banking',
    description:
      'High-frequency trading portals, e-wallets, instant payment integrations, and automated KYC/AML compliance engineered for modern financial institutions.',
    capabilities: ['MAS TRM Guidelines', 'Real-Time Ledgers', 'Biometric Auth', 'Multi-Currency FX'],
    image: serviceUiUxImg,
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    title: 'HIPAA & Telehealth EHR Platforms',
    description:
      'Connected patient apps, clinic scheduling, encrypted electronic health records, and video consultation workflows.',
    capabilities: ['HIPAA & PDPA Ready', 'HL7 / FHIR APIs', 'Telehealth Video', 'e-Prescriptions'],
    image: serviceDesignSystemImg,
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    title: 'Headless Commerce & Omnichannel Retail',
    description:
      'Sub-second Shopify Plus, WooCommerce, and custom storefronts with BNPL, multi-warehouse sync, and localized checkouts.',
    capabilities: ['Headless Storefronts', 'ERP & POS Sync', 'BNPL Payments', '99.99% Peak Uptime'],
    image: serviceEcommerceImg,
  },
  {
    id: 'logistics',
    label: 'Logistics',
    title: 'Fleet Tracking & Smart Supply Chain',
    description:
      'Real-time GPS fleet telemetry, warehouse barcode automation, customs workflows, and predictive route optimization.',
    capabilities: ['Live GPS Telemetry', 'Offline Field Apps', 'Route AI', 'Warehouse ERP'],
    image: serviceBackendImg,
  },
  {
    id: 'education',
    label: 'Education',
    title: 'Enterprise LMS & Interactive EdTech',
    description:
      'Scalable virtual classrooms, adaptive assessments, certification portals, and video streaming platforms.',
    capabilities: ['Live Virtual Classrooms', 'SCORM / xAPI', 'AI Grading', 'Student Portals'],
    image: serviceWebMobileImg,
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    title: 'PropTech Portals & Smart Building Systems',
    description:
      'Interactive property marketplaces, CRM lead routing, virtual 3D tours, and automated lease management.',
    capabilities: ['Map Search Engines', 'Tenant Portals', 'CRM Automation', 'Document Signing'],
    image: heroAgencyImg,
  },
  {
    id: 'travel',
    label: 'Travel & Hospitality',
    title: 'Booking Engines & Guest Experience Apps',
    description:
      'Multi-supplier GDS integrations, mobile check-in, loyalty wallets, and dynamic pricing engines.',
    capabilities: ['GDS & OTA APIs', 'Mobile Check-In', 'Loyalty Wallets', 'Multi-Language'],
    image: serviceWebMobileImg,
  },
]

export const REGULATORY_STANDARDS = [
  {
    code: 'ISO 9001:2015',
    title: 'Quality Management',
    desc: 'Standardized engineering delivery, peer code reviews, and documented QA processes.',
  },
  {
    code: 'HIPAA',
    title: 'Healthcare Data Privacy',
    desc: 'End-to-end encrypted patient records, audit trails, and role-based access control.',
  },
  {
    code: 'ISO 27001 ISMS',
    title: 'Information Security',
    desc: 'Zero-trust cloud infrastructure, vulnerability scanning, and strict data governance.',
  },
  {
    code: 'PCI DSS Validated',
    title: 'Payment Security',
    desc: 'Tokenized card flows and secure integrations with Stripe, Checkout.com, and PayNow.',
  },
]

export const TAILORED_SOLUTIONS = [
  { title: 'Online Marketplaces', desc: 'Multi-vendor payouts, escrow, and real-time inventory.' },
  { title: 'Partner Portals', desc: 'Self-service onboarding, deal registration, and analytics.' },
  { title: 'Internal ERP / Operations', desc: 'Unified finance, procurement, and approval workflows.' },
  { title: 'Inventory Systems', desc: 'Barcode/RFID tracking across global warehouses.' },
  { title: 'Workforce Portals', desc: 'GPS geofenced attendance, shift rosters, and payroll.' },
  { title: 'BI Dashboards', desc: 'Real-time executive KPIs and predictive forecasting.' },
]

export const PROCESS_PHASES = [
  { step: '01', title: 'Discovery', desc: 'Stakeholder workshops, user journeys, and technical scoping.' },
  { step: '02', title: 'System Architecture', desc: 'Cloud topology, database schemas, and API contracts.' },
  { step: '03', title: 'UI/UX Prototyping', desc: 'Interactive Figma wireframes and design systems.' },
  { step: '04', title: 'Agile Sprints', desc: 'Two-week engineering sprints with live staging demos.' },
  { step: '05', title: 'QA & Penetration Testing', desc: 'Automated E2E suites, load testing, and OWASP audits.' },
  { step: '06', title: 'Cloud Deployment', desc: 'Zero-downtime CI/CD rollout and 24/7 observability.' },
]

export const PRICING_MODELS = [
  {
    name: 'MVP Validation',
    tag: '4–8 Weeks',
    price: 'From $12,000',
    desc: 'Rapidly validate product-market fit with a production-ready core application.',
    features: ['Discovery & UI/UX Prototype', 'Core Web or Mobile MVP', 'Cloud Setup & Analytics'],
  },
  {
    name: 'Dedicated Pod',
    tag: 'Monthly Retainer',
    price: 'From $8,500 / mo',
    desc: 'Embedded senior engineers, UI/UX designer, and QA working exclusively on your roadmap.',
    features: ['Full-Stack Squad', 'Weekly Sprint Demos', 'Direct Slack & Jira Access'],
  },
  {
    name: 'Enterprise Modernization',
    tag: 'Custom Scope',
    price: 'Custom Quote',
    desc: 'Legacy monolith migration to microservices, cloud-native scaling, and compliance.',
    features: ['Architecture Audit', 'Zero-Downtime Migration', 'ISO / SOC2 Alignment'],
  },
  {
    name: 'Fixed Milestone',
    tag: 'Fixed Budget',
    price: 'Milestone-Based',
    desc: 'Clearly defined scope, timeline, and deliverables with guaranteed milestone pricing.',
    features: ['Fixed Scope & Timeline', '100% IP Ownership', '90-Day Post-Launch Warranty'],
  },
]

export const PORTFOLIO_ITEMS = [
  {
    id: 'dps-airem',
    category: 'Logistics',
    title: 'DPS Airem',
    subtitle: 'Digitizing Workforce Management Across Operational Sites',
    metrics: '90% manual paperwork reduced | Real-time GPS geofencing',
    stack: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    image: serviceBackendImg,
  },
  {
    id: 'chiro-care',
    category: 'Health',
    title: 'State of the Art Chiropractic',
    subtitle: 'Telehealth EHR & Patient Portal Beyond the Clinic',
    metrics: '60% less scheduling admin | 40% telehealth growth',
    stack: ['Flutter', 'React', 'Stripe', 'HIPAA Cloud'],
    image: serviceDesignSystemImg,
  },
  {
    id: 'stakbread',
    category: 'Shopify',
    title: 'StakBread',
    subtitle: 'Shoppable Social Commerce & Instant Checkout Platform',
    metrics: '+185% mobile conversion | 1.4s page load',
    stack: ['Shopify Plus', 'Next.js', 'Tailwind CSS', 'Slow Motion UI'],
    image: serviceEcommerceImg,
  },
  {
    id: 'primevault',
    category: 'Fintech',
    title: 'PrimeVault GCC',
    subtitle: 'Biometric Wealth & Asset Management Platform',
    metrics: '85,000+ active users | 99.99% uptime',
    stack: ['iOS', 'Android', 'Flutter', 'Java Spring'],
    image: serviceUiUxImg,
  },
  {
    id: 'alnoor-wp',
    category: 'WordPress',
    title: 'Al Noor Corporate',
    subtitle: 'Custom WordPress, HTML, CSS, PHP & Bootstrap Portal',
    metrics: '96/100 PageSpeed | +210% organic traffic',
    stack: ['WordPress', 'PHP', 'HTML', 'CSS', 'Bootstrap'],
    image: serviceWebMobileImg,
  },
  {
    id: 'thelogocraft',
    category: 'SaaS',
    title: 'TheLogoCraft',
    subtitle: 'AI Creative SaaS on React, Next.js & Tailwind CSS',
    metrics: '+320% organic lift | Page 1 rankings',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'OpenAI'],
    image: heroAgencyImg,
  },
]

export const TESTIMONIALS_LIST = [
  {
    quote:
      'Their engineering squad delivered our enterprise workforce platform ahead of schedule and cut manual reporting by 90%.',
    author: 'Operations Director',
    company: 'DPS Airem · Worldwide',
    platform: 'Clutch Verified',
  },
  {
    quote:
      'Our headless Shopify and Next.js storefront launched in 4 weeks with sub-second speed and doubled mobile conversions.',
    author: 'Founder & CEO',
    company: 'Desert Bloom Luxury · Dubai',
    platform: 'Google 5.0★',
  },
  {
    quote:
      'From telehealth video flows to HIPAA-ready architecture, the team operated like our own in-house engineering department.',
    author: 'Clinical Managing Partner',
    company: 'State of the Art Chiropractic',
    platform: 'GoodFirms Verified',
  },
]

export const SPECIALIZED_PAGES = {
  '/mobile-app-development': {
    badge: 'Mobile Engineering',
    title: 'Native iOS, Android & Cross-Platform',
    highlight: 'Mobile App Development',
    subtitle:
      'End-to-end mobile app lifecycle from concept and wireframing to App Store & Google Play compliance, offline-first sync, and 60fps performance.',
    image: serviceWebMobileImg,
    highlights: [
      { title: 'Native iOS (Swift & SwiftUI)', desc: 'ARKit, FaceID, Apple Pay, and hardware-level speed.' },
      { title: 'Native Android (Kotlin)', desc: 'Jetpack Compose, background services, and broad device parity.' },
      { title: 'Flutter & React Native', desc: 'Unified codebase delivering 40% faster time-to-market.' },
      { title: 'Offline-First Sync & Push', desc: 'Resilient SQLite/Realm local storage with instant cloud sync.' },
    ],
  },
  '/blockchain-development': {
    badge: 'Web3 & Distributed Ledgers',
    title: 'Enterprise Blockchain &',
    highlight: 'Web3 Development',
    subtitle:
      'Audited smart contracts, DeFi protocols, tokenomics, decentralized applications (dApps), and multi-chain infrastructure across Ethereum, Solana, Polygon, and Arbitrum.',
    image: serviceBackendImg,
    highlights: [
      { title: 'Smart Contract Engineering', desc: 'Gas-optimized Solidity & Rust contracts with formal audits.' },
      { title: 'DeFi & Tokenization', desc: 'Staking, RWA tokenization, liquidity pools, and governance.' },
      { title: 'Multi-Chain dApps', desc: 'Ethereum, Solana, Polygon, and Arbitrum wallet & RPC integration.' },
      { title: 'Security & Auditing', desc: 'Automated static analysis, fuzzing, and penetration testing.' },
    ],
  },
  '/ai-development-services': {
    badge: 'AI & Intelligent Automation',
    title: 'Generative AI, LLMs &',
    highlight: 'Autonomous Agents',
    subtitle:
      'Custom LLM fine-tuning, private RAG knowledge pipelines, multi-agent workflows, computer vision, and predictive analytics built for enterprise ROI.',
    image: serviceUiUxImg,
    highlights: [
      { title: 'Private RAG Pipelines', desc: 'Connect enterprise docs & SQL databases to grounded AI copilots.' },
      { title: 'Multi-Agent Workflows', desc: 'Autonomous agents automating support, triage, and back-office ops.' },
      { title: 'LLM Fine-Tuning & Evals', desc: 'Domain-adapted models with strict guardrails and latency budgets.' },
      { title: 'Computer Vision & Predictive AI', desc: 'OCR, quality inspection, and demand forecasting.' },
    ],
  },
  '/product-strategy': {
    badge: 'Product Strategy & Consulting',
    title: 'Strategic Discovery &',
    highlight: 'MVP Roadmapping',
    subtitle:
      'De-risk your investment with structured discovery sprints, MVP scoping, user journey mapping, technical feasibility audits, and product-market fit roadmaps.',
    image: serviceDesignSystemImg,
    highlights: [
      { title: '2-Week Discovery Sprints', desc: 'Validate core assumptions before writing production code.' },
      { title: 'User Journey Mapping', desc: 'Interactive Figma prototypes tested with real target users.' },
      { title: 'Technical Feasibility Audits', desc: 'Architecture blueprints, build-vs-buy analysis, and cost modeling.' },
      { title: 'Product-Market Fit Roadmaps', desc: 'Phased release plans aligned with investor and revenue milestones.' },
    ],
  },
  '/product-support': {
    badge: '24/7 SLA & DevOps',
    title: 'Enterprise Product Support &',
    highlight: 'Managed Maintenance',
    subtitle:
      'Keep mission-critical applications fast, secure, and resilient with 24/7 SLA uptime monitoring, security patch management, CI/CD automation, and database tuning.',
    image: serviceBackendImg,
    highlights: [
      { title: '24/7 Uptime & Observability', desc: 'Real-time alerting, APM tracing, and rapid incident response.' },
      { title: 'Security Patch Management', desc: 'Zero-day vulnerability patching and dependency upgrades.' },
      { title: 'DevOps & CI/CD Pipelines', desc: 'Automated rollbacks, blue-green deploys, and Docker/K8s care.' },
      { title: 'Database & Query Tuning', desc: 'PostgreSQL/MySQL indexing, read replicas, and backup drills.' },
    ],
  },
}
