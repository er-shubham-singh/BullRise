"use client";

import React, { useState, useRef, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Zap,
  Activity,
  Terminal,
  Clock,
  Settings,
  Sparkles,
  Shield,
  Smartphone,
  Cpu,
  Eye,
  Rocket,
  GitBranch,
  TrendingUp,
  DollarSign,
  Palette,
  Megaphone,
  Check,
  Award,
  Video,
  BookOpen,
  Users,
  Globe,
  Database,
  PenTool,
  Search,
  RefreshCw
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { ServiceGraphic } from '@/components/ServiceGraphic';

// Customized, floating 3D SVG graphics matching Newwave reference models
const Card3DGraphic = ({ idx }) => {
  if (idx === 0) {
    // 3D Isometric Cube
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 md:w-24 md:h-24 absolute right-4 bottom-4 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 animate-float pointer-events-none select-none z-0">
        <defs>
          <linearGradient id="cube-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c7f2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0080ff" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="cube-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0080ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#003e83" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="cube-grad-3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00c7f2" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path d="M60 90 L20 70 L20 30 L60 50 Z" fill="url(#cube-grad-1)" />
        <path d="M60 90 L100 70 L100 30 L60 50 Z" fill="url(#cube-grad-2)" />
        <path d="M60 50 L20 30 L60 10 L100 30 Z" fill="url(#cube-grad-3)" />
      </svg>
    );
  }
  if (idx === 1) {
    // 3D Isometric Stack Layers
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 md:w-24 md:h-24 absolute right-4 bottom-4 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 animate-float pointer-events-none select-none z-0" style={{ animationDelay: '0.8s' }}>
        <defs>
          <linearGradient id="layer-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c7f2" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0080ff" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="layer-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0080ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#003e83" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <g opacity="0.95">
          <path d="M60 40 L20 25 L60 10 L100 25 Z" fill="url(#layer-grad-1)" />
          <path d="M20 25 L20 30 L60 45 L100 30 L100 25 L60 40 Z" fill="url(#layer-grad-2)" />
        </g>
        <g opacity="0.75" transform="translate(0, 20)">
          <path d="M60 40 L20 25 L60 10 L100 25 Z" fill="url(#layer-grad-1)" />
          <path d="M20 25 L20 30 L60 45 L100 30 L100 25 L60 40 Z" fill="url(#layer-grad-2)" />
        </g>
        <g opacity="0.45" transform="translate(0, 40)">
          <path d="M60 40 L20 25 L60 10 L100 25 Z" fill="url(#layer-grad-1)" />
          <path d="M20 25 L20 30 L60 45 L100 30 L100 25 L60 40 Z" fill="url(#layer-grad-2)" />
        </g>
      </svg>
    );
  }
  if (idx === 2) {
    // 3D Circular target Shield
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 md:w-24 md:h-24 absolute right-4 bottom-4 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 animate-float pointer-events-none select-none z-0" style={{ animationDelay: '1.4s' }}>
        <defs>
          <linearGradient id="shield-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c7f2" />
            <stop offset="100%" stopColor="#0080ff" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="45" fill="none" stroke="url(#shield-grad-1)" strokeWidth="2.5" opacity="0.3" />
        <circle cx="60" cy="60" r="32" fill="none" stroke="url(#shield-grad-1)" strokeWidth="4" opacity="0.6" strokeDasharray="6,4" />
        <circle cx="60" cy="60" r="18" fill="url(#shield-grad-1)" opacity="0.9" className="animate-pulse" />
        <path d="M60 25 L60 95 M25 60 L95 60" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />
      </svg>
    );
  }
  // 3D Modular Pillar cylinder
  return (
    <svg viewBox="0 0 120 120" className="w-20 h-20 md:w-24 md:h-24 absolute right-4 bottom-4 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 animate-float pointer-events-none select-none z-0" style={{ animationDelay: '2.1s' }}>
      <defs>
        <linearGradient id="cyl-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00c7f2" />
          <stop offset="100%" stopColor="#003e83" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="30" rx="26" ry="12" fill="#ffffff" opacity="0.8" />
      <path d="M34 30 L34 80 A26 12 0 0 0 86 80 L86 30 Z" fill="url(#cyl-grad-1)" opacity="0.75" />
      <ellipse cx="60" cy="80" rx="26" ry="12" fill="#0080ff" opacity="0.95" />
    </svg>
  );
};

// Massive SERVICE_CUSTOM_DATA dictionary for 100% dynamic services layout
const SERVICE_CUSTOM_DATA = {
  'trading-systems': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "Algorithmic Order Management", desc: "Program dynamic execution logs, trailing drawdowns, and automated transaction routers." },
      { title: "Low-Latency Exchange Connectors", desc: "Configure direct WebSocket pipelines for Binance, Bybit, and MT4/MT5 manager ports." },
      { title: "High-Performance Charting", desc: "Embed responsive TradingView charts with active indicator feeds and custom alerts." },
      { title: "Quant stress-testing Engines", desc: "Stress-test strategy scripts against historical order book tick files before staging." }
    ],
    timeline: [
      { step: "Step 1", title: "Discover", icon: <Search className="w-6 h-6 text-primary" />, desc: "We map target quant variables, leverage guidelines, and define API routing constraints." },
      { step: "Step 2", title: "Model", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Our quantitative architects structure backtest models to run scripts against tick data." },
      { step: "Step 3", title: "Integrate", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "We link WebSocket connections directly to Bybit, Binance, and MT5 bridges." },
      { step: "Step 4", title: "Code", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Our developers program execution blocks in C++ or Rust to minimize queue overheads." },
      { step: "Step 5", title: "Audit", icon: <Activity className="w-6 h-6 text-primary" />, desc: "We simulate transaction loads, monitoring slippage values and automated drawdowns." },
      { step: "Step 6", title: "Launch", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Mainnet order routers launch under strict API security keys." },
      { step: "Step 7", title: "Optimize", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Continuous execution loops adjust trade setups automatically to reduce market impacts." }
    ],
    faqs: [
      { question: "What brokers and exchanges are supported?", answer: "We support interactive execution wrappers for Binance, Bybit, Coinbase Pro, MT4/MT5 manager bridges, Interactive Brokers API, and Tradestation." },
      { question: "How low is the execution latency?", answer: "Our custom wrappers build on direct C++ or Node.js WebSocket connectors, ensuring sub-10ms network routing under typical cloud VPC settings." }
    ]
  },
  'financial-tech': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "Payment Gateway Integrations", desc: "Stripe, Plaid, Adyen, and local bank transfers routing protocols." },
      { title: "SaaS Subscription Ledgers", desc: "Multi-tenant billing schemes, recurring invoices, and transaction logs." },
      { title: "Self-Custodial Wallet SDKs", desc: "Secure Web3 wallet creation, private keys encryption, and ledger sync." },
      { title: "Automated Tax ledgers", desc: "Dynamic country-specific VAT/GST computations and transaction audits." }
    ],
    timeline: [
      { step: "Step 1", title: "Security Map", icon: <Shield className="w-6 h-6 text-primary" />, desc: "We review compliance requirements and map PCI DSS data boundaries." },
      { step: "Step 2", title: "Rails Config", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Design integration links for bank feeds, crypto cards, and Stripe modules." },
      { step: "Step 3", title: "Ledger Node", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Configure multi-tenant database rows and credit quotas structures." },
      { step: "Step 4", title: "Encryption", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Encrypt database tables using AES-256 and isolate auth JWT tokens." },
      { step: "Step 5", title: "Fail Safe QA", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Simulate transaction failure events and trace webhook responses." },
      { step: "Step 6", title: "Audit Pass", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Perform external pen-testing runs to pass banking compliance reviews." },
      { step: "Step 7", title: "Automated Sync", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Launch cron sync scripts to automatically balance ledger adjustments daily." }
    ],
    faqs: [
      { question: "Are the billing setups PCI compliant?", answer: "Yes, we build Stripe-forwarding and Plaid authentication pipelines which offload local credentials, keeping your servers 100% out of PCI DSS audit scope." },
      { question: "Which currencies and payment methods can you support?", answer: "We implement international card checkouts, multi-currency SaaS billing, Razorpay, SEPA routing, and crypto-ledger integrations." }
    ]
  },
  'website-development': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "Next.js Web Applications", desc: "High-performance React architectures optimized for Edge CDN networks." },
      { title: "Headless CMS Platforms", desc: "Decouple copywriting in custom dashboards using Strapi, Ghost, or WordPress." },
      { title: "Interactive UI Layouts", desc: "Responsive visual grids designed to look stunning on desktop and mobile screens." },
      { title: "Speed & Core Web Vitals", desc: "Asset compression, bundle splitting, and cache buffers to secure 95+ performance scores." }
    ],
    timeline: [
      { step: "Step 1", title: "Blueprint", icon: <Search className="w-6 h-6 text-primary" />, desc: "We extract content mapping specs and build a sitemap layout." },
      { step: "Step 2", title: "Figma UI", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Create interactive wireframes in Figma matching desktop and mobile viewports." },
      { step: "Step 3", title: "Frontend", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Our engineers build clean Next.js pages utilizing custom Tailwind layouts." },
      { step: "Step 4", title: "API Wiring", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Connect headless CMS APIs (Strapi, Sanity) to inject copy variables." },
      { step: "Step 5", title: "Speed Checks", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Optimize responsive image folders, lazy loading, and check Lighthouse grades." },
      { step: "Step 6", title: "Vercel Push", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Compile production bundles and deploy pages to Vercel's global CDN." },
      { step: "Step 7", title: "SEO index", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Verify search console indexing logs and sitemap routing rules." }
    ],
    faqs: [
      { question: "Do you use web page builders or write clean code?", answer: "We code custom Next.js (React) frontends with Tailwind CSS and Node.js backend controllers to guarantee clean programming, accessibility, and high performance." },
      { question: "What is the Lighthouse speed guarantee?", answer: "We optimize bundles, optimize imagery, and cache assets to ensure 95+ desktop scores on Google Lighthouse." }
    ]
  },
  'custom-software': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "Enterprise ERP systems", desc: "Inventory trackers, cargo scheduling modules, and workflow ledgers." },
      { title: "Custom CRM dashboards", desc: "Integrate client metrics tables, automation follow-ups, and brokers routes." },
      { title: "Go/Rust Microservices", desc: "Stateless api services constructed in Go or NestJS to partition logic blocks." },
      { title: "Identity access controls", desc: "Secure OAuth 2.0 servers, JWT token rotations, and role-based permissions." }
    ],
    timeline: [
      { step: "Step 1", title: "Specs Audit", icon: <Search className="w-6 h-6 text-primary" />, desc: "We study client legacy databases and audit data migration routes." },
      { step: "Step 2", title: "UML Design", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Map schemas, API route boundaries, and draw architecture blocks." },
      { step: "Step 3", title: "REST Ports", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Initialize core service ports and map inter-process message channels." },
      { step: "Step 4", title: "Clean Code", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Construct state-managed backends in Go/Rust with unified auth controllers." },
      { step: "Step 5", title: "Pen-Testing", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Conduct penetration test scripts and check role validation checks." },
      { step: "Step 6", title: "Deploy Kubernetes", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Package software arrays into Docker layers and deploy on Kubernetes." },
      { step: "Step 7", title: "CPU Monitor", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Establish status checking scripts to monitor CPU load triggers." }
    ],
    faqs: [
      { question: "What programming languages do you use for enterprise builds?", answer: "We write backends in NestJS (TypeScript), Go, or Rust depending on CPU and scaling constraints. Frontends are constructed in React/Next.js." },
      { question: "How do you manage database scaling and migrations?", answer: "We implement PostgreSQL clusters with replication replicas, Redis cache buffers, and Prisma or native migration logs to prevent downtime." }
    ]
  },
  'mobile-apps': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "Native iOS Swift Dev", desc: "Deploy fast applications configured with SwiftUI interfaces." },
      { title: "Native Android Kotlin", desc: "Deploy scalable Android apps optimized for modern Google APIs." },
      { title: "On-Device Hardware APIs", desc: "Connect Bluetooth BLE sensors, geofencing coordinates, and NFC trackers." },
      { title: "Offline Storage Systems", desc: "Configure secure SQLite indices to load data without cellular networks." }
    ],
    timeline: [
      { step: "Step 1", title: "Target Map", icon: <Search className="w-6 h-6 text-primary" />, desc: "We map target audience mobile triggers and define sensor requirements." },
      { step: "Step 2", title: "Mockups Loops", icon: <Palette className="w-6 h-6 text-primary" />, desc: "UX mockups map touch triggers, screens overlays, and transition animations." },
      { step: "Step 3", title: "Local Schema", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Plan sprint releases, local SQL caches schemas, and register test devices." },
      { step: "Step 4", title: "Natives Coding", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Code natively in Swift for Apple devices and Kotlin for Android systems." },
      { step: "Step 5", title: "QA Viewport", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Conduct physical test runs across screen layouts to secure responsive actions." },
      { step: "Step 6", title: "Connect Submit", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Establish App Store Connect paths and submit package targets to review." },
      { step: "Step 7", title: "Periodic update", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Perform periodic checks to balance libraries updates with OS upgrades." }
    ],
    faqs: [
      { question: "Do you develop natively or use hybrid systems?", answer: "This specific track is dedicated to 100% native engineering: Swift and SwiftUI for iOS, and Kotlin and Jetpack Compose for Android to maximize execution speed and API access." },
      { question: "Can you implement background syncing and geofencing?", answer: "Yes, we build background sync managers and integrate native LocationServices or CoreLocation APIs for real-time tracking." }
    ]
  },
  'cross-platform': {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: [
      { title: "React Native Pipelines", desc: "Write shared JavaScript code compiled to native framework runtimes." },
      { title: "Flutter Dart Applications", desc: "Configure a uniform rendering engine to compile identical UIs." },
      { title: "Unified Codebase Sprints", desc: "Deliver cross-platform builds in half the traditional time." },
      { title: "Custom Bridge Modules", desc: "Write custom Swift or Kotlin code blocks to wrap device sensor limits." }
    ],
    timeline: [
      { step: "Step 1", title: "Specs Audit", icon: <Search className="w-6 h-6 text-primary" />, desc: "We analyze cross-platform library bounds and match UX maps." },
      { step: "Step 2", title: "Uniform UI", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Mock up dynamic layout containers adapting to distinct viewport scales." },
      { step: "Step 3", title: "EAS Config", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Set up Expo EAS pipeline credentials and map testing parameters." },
      { step: "Step 4", title: "Coding Sprints", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Develop the unified codebase using Flutter/React Native components." },
      { step: "Step 5", title: "Core Bridge", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Inject platform-specific bridging packages for native camera and GPS locks." },
      { step: "Step 6", title: "Bundles Submit", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Compile native bundles (.ipa/.apk) and push to Play Store and App Store." },
      { step: "Step 7", title: "Codepush OTA", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Deploy fast over-the-air layout modifications skipping store approvals." }
    ],
    faqs: [
      { question: "Is React Native or Flutter better for my project?", answer: "We analyze your scoping: React Native is ideal if your team knows JavaScript and wants deep integration with web libraries. Flutter provides a faster render loop and uniform canvas styling." },
      { question: "Do you write native module overrides?", answer: "Yes, our team writes custom Objective-C/Swift and Java/Kotlin bridge controllers when a package does not support a specific sensor or device API." }
    ]
  }
};

// Fallback generator for other categories
const getServiceCustomData = (id) => {
  const base = SERVICE_CUSTOM_DATA[id];
  if (base) return base;

  const serviceItem = siteConfig.services.find(s => s.id === id) || { title: "PaxTechs Service", details: [] };
  const details = serviceItem.details || [];

  const parsedCapabilities = details.map((detail, idx) => {
    const parts = detail.split(/ - |: /);
    return {
      title: parts.length > 1 ? parts[0].trim() : `Core Custom Deliverable ${idx + 1}`,
      desc: parts.length > 1 ? parts.slice(1).join(': ').trim() : detail
    };
  });

  return {
    stats: [
      { value: "14+", label: "Years of Experience", icon: <Award className="w-8 h-8 text-primary" /> },
      { value: "800+", label: "Success Projects", icon: <CheckCircle className="w-8 h-8 text-primary" /> },
      { value: "200+", label: "Active Clients", icon: <Users className="w-8 h-8 text-primary" /> },
      { value: "300+", label: "Professionals", icon: <Globe className="w-8 h-8 text-primary" /> }
    ],
    capabilities: parsedCapabilities,
    timeline: [
      { step: "Step 1", title: "Analyze", icon: <Search className="w-6 h-6 text-primary" />, desc: "We study client requirements and audit system architecture integrations." },
      { step: "Step 2", title: "Figma UI", icon: <Palette className="w-6 h-6 text-primary" />, desc: "Mock up responsive screen flows and dynamic visual cards." },
      { step: "Step 3", title: "Plan", icon: <GitBranch className="w-6 h-6 text-primary" />, desc: "Structure agile workflows and organize staging milestone checklists." },
      { step: "Step 4", title: "Build", icon: <Terminal className="w-6 h-6 text-primary" />, desc: "Deploy clean TypeScript or Go controllers with active database layers." },
      { step: "Step 5", title: "QA Sprints", icon: <Activity className="w-6 h-6 text-primary" />, desc: "Validate transaction safety bounds and resolve responsive errors." },
      { step: "Step 6", title: "Publish", icon: <Rocket className="w-6 h-6 text-primary" />, desc: "Deploy final builds to production servers and check cloud settings." },
      { step: "Step 7", title: "Monitor", icon: <RefreshCw className="w-6 h-6 text-primary" />, desc: "Deploy monitoring alerts to track API speeds and transaction health logs." }
    ],
    faqs: [
      { question: "What is your typical project timeline?", answer: "A typical integration scope requires between 4 to 8 weeks depending on compliance audits and third-party API availability." },
      { question: "Do you sign Non-Disclosure Agreements?", answer: "Yes, we sign a mutual NDA prior to discussing details." }
    ]
  };
};

export default function ServiceDetails() {
  const params = useParams();
  const router = useRouter();
  const serviceId = params?.id;

  const service = siteConfig.services.find((s) => s.id === serviceId);

  // Scroll tracking states for dynamic line fill and card visible
  const timelineRef = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);

  // State variables
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch dynamic custom service data block
  const customData = useMemo(() => {
    return getServiceCustomData(serviceId);
  }, [serviceId]);

  // Scroll handler to dynamically track timeline center line fill and step activations
  useEffect(() => {
    const handleScroll = () => {
      const element = timelineRef.current;
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const elementHeight = rect.height;
      
      // Calculate viewport center trigger point
      const triggerPoint = window.innerHeight * 0.65;
      
      // Compute progress down the timeline container height
      const scrolled = triggerPoint - rect.top;
      let progress = (scrolled / elementHeight) * 100;
      progress = Math.max(0, Math.min(100, progress));
      
      setLineHeight(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger calculation on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-black text-text-main mb-2">Service Not Found</h1>
        <p className="text-text-desc max-w-md mb-6">The technical service you are looking for is currently not configured or has been updated.</p>
        <Link href="/services">
          <Button variant="primary" size="md">
            Back to Capabilities Hub
          </Button>
        </Link>
      </div>
    );
  }

  // Active lists
  const serviceCapabilitiesList = customData.capabilities || [];
  const faqsList = customData.faqs || [];
  const timelineStepsList = customData.timeline || [];

  return (
    <div className="bg-background min-h-screen relative overflow-hidden">
      
      {/* Scope dynamic floating animation rules scoped to the template */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1.5deg); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      ` }} />

      {/* 1. Split Hero Section (Newwave Style) */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-10 md:pb-20 bg-background-alt border-b border-border overflow-hidden text-left">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <Link 
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-6 group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Capabilities Hub
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Headings & Text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary uppercase tracking-widest border border-primary/20">
                Integration Node: {service.id}
              </span>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-text-main leading-tight">
                {service.title}
              </h1>
              
              <p className="text-text-desc text-sm sm:text-base leading-relaxed max-w-2xl">
                {service.description}
              </p>

              {/* Verified badges */}
              <div className="flex flex-wrap gap-3 mt-4 text-xs font-semibold text-text-desc">
                <span className="inline-flex items-center gap-1 bg-background border border-border px-3 py-1 rounded-full">
                  <Check className="w-3.5 h-3.5 text-primary" /> 100% Code Quality
                </span>
                <span className="inline-flex items-center gap-1 bg-background border border-border px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5 text-primary" /> Certified Engineers
                </span>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  variant="primary" 
                  size="md" 
                  className="font-bold cursor-pointer"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-project-modal', { detail: { service: service.id } }))}
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                
                <Link href="/support">
                  <Button variant="outline" size="md" className="font-bold">
                    Talk to Engineering
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Col: Stats Grid (Exact Newwave Structure) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:gap-5 [perspective:1000px] preserve-3d">
              {customData.stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="bg-gradient-to-br from-primary/25 to-border/40 p-[1px] rounded-3xl h-full w-full [transform-style:preserve-3d] hover:[transform:rotateX(8deg)_rotateY(-8deg)_translateZ(10px)] transition-all duration-500 hover:shadow-lg group cursor-default"
                >
                  <div className="h-full bg-background-card rounded-3xl p-5 xl:px-6 xl:py-10 grid grid-cols-[max-content_1fr] grid-rows-[auto_auto] gap-3 items-center [transform-style:preserve-3d]">
                    <div className="p-2 rounded-xl bg-primary/10 flex items-center justify-center [transform:translateZ(15px)]">
                      {stat.icon}
                    </div>
                    <div className="text-2xl sm:text-3xl xl:text-4xl font-semibold text-primary [transform:translateZ(25px)] leading-none select-none">
                      {stat.value}
                    </div>
                    <p className="col-span-2 text-xs font-semibold text-text-desc [transform:translateZ(15px)] select-none">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 2. Solutions We Offer Section (incorporating premium 3D SVG graphics) */}
      {serviceCapabilitiesList.length > 0 && (
        <section className="py-12 md:py-24 bg-background border-b border-border/50 text-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl sm:text-4xl font-black text-text-main leading-tight">
                <span className="text-primary">Solutions</span> We Offer
              </h2>
              <p className="mt-3 text-text-desc text-sm">
                We configure platform-specific pipelines and modular architectures to maximize responsiveness and performance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 [perspective:1000px] preserve-3d">
              {serviceCapabilitiesList.map((item, idx) => (
                <div 
                  key={idx} 
                  className="item-range-of cursor-pointer rounded-3xl bg-gradient-to-br from-primary/30 to-border/30 p-[1px] relative overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 [transform-style:preserve-3d] hover:[transform:rotateX(5deg)_rotateY(-5deg)_translateZ(20px)] group"
                >
                  <div className="rounded-3xl bg-gradient-to-br from-background-card/95 via-background-card/90 to-background-card/85 overflow-hidden h-full">
                    {/* Glowing radial gradient corner element */}
                    <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent pointer-events-none z-0" />
                    
                    {/* Floating 3D Vector SVG Graphic illustration */}
                    <Card3DGraphic idx={idx} />

                    <div className="p-6 xl:pb-8 xl:px-8 xl:pt-12 relative z-10 flex flex-col justify-between h-full min-h-[220px] [transform-style:preserve-3d]">
                      <div className="[transform-style:preserve-3d] max-w-[70%]">
                        <h3 className="text-lg xl:text-xl font-bold text-text-main mb-3 [transform:translateZ(30px)] transition-colors group-hover:text-primary leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-text-desc leading-relaxed line-clamp-4 [transform:translateZ(20px)]">
                          {item.desc}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mt-6 [transform:translateZ(20px)] cursor-pointer">
                        Detail
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* 3. Alternating Timeline (How to develop - Cards slide in horizontally from left/right) */}
      <section className="py-12 md:py-24 bg-background border-b border-border/50 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-24">
            <h2 className="text-3xl sm:text-4xl font-black text-text-main">
              How to develop your <span className="text-primary">{service.title}</span> with us?
            </h2>
            <p className="mt-4 text-text-desc text-sm sm:text-base leading-relaxed">
              Our collaborative methodology is engineered to guarantee quality checkpoints at every milestone.
            </p>
          </div>

          {/* Vertical Alternating Timeline Container */}
          <div ref={timelineRef} className="relative">
            {/* Center line with background track */}
            <div className="absolute top-0 bottom-0 left-5 lg:left-1/2 w-[3px] bg-border/60 h-full transform lg:-translate-x-1/2 z-0 overflow-hidden">
              {/* Dynamic scroll covering overlay */}
              <div 
                className="bg-primary w-full origin-top transition-all duration-300 ease-out" 
                style={{ height: `${lineHeight}%` }}
              />
            </div>
            
            <div className="box-time-line-step flex flex-col gap-10 lg:gap-8 relative z-10 [perspective:1000px] preserve-3d">
              {timelineStepsList.map((step, idx) => {
                const isEven = idx % 2 === 0;
                
                // Active trigger checks
                const stepThreshold = (idx * 100) / timelineStepsList.length;
                const isPassed = lineHeight >= stepThreshold;

                return (
                  <div 
                    key={idx}
                    className="timeline-step flex flex-col lg:flex-row items-stretch lg:items-center gap-6 lg:gap-8 min-h-[148px] relative pl-12 lg:pl-0"
                  >
                    {/* Content Container: Increased size from max-w-lg to max-w-2xl, text size increased for headers and paragraphs */}
                    <div className={`order-2 lg:order-1 flex-1 lg:flex-auto lg:w-1/2 flex transition-all duration-700 ease-out ${
                      isEven ? 'lg:justify-end' : 'lg:justify-start lg:order-3'
                    } ${
                      isPassed 
                        ? 'opacity-100 translate-x-0 scale-100' 
                        : isEven
                          ? 'opacity-10 -translate-x-16 scale-95 pointer-events-none'
                          : 'opacity-10 translate-x-16 scale-95 pointer-events-none'
                    }`}>
                      <div className="content w-full max-w-2xl p-[1px] bg-gradient-to-br from-primary/30 to-border/30 rounded-[32px] xl:rounded-[40px] hover:shadow-2xl [transform-style:preserve-3d] hover:[transform:rotateX(5deg)_rotateY(-5deg)_translateZ(10px)] group">
                        {/* Increased padding from p-5 to p-6 xl:p-8 */}
                        <div className="bg-background-card p-6 xl:p-8 rounded-[32px] xl:rounded-[40px] flex flex-col xl:flex-row xl:items-center gap-6 [transform-style:preserve-3d]">
                          {/* Increased icon container size from size-14 to size-18 */}
                          <div className="flex items-center xl:flex-col gap-4 xl:gap-3 lg:px-0 xl:w-[110px] shrink-0 text-center [transform:translateZ(20px)]">
                            <div className={`w-16 h-16 xl:w-20 xl:h-20 rounded-2xl flex items-center justify-center shadow-inner transition-colors duration-300 ${
                              isPassed ? 'bg-primary/20 text-primary' : 'bg-background-alt text-text-muted'
                            }`}>
                              {step.icon}
                            </div>
                            {/* Increased title text size from text-sm to text-base xl:text-lg */}
                            <h3 className="font-black text-base xl:text-lg text-text-main group-hover:text-primary transition-colors truncate max-w-[130px] leading-tight">
                              {step.title}
                            </h3>
                          </div>
                          {/* Increased description text size from text-xs to text-sm sm:text-base */}
                          <p className="text-sm sm:text-base text-text-desc leading-relaxed [transform:translateZ(15px)]">
                             {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Timeline Center Dot Circle (Increased size from size-8 to size-12) */}
                    <div className="absolute left-5 -translate-x-1/2 top-6 lg:relative lg:left-auto lg:translate-x-0 lg:top-auto lg:order-2 z-20 flex justify-center">
                      <div className={`circle size-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center shadow-lg ${
                        isPassed ? 'border-primary bg-primary' : 'border-border bg-background'
                      }`}>
                        <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                          isPassed ? 'bg-background scale-100' : 'bg-primary/40 scale-75 animate-pulse'
                        }`} />
                      </div>
                    </div>

                    {/* Step label on opposite side (Increased size from text-sm to text-lg md:text-xl) */}
                    <div className={`order-3 text-lg md:text-xl font-extrabold tracking-widest hidden lg:block lg:w-1/2 transition-colors duration-300 ${
                      isEven ? 'pl-8 text-left' : 'pr-8 text-right lg:order-1'
                    } ${
                      isPassed ? 'text-primary' : 'text-text-muted/40'
                    }`}>
                      {step.step}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Accordion FAQs Section */}
      {faqsList.length > 0 && (
        <section className="py-12 md:py-24 bg-background-alt border-b border-border/80 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-black text-text-main mb-3">
              <span className="text-primary">Frequently Asked</span> Questions
            </h2>
            <p className="text-text-desc text-sm mb-12">Here are the questions we audit during our technical project kickoff call.</p>
            
            <div className="text-left">
              <Accordion items={faqsList} />
            </div>
          </div>
        </section>
      )}

      {/* 5. Call to Action */}
      <section className="py-12 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-tr from-background-card via-background-card to-primary/5 rounded-3xl border border-border p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl font-black text-text-main mb-4">
                Let's scope your custom architecture project
              </h2>
              <p className="text-text-desc text-sm leading-relaxed mb-8">
                Connect directly with our technical director to draw up your integration roadmap and discuss deployment guidelines.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  variant="primary" 
                  size="md"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-project-modal', { detail: { service: service.id } }))}
                >
                  Book Scoping Briefing
                </Button>
                
                <Link href="/support">
                  <Button variant="outline" size="md">
                    Enterprise SLA Details
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
