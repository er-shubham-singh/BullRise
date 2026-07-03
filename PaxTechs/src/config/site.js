// PaxTechs Site Configuration and Static Content

export const siteConfig = {
  name: "PaxTechs",
  title: "PaxTechs - Premium Tech Services & Financial Systems",
  description: "At PaxTechs, we engineer custom software, low-latency trading engines, secure payment portals, scalable apps, SEO setups, and professional video systems to scale your business.",
  logoText: "PAXTECHS",
  contact: {
    email: "info@paxtechs.com",
    phone: "+1 (555) 729-8324",
    address: "789 Innovation Boulevard, Suite 300, New York, NY 10005",
  },
  social: {
    twitter: "https://twitter.com/paxtechs",
    facebook: "https://facebook.com/paxtechs",
    instagram: "https://instagram.com/paxtechs",
    linkedin: "https://linkedin.com/company/paxtechs",
  },
  
  // Navigation Menus
  nav: [
    { label: "Company", href: "/about" },
    { label: "Web Dev", href: "/services/website-development" },
    { label: "App Developer", href: "/services/app-developer-on-demand" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "Creative & Brand", href: "/services/creative-branding" },
    { label: "IT & Engineering", href: "/services/it-technology" },
    { label: "Support", href: "/support" },
  ],
  
  // Statistics for Home Page
  stats: [
    { value: "350+", label: "SYSTEMS DEPLOYED" },
    { value: "$5.8M+", label: "CLIENT REVENUE GENERATED" },
    { value: "40+", label: "TRADING BOTS LIVE" },
    { value: "99.99%", label: "API UPTIME" },
  ],

  // FAQ items
  faqs: [
    {
      question: "What specific tech services does PaxTechs offer?",
      answer: "We engineer professional custom software. Our core areas are Trading Solutions (algorithmic engines, exchange APIs), Financial Systems (payment rails, portfolio analytics), App & Web Development (Next.js, Node.js, React Native), UI/UX design (brand systems, modern web layouts), SEO & Growth (speed tuning, optimization), and Video Systems (automated editing pipelines, CMS platforms)."
    },
    {
      question: "Can you build custom trading bots and integrate financial APIs?",
      answer: "Yes, our team specializes in building high-frequency trading bots, technical indicator automation, broker integrations (MetaTrader, Interactive Brokers, Binance), and secure payment processing pipelines (Stripe, Plaid, Razorpay)."
    },
    {
      question: "How do you guarantee scalability and data security?",
      answer: "We design cloud-native systems with military-grade encryption (AES-256), stateless load balancing, Redis caching, and robust security headers to protect sensitive user credentials and transaction flows."
    },
    {
      question: "Do you offer post-project launch maintenance packages?",
      answer: "Yes, we support our clients with proactive server maintenance, regular api audits, infrastructure monitoring, and code iterations to ensure your business services remain reliable 24/7."
    }
  ],

  // Client Testimonials
  testimonials: [
    {
      company: "QUANT-FUND",
      quote: "PaxTechs built our algorithmic trading platform from the ground up. Their understanding of low-latency order routing and exchange web-sockets was phenomenal.",
      author: "Piyush Bisht",
      role: "Managing Director",
      avatar: "/team/member1.jpg"
    },
    {
      company: "STRIPE",
      quote: "The payment automation portal developed by PaxTechs has significantly cut down client checkout disputes. Their integration practices are clean, professional, and secure.",
      author: "David Vance",
      role: "VP of Integrations",
      avatar: "/team/member2.jpg"
    },
    {
      company: "MICROSOFT",
      quote: "Stunning work on our customer dashboard. They brought next-level animations and speed with Next.js, and our active user interaction score grew by 42%.",
      author: "Elena Petrova",
      role: "UX Lead",
      avatar: "/team/member3.jpg"
    }
  ],

  // Services detailed details
  services: [
    {
      id: "website-development",
      title: "Website & Web App Development",
      icon: "Code",
      description: "Bespoke web applications, responsive websites, e-commerce stores, custom CMS, and high-end UI/UX designs.",
      details: [
        "Website Development - Custom Clean CODING",
        "Custom Web Application Development & SaaS Portals",
        "E-Commerce Website Development (Custom, Shopify, WooCommerce)",
        "WordPress & Framer Modern Development",
        "Responsive Website Design & Premium Landing Page Design",
        "Premium UI/UX Designing & Interactive Prototyping"
      ]
    },
    {
      id: "custom-software",
      title: "Custom Software Development",
      icon: "Layers",
      description: "Enterprise-grade custom software, database scaling, and clean modular architectures for operational growth.",
      details: [
        "Bespoke Enterprise Resource Planning (ERP) Modules",
        "Automated Customer Relationship Management (CRM) Systems",
        "Database scaling, clustering, and cloud syncing pipelines",
        "Cross-platform core engineering with clean modular architecture"
      ]
    },
    {
      id: "mobile-apps",
      title: "Native Mobile App Development",
      icon: "Smartphone",
      description: "Native iOS and Android mobile app engineering using Swift, SwiftUI, Kotlin, and Jetpack Compose.",
      details: [
        "Native iOS App programming with Swift & SwiftUI",
        "Native Android App programming with Kotlin & Jetpack Compose",
        "Device sensors, background workers, and geofencing systems",
        "High-performance offline storage and local DB indexing"
      ]
    },
    {
      id: "cross-platform",
      title: "Cross-Platform Mobile Apps",
      icon: "Activity",
      description: "Robust hybrid mobile apps built with React Native and Flutter for single-codebase multi-platform delivery.",
      details: [
        "React Native hybrid apps with native performance bridges",
        "Flutter app development using Dart for multi-platform single-base builds",
        "Shared state management (Redux, Zustand, Bloc) optimization",
        "UI/UX component matching across Android and iOS screen aspect ratios"
      ]
    },
    {
      id: "saas-development",
      title: "SaaS Application Development",
      icon: "Cpu",
      description: "Full-stack SaaS architectures with secure multi-tenant isolation, usage trackers, and subscription checkouts.",
      details: [
        "Multi-tenant database structures & secure row-level isolation",
        "SaaS subscription management (Stripe Billing, checkout flows)",
        "API rate-limiting, tenant dashboard analytics, and usage tracking",
        "Scalable serverless backend microservices (AWS Lambda, GCP Functions)"
      ]
    },
    {
      id: "software-integration",
      title: "Software Integration Development",
      icon: "GitBranch",
      description: "Real-time sync of enterprise apps, APIs, legacy modernization, and background queue processors.",
      details: [
        "Third-party REST/GraphQL API bridge synchronization",
        "Legacy system modernization and database pipeline refactoring",
        "Webhook triggers, queue handlers (RabbitMQ, BullMQ), and event brokers",
        "Middleware security credentials verification and IAM integrations"
      ]
    },
    {
      id: "ai-development",
      title: "AI & Machine Learning Development",
      icon: "Sparkles",
      description: "Enterprise AI integrations, LLM fine-tuning, RAG setups, chatbots, and automated analytics models.",
      details: [
        "Large Language Model (LLM) fine-tuning and prompt engineering",
        "Retrieval-Augmented Generation (RAG) system vector store setups",
        "Computer vision image classification and OCR character recognition",
        "Automated decision models, predictive analytics, and chatbot flows"
      ]
    },
    {
      id: "app-store-deployment",
      title: "App Store Deployment & ASO",
      icon: "Rocket",
      description: "Full App Store and Google Play publishing pipelines, metadata optimization, and crash diagnostics setups.",
      details: [
        "App Store Connect & Google Play Console setup",
        "App Store Optimization (ASO) keyword metadata scoping",
        "Screenshots creative design and video demo editing",
        "SLA post-release store compliance verification and crash reporting"
      ]
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing Services",
      icon: "Megaphone",
      description: "Scale organic growth, capture search clicks, and convert leads with performance PPC ads and AEO models.",
      details: [
        "Search Engine Optimization (SEO) - Local, Technical, E-Commerce",
        "Performance Marketing: Meta, Google, YouTube, and LinkedIn ads",
        "Social Media Marketing (SMM) and Content strategy calendars",
        "Funnel testing, Conversion Rate Optimization (CRO), and AEO setup"
      ]
    },
    {
      id: "creative-branding",
      title: "Creative & Branding Services",
      icon: "Palette",
      description: "Establish premium visual styles with vector logo packages, typography assets, and design systems.",
      details: [
        "Logo design, vector assets, and typography guidelines",
        "Corporate branding packages and UI/UX design systems",
        "2D/3D motion graphics, VFX, and promotional video shoots",
        "Custom vector icons, illustration library creation, and visual cards"
      ]
    }
  ]
};
