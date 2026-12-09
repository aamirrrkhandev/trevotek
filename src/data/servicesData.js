import serviceBackendImg from '../assets/service-backend.webp'
import serviceDesignSystemImg from '../assets/service-design-system.webp'
import serviceEcommerceImg from '../assets/service-ecommerce.webp'
import serviceUiUxImg from '../assets/service-uiux.webp'
import serviceWebMobileImg from '../assets/service-web-mobile.webp'

export const SERVICES_CATALOG = [
  {
    slug: 'wordpress-development',
    name: 'WordPress Development',
    shortDesc: 'Custom themes, WooCommerce stores, speed optimization, and enterprise CMS.',
    badge: 'WordPress & WooCommerce',
    metaTitle: 'WordPress Development Services | Custom Themes & WooCommerce — TREVOTEK',
    metaDescription:
      'Enterprise WordPress development, custom Gutenberg blocks, WooCommerce stores, Core Web Vitals optimization, and secure CMS architecture by TREVOTEK.',
    heroTitle: 'Custom WordPress Development Built for',
    heroHighlight: 'Speed & Conversions',
    heroSubtitle:
      'We engineer bespoke WordPress websites, high-converting WooCommerce stores, and headless WordPress platforms with sub-second load times and enterprise security.',
    image: serviceEcommerceImg,
    metrics: [
      { value: '95+', label: 'Google PageSpeed Score' },
      { value: '<1.2s', label: 'Average Page Load Time' },
      { value: '200+', label: 'WordPress Sites Launched' },
      { value: '99.9%', label: 'Uptime & Security SLA' },
    ],
    challenges: [
      {
        title: 'Bloated Page Builders',
        description:
          'Generic templates slow down mobile rankings and hurt conversions. We build lean custom themes and native Gutenberg blocks.',
      },
      {
        title: 'Plugin Conflicts & Security',
        description:
          'Too many third-party plugins create vulnerabilities. We write clean custom PHP functionality with hardened security.',
      },
      {
        title: 'Weak Bilingual & SEO Setup',
        description:
          'We architect WPML/Polylang Arabic-English RTL sites with clean schema markup and technical SEO built in.',
      },
    ],
    deliverables: [
      {
        title: 'Custom Theme Engineering',
        description: 'Pixel-accurate Figma-to-WordPress builds without heavy page-builder bloat.',
      },
      {
        title: 'WooCommerce Storefronts',
        description: 'AED/USD multi-currency, Tabby/Tamara, Stripe, and automated shipping sync.',
      },
      {
        title: 'Headless WordPress + Next.js',
        description: 'Editorial WordPress CMS paired with blazing-fast React/Next.js frontends.',
      },
      {
        title: 'Core Web Vitals Tuning',
        description: 'Redis caching, CDN edge rules, WebP optimization, and database indexing.',
      },
      {
        title: 'Custom Plugin Development',
        description: 'Bespoke CRM, ERP, booking, and API integrations tailored to your workflow.',
      },
      {
        title: 'Managed Security & Care',
        description: 'Daily off-site backups, WAF hardening, and zero-downtime core updates.',
      },
    ],
    techStack: ['WordPress 6+', 'WooCommerce', 'PHP 8.3', 'Gutenberg Blocks', 'ACF Pro', 'Redis', 'Cloudflare', 'Yoast / RankMath'],
    process: [
      { step: '01', title: 'Audit & IA', desc: 'Map content types, SEO URLs, and conversion flows.' },
      { step: '02', title: 'Custom UI/UX', desc: 'Design clean mobile-first layouts in Figma.' },
      { step: '03', title: 'Lean Build', desc: 'Code custom blocks, CPTs, and payment integrations.' },
      { step: '04', title: 'Speed & Launch', desc: 'Tune Core Web Vitals, schema, and go live safely.' },
    ],
    faqs: [
      {
        question: 'Do you build custom WordPress themes instead of using pre-made templates?',
        answer:
          'Yes. Every TREVOTEK WordPress build uses clean custom code and lightweight Gutenberg blocks so your site loads under 1.2 seconds and scores 95+ on Core Web Vitals.',
      },
      {
        question: 'Can you integrate global payment gateways like Stripe, Tabby, Tamara, and Network International?',
        answer:
          'Yes. We configure WooCommerce with Tabby, Tamara, Stripe, Checkout.com, Network International, and Cash on Delivery (COD) with automated AED invoicing.',
      },
      {
        question: 'Do you support bilingual English and Arabic (RTL) WordPress websites?',
        answer:
          'Yes. We architect full RTL layouts with WPML or Polylang, synchronized menus, and localized SEO metadata for both English and Arabic.',
      },
      {
        question: 'How long does a custom WordPress website take to launch?',
        answer:
          'Corporate WordPress websites typically launch in 2 to 4 weeks, while custom WooCommerce stores take 3 to 6 weeks depending on integrations.',
      },
      {
        question: 'Will my marketing team be able to edit pages easily without a developer?',
        answer:
          'Yes. We build intuitive modular blocks so your team can update headlines, landing pages, blogs, and products in seconds.',
      },
    ],
  },
  {
    slug: 'shopify-development',
    name: 'Shopify Development',
    shortDesc: 'High-converting Shopify Plus stores, headless commerce, and CRO.',
    badge: 'Shopify & Shopify Plus',
    metaTitle: 'Shopify Development Agency | Custom Themes & Headless Commerce — TREVOTEK',
    metaDescription:
      'High-converting Shopify and Shopify Plus development, custom Liquid themes, Hydrogen headless storefronts, ERP sync, and global payment gateways.',
    heroTitle: 'High-Converting Shopify Stores Engineered to',
    heroHighlight: 'Scale Revenue',
    heroSubtitle:
      'From custom Shopify Liquid themes to headless Hydrogen storefronts, we build fast, conversion-focused e-commerce experiences with Tabby, Tamara, and ERP automation.',
    image: serviceWebMobileImg,
    metrics: [
      { value: '+140%', label: 'Average Conversion Lift' },
      { value: '1.6s', label: 'Mobile Storefront Speed' },
      { value: 'AED 40M+', label: 'Client GMV Processed' },
      { value: '99.99%', label: 'Checkout Reliability' },
    ],
    challenges: [
      {
        title: 'Low Mobile Conversion Rates',
        description:
          'Clunky themes lose mobile shoppers at cart. We design thumb-friendly slide-out carts and one-tap checkouts.',
      },
      {
        title: 'Manual Inventory & Courier Ops',
        description:
          'We automate Aramex, Fetchr, Quiqup, and ERP/POS inventory syncing directly with Shopify webhooks.',
      },
      {
        title: 'Limited Storefront Differentiation',
        description:
          'Standard templates look generic. We build bespoke Liquid sections or headless Next.js/Hydrogen storefronts.',
      },
    ],
    deliverables: [
      {
        title: 'Custom Shopify 2.0 Themes',
        description: 'Bespoke modular Liquid sections tailored to your brand identity.',
      },
      {
        title: 'Headless Shopify (Hydrogen)',
        description: 'Ultra-fast React/Next.js storefronts powered by Shopify Storefront API.',
      },
      {
        title: 'BNPL & Multi-Currency',
        description: 'Tabby, Tamara, Apple Pay, Stripe, and multi-currency geo-routing.',
      },
      {
        title: 'Custom Shopify Apps',
        description: 'Private Node.js/Remix apps for loyalty, bundles, and ERP synchronization.',
      },
      {
        title: 'Platform Migration',
        description: 'Zero-data-loss migration from WooCommerce, Magento, or OpenCart with 301 redirects.',
      },
      {
        title: 'CRO & Analytics Setup',
        description: 'GA4 enhanced e-commerce, Meta CAPI, TikTok Pixel, and A/B testing.',
      },
    ],
    techStack: ['Shopify Plus', 'Liquid 2.0', 'Hydrogen', 'Next.js', 'Tabby / Tamara', 'Meta CAPI', 'Klaviyo', 'Node.js'],
    process: [
      { step: '01', title: 'Store Audit', desc: 'Analyze funnel drop-offs, AOV, and catalog structure.' },
      { step: '02', title: 'CRO Design', desc: 'Craft high-converting product, cart, and checkout flows.' },
      { step: '03', title: 'Theme & Apps', desc: 'Develop custom Liquid sections, payments, and shipping.' },
      { step: '04', title: 'Launch & Scale', desc: 'QA checkout, pixels, redirects, and scale traffic.' },
    ],
    faqs: [
      {
        question: 'Can you migrate our existing WooCommerce or Magento store to Shopify without losing SEO?',
        answer:
          'Yes. We migrate all products, customers, order history, and map every legacy URL with clean 301 redirects so your Google rankings stay intact.',
      },
      {
        question: 'Do you integrate Tabby, Tamara, and worldwide courier dispatch?',
        answer:
          'Yes. We configure Tabby 4-split, Tamara, Apple Pay, COD rules, and automated shipping label dispatch for worldwide couriers.',
      },
      {
        question: 'What is the difference between a custom Liquid theme and Headless Shopify?',
        answer:
          'Custom Liquid themes are fast to launch and easy for teams to manage in Shopify OS 2.0, while Headless Shopify (Hydrogen/Next.js) unlocks sub-second transitions for high-volume brands.',
      },
      {
        question: 'Can you build bilingual English and Arabic Shopify storefronts?',
        answer:
          'Yes. We implement native Shopify Markets localization with proper Arabic RTL typography and localized checkout.',
      },
      {
        question: 'How quickly can a new Shopify store go live?',
        answer:
          'A custom-designed Shopify store typically launches in 3 to 5 weeks.',
      },
    ],
  },
  {
    slug: 'php-development',
    name: 'PHP & Laravel Development',
    shortDesc: 'Scalable custom web portals, SaaS backends, and REST/GraphQL APIs.',
    badge: 'PHP 8 & Laravel',
    metaTitle: 'PHP & Laravel Development Company | Custom Web Applications — TREVOTEK',
    metaDescription:
      'Enterprise PHP 8 and Laravel development for custom SaaS platforms, CRM/ERP portals, REST APIs, and legacy PHP modernization by TREVOTEK.',
    heroTitle: 'Robust PHP & Laravel Engineering for',
    heroHighlight: 'Enterprise Portals',
    heroSubtitle:
      'We build secure, maintainable PHP 8 and Laravel backends powering custom SaaS platforms, B2B portals, booking engines, and high-throughput APIs.',
    image: serviceBackendImg,
    metrics: [
      { value: 'PHP 8.3', label: 'Modern Strict Typing' },
      { value: '10M+', label: 'Daily API Requests Handled' },
      { value: '99.95%', label: 'Production Uptime' },
      { value: '40%', label: 'Faster Feature Delivery' },
    ],
    challenges: [
      {
        title: 'Aging Legacy PHP Codebases',
        description:
          'Outdated PHP 5/7 apps are slow and risky. We refactor and upgrade cleanly to PHP 8.3 and Laravel.',
      },
      {
        title: 'Disconnected Business Tools',
        description:
          'Manual spreadsheets slow teams down. We build unified Laravel portals syncing billing, CRM, and operations.',
      },
      {
        title: 'API Bottlenecks Under Load',
        description:
          'We optimize SQL queries, add Redis queues/Horizon workers, and scale horizontally on AWS.',
      },
    ],
    deliverables: [
      {
        title: 'Custom Laravel SaaS Apps',
        description: 'Multi-tenant architectures with role-based access and Stripe/global billing.',
      },
      {
        title: 'REST & GraphQL APIs',
        description: 'Documented, rate-limited APIs powering React web and mobile apps.',
      },
      {
        title: 'Custom CRM & ERP Portals',
        description: 'Tailored internal dashboards, invoicing, inventory, and reporting.',
      },
      {
        title: 'Legacy PHP Modernization',
        description: 'Zero-downtime migration from legacy PHP to clean Laravel architecture.',
      },
      {
        title: 'Queue & Worker Systems',
        description: 'Laravel Horizon, Redis jobs, PDF generation, and webhook processing.',
      },
      {
        title: 'Automated Testing & CI/CD',
        description: 'PHPUnit/Pest test suites with automated zero-downtime deployments.',
      },
    ],
    techStack: ['PHP 8.3', 'Laravel 11', 'MySQL', 'PostgreSQL', 'Redis', 'Laravel Horizon', 'Docker', 'AWS'],
    process: [
      { step: '01', title: 'Domain Modeling', desc: 'Design clean database schemas and API contracts.' },
      { step: '02', title: 'Core Architecture', desc: 'Set up auth, multi-tenancy, and CI/CD pipelines.' },
      { step: '03', title: 'Sprint Delivery', desc: 'Build modules with automated Pest/PHPUnit tests.' },
      { step: '04', title: 'Scale & Monitor', desc: 'Deploy with Redis caching and real-time observability.' },
    ],
    faqs: [
      {
        question: 'Why choose Laravel for custom web portals and SaaS backends?',
        answer:
          'Laravel offers rapid, battle-tested development with built-in authentication, queues, caching, and clean MVC structure — keeping long-term maintenance costs low.',
      },
      {
        question: 'Can you upgrade our older PHP application without breaking live users?',
        answer:
          'Yes. We use incremental strangler-fig migrations and automated test suites so you can modernize to PHP 8.3 / Laravel with zero downtime.',
      },
      {
        question: 'Can Laravel serve as the backend for our React or mobile apps?',
        answer:
          'Yes. We build clean REST and GraphQL APIs using Laravel Sanctum/Passport to power React web apps and iOS/Android mobile apps.',
      },
      {
        question: 'How do you secure PHP applications against OWASP vulnerabilities?',
        answer:
          'We enforce parameterized Eloquent queries, strict validation, CSRF/XSS protection, encrypted secrets, and regular dependency audits.',
      },
      {
        question: 'Do we receive full ownership of the PHP/Laravel source code?',
        answer:
          'Yes, 100% of the repository, database migrations, and documentation belong to you.',
      },
    ],
  },
  {
    slug: 'java-development',
    name: 'Java Enterprise Development',
    shortDesc: 'Mission-critical Spring Boot microservices, fintech, and high-load backends.',
    badge: 'Java & Spring Boot',
    metaTitle: 'Java Enterprise Development | Spring Boot Microservices — TREVOTEK',
    metaDescription:
      'Mission-critical Java and Spring Boot development for fintech, banking, telecom, and enterprise microservices architectures by TREVOTEK.',
    heroTitle: 'Mission-Critical Java Systems Built for',
    heroHighlight: 'Enterprise Scale',
    heroSubtitle:
      'We architect fault-tolerant Java 21 and Spring Boot microservices for banking, fintech, logistics, and high-concurrency enterprise platforms.',
    image: serviceBackendImg,
    metrics: [
      { value: 'Java 21', label: 'LTS Virtual Threads' },
      { value: '99.99%', label: 'High-Availability SLA' },
      { value: '<20ms', label: 'P95 API Latency' },
      { value: '100%', label: 'Client IP Ownership' },
    ],
    challenges: [
      {
        title: 'Monolith Scaling Limits',
        description:
          'Tightly coupled monoliths stall deployments. We decompose them into resilient Spring Boot microservices.',
      },
      {
        title: 'Strict Security & Compliance',
        description:
          'Fintech and enterprise platforms demand audit trails, OAuth2/OIDC, and encrypted data pipelines.',
      },
      {
        title: 'High-Concurrency Bottlenecks',
        description:
          'We leverage Java 21 virtual threads, Kafka event streaming, and distributed caching.',
      },
    ],
    deliverables: [
      {
        title: 'Spring Boot Microservices',
        description: 'Cloud-native, independently deployable services with OpenAPI specs.',
      },
      {
        title: 'Event-Driven Kafka Systems',
        description: 'Real-time transaction processing, notifications, and audit logs.',
      },
      {
        title: 'Fintech & Payment Engines',
        description: 'Idempotent ledger systems, KYC integrations, and reconciliation.',
      },
      {
        title: 'Kubernetes & Cloud Native',
        description: 'Dockerized Spring services orchestrated on AWS EKS / Kubernetes.',
      },
      {
        title: 'Enterprise Security & SSO',
        description: 'Keycloak, OAuth2, JWT, role-based permissions, and compliance logging.',
      },
      {
        title: 'Legacy Java Modernization',
        description: 'Upgrade Java 8/JEE monoliths to modern Spring Boot 3 & Java 21.',
      },
    ],
    techStack: ['Java 21', 'Spring Boot 3', 'Spring Cloud', 'Apache Kafka', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS EKS'],
    process: [
      { step: '01', title: 'System Blueprint', desc: 'Define bounded contexts, SLAs, and security posture.' },
      { step: '02', title: 'Service Design', desc: 'Design event schemas, APIs, and database partitioning.' },
      { step: '03', title: 'Engineering', desc: 'Deliver Spring Boot services with integration tests.' },
      { step: '04', title: 'Production Ops', desc: 'Deploy on Kubernetes with Prometheus/Grafana alerts.' },
    ],
    faqs: [
      {
        question: 'When should an enterprise choose Java & Spring Boot over Node.js or PHP?',
        answer:
          'Java 21 with Spring Boot excels in high-concurrency fintech, banking, ERP, and mission-critical systems requiring strict typing, multi-threading, and long-term stability.',
      },
      {
        question: 'Do you build event-driven architectures with Apache Kafka?',
        answer:
          'Yes. We design Kafka-backed event pipelines for real-time payments, inventory updates, and distributed microservice communication.',
      },
      {
        question: 'Can you modernize our legacy Java 8 or J2EE application?',
        answer:
          'Yes. We incrementally migrate legacy Java systems to Java 21 LTS and Spring Boot 3 with full automated test coverage.',
      },
      {
        question: 'How do you handle security and compliance for fintech workloads?',
        answer:
          'We implement OAuth2/OIDC, encrypted fields, immutable audit logs, and OWASP ASVS controls aligned with worldwide standards.',
      },
      {
        question: 'Do you provide dedicated Java engineers for ongoing sprints?',
        answer:
          'Yes, you can engage a dedicated senior Java squad on a flexible monthly sprint retainer.',
      },
    ],
  },
  {
    slug: 'react-development',
    name: 'React & Next.js Development',
    shortDesc: 'Blazing-fast SPAs, SEO-ready Next.js apps, and interactive SaaS dashboards.',
    badge: 'React 19 & Next.js',
    metaTitle: 'React & Next.js Development Company | Modern Web Apps — TREVOTEK',
    metaDescription:
      'Custom React and Next.js web application development for SaaS dashboards, SEO-ready marketing platforms, and real-time web portals by TREVOTEK.',
    heroTitle: 'Interactive React & Next.js Apps Built for',
    heroHighlight: 'Instant Speed',
    heroSubtitle:
      'We engineer fluid React 19 interfaces, server-rendered Next.js web platforms, and scalable design systems that deliver 60fps user experiences.',
    image: serviceUiUxImg,
    metrics: [
      { value: '60fps', label: 'Fluid UI Interactions' },
      { value: '98/100', label: 'Lighthouse Performance' },
      { value: '3.2x', label: 'Faster Time-to-Interactive' },
      { value: '100%', label: 'TypeScript Coverage' },
    ],
    challenges: [
      {
        title: 'Slow Client-Side Bundles',
        description:
          'Heavy SPAs hurt SEO and bounce rates. We use Next.js SSR/ISR and code splitting for instant first paint.',
      },
      {
        title: 'Inconsistent UI Across Teams',
        description:
          'We build reusable Tailwind + TypeScript component libraries documented for your entire team.',
      },
      {
        title: 'Complex State & Real-Time Data',
        description:
          'We architect clean WebSocket, React Query, and optimistic UI flows for data-heavy SaaS dashboards.',
      },
    ],
    deliverables: [
      {
        title: 'SaaS Dashboards & Portals',
        description: 'Data-rich analytics, real-time tables, and interactive workflows.',
      },
      {
        title: 'Next.js SEO Web Platforms',
        description: 'Server-rendered pages with dynamic meta tags and JSON-LD schema.',
      },
      {
        title: 'Design Systems in React',
        description: 'Accessible, token-driven Tailwind CSS & Radix component libraries.',
      },
      {
        title: 'API & AI Streaming UIs',
        description: 'Real-time AI chat, streaming responses, and interactive canvases.',
      },
      {
        title: 'Performance Optimization',
        description: 'Bundle trimming, Core Web Vitals tuning, and edge caching.',
      },
      {
        title: 'Automated E2E Testing',
        description: 'Playwright & Vitest coverage for rock-solid releases.',
      },
    ],
    techStack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'TanStack Query', 'Playwright', 'Vercel / AWS'],
    process: [
      { step: '01', title: 'UX & Component Map', desc: 'Break UI into reusable atomic components.' },
      { step: '02', title: 'Design System', desc: 'Establish typography, tokens, and responsive grids.' },
      { step: '03', title: 'React Engineering', desc: 'Build accessible TypeScript components & state.' },
      { step: '04', title: 'Vitals & Launch', desc: 'Optimize bundle size, SEO schema, and deploy.' },
    ],
    faqs: [
      {
        question: 'Should we choose Next.js or a Vite React SPA?',
        answer:
          'If SEO, fast initial load, and marketing pages matter, Next.js SSR/ISR is ideal. For authenticated internal portals and dashboards, Vite + React is ultra-snappy.',
      },
      {
        question: 'Do you write all React code in TypeScript?',
        answer:
          'Yes. TypeScript prevents runtime bugs, improves IDE autocomplete, and makes scaling large React codebases effortless.',
      },
      {
        question: 'Can React connect to our existing PHP, Java, or Node.js backend?',
        answer:
          'Yes. We integrate React frontends seamlessly with any REST, GraphQL, or WebSocket API.',
      },
      {
        question: 'How do you ensure React apps rank well on Google?',
        answer:
          'We use server-side rendering, semantic HTML, clean canonical URLs, dynamic meta titles/descriptions, and structured JSON-LD schema.',
      },
      {
        question: 'Can you redesign and modernize an existing React codebase?',
        answer:
          'Yes. We audit performance bottlenecks, upgrade dependencies, and modernize the UI without disrupting live users.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    shortDesc: 'Native iOS, Android, and Flutter apps built for millions of users.',
    badge: 'iOS, Android & Flutter',
    metaTitle: 'Mobile App Development Company | iOS, Android & Flutter — TREVOTEK',
    metaDescription:
      'Custom iOS, Android, Flutter, and React Native mobile app development for fintech, e-commerce, booking, and enterprise platforms by TREVOTEK.',
    heroTitle: 'Native & Cross-Platform Mobile Apps Built for',
    heroHighlight: 'Daily Engagement',
    heroSubtitle:
      'From Swift and Kotlin native apps to unified Flutter builds, we create 60fps mobile experiences with FaceID, Apple Pay, Tabby, and real-time sync.',
    image: serviceDesignSystemImg,
    metrics: [
      { value: '4.9★', label: 'App Store & Play Rating' },
      { value: '85K+', label: 'Active Users Scaled' },
      { value: '99.9%', label: 'Crash-Free Sessions' },
      { value: '2x', label: 'Faster Launch with Flutter' },
    ],
    challenges: [
      {
        title: 'High Development Cost for Both OS',
        description:
          'Flutter & React Native let you launch on iOS and Android from one codebase with native-grade performance.',
      },
      {
        title: 'App Store & Play Store Rejections',
        description:
          'We handle Apple & Google compliance, privacy manifests, and smooth store approvals.',
      },
      {
        title: 'Slow Offline & Real-Time Sync',
        description:
          'We engineer local caching, push notifications, and optimistic updates for unreliable networks.',
      },
    ],
    deliverables: [
      {
        title: 'Flutter & React Native Apps',
        description: 'Single-codebase iOS & Android apps with smooth 60fps animations.',
      },
      {
        title: 'Native Swift & Kotlin',
        description: 'Maximum hardware performance for ARKit, HealthKit, and fintech.',
      },
      {
        title: 'Biometrics & Global Payments',
        description: 'FaceID, TouchID, Apple Pay, Google Pay, Tabby, and Stripe.',
      },
      {
        title: 'Real-Time Tracking & Maps',
        description: 'Live driver tracking, geofencing, and booking calendars.',
      },
      {
        title: 'Push & In-App Messaging',
        description: 'Targeted Firebase FCM, APNs, and WhatsApp notification flows.',
      },
      {
        title: 'App Store Deployment',
        description: 'Full store optimization, screenshots, TestFlight, and release management.',
      },
    ],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Stripe / Apple Pay', 'GraphQL', 'AWS'],
    process: [
      { step: '01', title: 'Product Flow', desc: 'Map user journeys, offline states, and permissions.' },
      { step: '02', title: 'Mobile UI/UX', desc: 'Design thumb-friendly iOS & Material interfaces.' },
      { step: '03', title: 'App Engineering', desc: 'Build features with weekly TestFlight/APK previews.' },
      { step: '04', title: 'Store Launch', desc: 'Pass Apple/Google review and monitor crashlytics.' },
    ],
    faqs: [
      {
        question: 'Should I build a Native iOS/Android app or choose Flutter?',
        answer:
          'Choose Flutter or React Native to launch simultaneously on iOS & Android up to 40% faster. Choose Native Swift/Kotlin if you rely heavily on ARKit, LiDAR, or specialized hardware.',
      },
      {
        question: 'Do you handle Apple App Store and Google Play Store submission?',
        answer:
          'Yes. We manage TestFlight beta builds, store screenshots, privacy declarations, and full App Store / Play Store approval.',
      },
      {
        question: 'Can you integrate Apple Pay, Tabby, and push notifications?',
        answer:
          'Yes. All our mobile apps support native Apple Pay, Google Pay, Tabby/Tamara, FaceID, and rich push notifications.',
      },
      {
        question: 'How long does it take to build a mobile app MVP?',
        answer:
          'A focused mobile MVP typically takes 6 to 10 weeks from UX prototype to TestFlight.',
      },
      {
        question: 'Do you provide post-launch maintenance and OS updates?',
        answer:
          'Yes. We offer ongoing SLA plans covering iOS/Android OS updates, crash monitoring, and new feature sprints.',
      },
    ],
  },
]

export function getServiceBySlug(slug) {
  return SERVICES_CATALOG.find((s) => s.slug === slug) ?? null
}
