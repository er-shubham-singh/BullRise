"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, 
  DollarSign, 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  Code, 
  Zap,
  Activity,
  Video,
  Megaphone,
  Palette,
  BookOpen,
  Users,
  Layers,
  Smartphone,
  Eye,
  Rocket,
  GitBranch,
  MapPin,
  Navigation,
  Car,
  Bus,
  User,
  Bike
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import api from '@/config/api';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { ServiceCard } from '@/components/ServiceCard';

const industriesData = [
  {
    title: "FinTech & Payments",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    features: [
      "SECURE COMPLIANT INTEGRATION",
      "AUTOMATE SUBSCRIPTION BILLING"
    ]
  },
  {
    title: "Quantitative Finance",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    features: [
      "LOW-LATENCY EXECUTION < 1MS",
      "REAL-TIME RISK METRICS"
    ]
  },
  {
    title: "Enterprise SaaS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    features: [
      "SCALE DATABASE CONCURRENCY",
      "99.99% SLA UPTIME GUARANTEE"
    ]
  },
  {
    title: "Deep Tech & AI",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    features: [
      "DISTRIBUTED GPU PIPELINES",
      "SECURE MODEL DEPLOYMENT"
    ]
  }
];

// Corporate Blogs Showcase Data (Fallback Seed)
const FALLBACK_BLOGS = [
  {
    category: "Quantitative Finance",
    readTime: "5 min read",
    date: "June 30, 2026",
    title: "Structuring Low-Latency API Bridges for HFT Execution",
    excerpt: "Discover the critical routing protocols, WebSocket buffering structures, and C++ memory mapping loops required to minimize slippage in automated trade dispatch pipelines.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Piyush Bisht",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    }
  },
  {
    category: "FinTech & Payments",
    readTime: "4 min read",
    date: "June 25, 2026",
    title: "SaaS Invoicing Automation: Balancing Plaid & Stripe APIs",
    excerpt: "A technical comparison of bank ledger synchronization feeds, secure token handshakes, and credit billing automation architectures to scale enterprise subscription platforms.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Elena Petrova",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80"
    }
  },
  {
    category: "Web Engineering",
    readTime: "6 min read",
    date: "June 18, 2026",
    title: "Next.js 14 Speed Tuning: Perfecting Google Web Vitals",
    excerpt: "Step-by-step optimization procedures mapping static route segments, edge network image compressions, and modular script allocations to secure 99+ Lighthouse speed scores.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "David Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    }
  }
];

const formatBlog = (blog) => {
  if (blog.author && typeof blog.author === "object") {
    return blog;
  }
  const authorAvatars = {
    "Piyush Bisht": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    "Elena Petrova": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80",
    "David Vance": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  };
  const authorRoles = {
    "Piyush Bisht": "Quantitative Architect",
    "Elena Petrova": "FinTech Integration Lead",
    "David Vance": "Senior Web Engineer"
  };
  const authorName = blog.authorName || "Admin";
  return {
    ...blog,
    date: blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    }) : (blog.date || "June 30, 2026"),
    author: {
      name: authorName,
      avatar: authorAvatars[authorName] || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
      role: authorRoles[authorName] || "Contributor"
    }
  };
};

export default function Home() {
  const [time, setTime] = useState("9:41");
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [blogsList, setBlogsList] = useState(FALLBACK_BLOGS);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const res = await api.get("/blogs?type=paxtechs&status=published");
        if (res.data?.success && res.data.blogs?.length > 0) {
          setBlogsList(res.data.blogs.slice(0, 3));
        }
      } catch (err) {
        console.error("Failed to load backend blogs for homepage:", err);
      }
    };
    loadBlogs();
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const formattedHours = hours % 12 || 12;
      setTime(`${formattedHours}:${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Auto-slide industries list every 6 seconds, resets whenever activeIndustry changes (clicks)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndustry((prev) => (prev + 1) % industriesData.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [activeIndustry]);

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp className="w-8 h-8 text-primary" />;
      case 'DollarSign':
        return <DollarSign className="w-8 h-8 text-primary" />;
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-primary" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-primary" />;
      case 'Activity':
        return <Activity className="w-8 h-8 text-primary" />;
      case 'Video':
        return <Video className="w-8 h-8 text-primary" />;
      case 'Megaphone':
        return <Megaphone className="w-8 h-8 text-primary" />;
      case 'Palette':
        return <Palette className="w-8 h-8 text-primary" />;
      case 'BookOpen':
        return <BookOpen className="w-8 h-8 text-primary" />;
      case 'Users':
        return <Users className="w-8 h-8 text-primary" />;
      case 'Code':
        return <Code className="w-8 h-8 text-primary" />;
      case 'Layers':
        return <Layers className="w-8 h-8 text-primary" />;
      case 'Smartphone':
        return <Smartphone className="w-8 h-8 text-primary" />;
      case 'Eye':
        return <Eye className="w-8 h-8 text-primary" />;
      case 'Rocket':
        return <Rocket className="w-8 h-8 text-primary" />;
      case 'GitBranch':
        return <GitBranch className="w-8 h-8 text-primary" />;
      default:
        return <Zap className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <div className="bg-background">
      
      <section 
        className="relative min-h-[95vh] lg:min-h-screen bg-background border-b border-border overflow-hidden flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-0"
        style={{
          background: 'radial-gradient(circle at bottom left, rgba(0, 128, 255, 0.08), transparent 45%), radial-gradient(circle at bottom right, rgba(0, 128, 255, 0.08), transparent 45%), var(--background)'
        }}
      >
        {/* Coordinate Plane Grid Pattern */}


        {/* Glow Visuals */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-primary/15 dark:bg-primary/10 blur-[130px] pointer-events-none z-0" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/20 dark:bg-primary/10 blur-[130px] pointer-events-none z-0" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-sky-500/10 dark:bg-sky-500/5 blur-[120px] pointer-events-none z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center w-full flex flex-col items-center justify-between flex-1">
          <div className="w-full flex-grow flex flex-col justify-center pt-2">
            {/* Top Badge */}
            <div className="flex justify-center ">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 animate-fade-in shadow-sm shadow-primary/5 select-none">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Best Financial & Tech Management
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-text-main mt-4 mb-6 leading-[1.15] max-w-4xl mx-auto tracking-tight text-center select-none">
              Scaling corporate efficiency
              <br className="hidden sm:block" />
              {" "}with{" "}
              <span className="relative inline-flex items-center mt-2 lg:mt-0 px-2">
                {/* Left Cursor overlay */}
                {/* <span className="absolute -left-20 -top-8 hidden md:flex items-center gap-1.5 pointer-events-none select-none z-30 animate-float-3">
                  <span className="bg-primary text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-md">PaxTechs</span>
                  <svg className="w-3.5 h-3.5 text-primary fill-primary rotate-[135deg]" viewBox="0 0 24 24">
                    <path d="M4.5 2.25l15 15-6.75 2.25-3 6.75-5.25-24z" />
                  </svg>
                </span> */}
                {/* Main Brand Pill Box */}
                <span className="inline-block bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-2 rounded-2xl shadow-xl shadow-primary/25 font-black tracking-tight transform hover:scale-[1.02] transition-all duration-300">
                  PaxTechs
                </span>
                {/* Right Cursor overlay */}
                {/* <span className="absolute -right-20 -top-8 hidden md:flex items-center gap-1.5 pointer-events-none select-none z-30 animate-float-4">
                  <svg className="w-3.5 h-3.5 text-primary fill-primary rotate-[-45deg]" viewBox="0 0 24 24">
                    <path d="M4.5 2.25l15 15-6.75 2.25-3 6.75-5.25-24z" />
                  </svg>
                  <span className="bg-primary text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-md">PaxTechs</span>
                </span> */}
              </span>
            </h1>

            {/* Subtext */}
            <p className="max-w-2xl mx-auto text-text-desc text-sm sm:text-base md:text-lg mb-8 leading-relaxed font-normal opacity-90 text-center px-4">
              PaxTechs builds high-performance custom engines, secure billing frameworks, algorithmic trading systems, and premium UI/UX design libraries to accelerate corporate efficiency.
            </p>
          </div>

          {/* Visual Showcase (Phone mockup + Floating cards) */}
          <div className="relative w-full max-w-4xl mx-auto flex items-end justify-center pt-8">
            {/* Phone mockup */}
  <div className="relative w-[250px] h-[280px] bg-gray-900 border-[8px] border-gray-700 border-b-0 rounded-t-[40px] overflow-hidden flex flex-col ">
    {/* Dynamic Island */}

              
              {/* Phone Screen content */}
              <div className="flex-1 bg-background-alt border-t border-border/40 rounded-t-[32px] p-1 flex flex-col relative overflow-hidden select-none">
                {/* iPhone Status Bar */}
                <div className="w-full h-6 px-4 flex items-center justify-between text-[8px] font-semibold text-text-main/90 z-20 select-none relative">
                  {/* Time (Left) */}
                  <span className="font-bold tracking-tight">{time}</span>
                  
                  {/* Dynamic Island (Center) */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-14 h-3.5 bg-black rounded-full flex items-center justify-end px-1.5 shadow-inner">
                    {/* Camera lens circle (Right side) */}
                    <div className="w-[10px] h-[10px] rounded-full bg-gradient-to-tr from-[#0a0f1d] via-[#1e293b] to-[#475569] border border-white/15 relative flex items-center justify-center shadow-[0_0.5px_1px_rgba(255,255,255,0.25)]">
                      {/* Lens glass flare */}
                      <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]/20 flex items-center justify-center">
                        {/* Highlights */}
                        <div className="w-0.5 h-0.5 bg-white rounded-full translate-x-[0.5px] -translate-y-[0.5px] opacity-90 shadow-sm" />
                        <div className="w-[1px] h-[1px] bg-sky-300 rounded-full -translate-x-[0.5px] translate-y-[0.5px] opacity-70" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Icons (Right: Signal, Wifi, Battery) */}
                  <div className="flex items-center gap-1">
                    {/* Cellular Signal Icons */}
                    <div className="flex items-end gap-[1px] h-[6px] mb-[0.5px]">
                      <div className="w-[1.2px] h-[1.5px] bg-text-main/90 rounded-[0.3px]" />
                      <div className="w-[1.2px] h-[3px] bg-text-main/90 rounded-[0.3px]" />
                      <div className="w-[1.2px] h-[4.5px] bg-text-main/90 rounded-[0.3px]" />
                      <div className="w-[1.2px] h-[6px] bg-text-main/90 rounded-[0.3px]" />
                    </div>
                    
                    {/* Wifi Icon */}
                    <svg className="w-2.5 h-2.5 text-text-main/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h.01" />
                      <path d="M8.5 16.5a5 5 0 0 1 7 0" />
                      <path d="M5 13a10 10 0 0 1 14 0" />
                    </svg>
                    
                    {/* Battery Icon */}
                    <div className="flex items-center gap-[0.5px]">
                      <div className="w-3.5 h-[7px] border border-text-main/70 rounded-[2px] p-[0.5px] flex items-center">
                        <div className="w-[85%] h-full bg-text-main/90 rounded-[0.5px]" />
                      </div>
                      <div className="w-[0.7px] h-1 bg-text-main/70 rounded-r-[0.5px]" />
                    </div>
                  </div>
                </div>

                {/* Vertically Centered Logo Content Wrapper */}
                <div className="flex-1 flex items-center justify-center w-full relative">
                  {/* Pulsing circle logo backdrop */}
                  <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full border border-primary/15 bg-primary/5 flex items-center justify-center animate-pulse">
                    {/* Logo box */}
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-tr from-[#0052cc] via-primary to-[#33b3ff] rounded-2xl md:rounded-[22px] border border-primary/25 shadow-lg flex items-center justify-center p-3.5 hover:scale-105 transition-transform duration-300 z-10">
                      <img src="/images/logo.png" alt="PaxTechs Logo" className="w-full h-full object-contain brightness-0 invert" />
                    </div>
                    
                    {/* Mock cursor inside phone */}
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 z-20">
                      <svg className="w-3 h-3 text-primary fill-primary rotate-[-45deg]" viewBox="0 0 24 24">
                        <path d="M4.5 2.25l15 15-6.75 2.25-3 6.75-5.25-24z" />
                      </svg>
                      <span className="bg-primary text-white text-[8px] px-2 py-0.5 rounded-full font-bold shadow-md">PaxTechs</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Left Floating Card - Trading Executions */}
            <div className="hidden lg:block absolute lg:left-8 xl:left-24 bottom-10 w-60 xl:w-64 bg-white dark:bg-background-card border border-border rounded-2xl p-4 shadow-xl z-20 transition-all duration-300 hover:-translate-y-1.5 animate-float-1 select-none text-left">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="font-bold text-xs text-text-main">Trading System</span>
              </div>
              
              {/* Tabs */}
              <div className="flex gap-1 bg-background-alt border border-border/40 p-0.5 rounded-lg text-[9px] mb-3 font-semibold text-text-desc">
                <span className="flex-1 py-1 rounded text-center cursor-pointer">Daily</span>
                <span className="flex-1 py-1 rounded text-center bg-white dark:bg-[#192130] text-primary shadow-sm font-bold cursor-pointer">Weekly</span>
                <span className="flex-1 py-1 rounded text-center cursor-pointer">Yearly</span>
              </div>
              
              {/* Operations List */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] border-b border-border/30 pb-2">
                  <div className="flex flex-col">
                    <span className="font-bold text-text-main">Algo Profit XAU</span>
                    <span className="text-[8px] text-text-muted">June 29, 2026</span>
                  </div>
                  <span className="font-black text-emerald-500">+$2,450</span>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <div className="flex flex-col">
                    <span className="font-bold text-text-main">Server Host SLA</span>
                    <span className="text-[8px] text-text-muted">June 28, 2026</span>
                  </div>
                  <span className="font-black text-rose-500">-$340</span>
                </div>
              </div>
            </div>

            {/* Right Floating Card - System Load / Uptime */}
            <div className="hidden lg:block absolute lg:right-8 xl:right-32 top-25 w-52 xl:w-56 bg-white dark:bg-background-card border border-border rounded-2xl p-4 shadow-xl z-20 transition-all duration-300 hover:-translate-y-1.5 animate-float-2 select-none text-left">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Cpu className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="font-bold text-xs text-text-main">System Health</span>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] text-text-desc">API Latency</span>
                  <span className="text-xs font-black text-text-main">0.12ms</span>
                </div>
                
                {/* Progress Bar container */}
                <div className="w-full bg-primary/10 rounded-full h-2 relative overflow-hidden">
                  <div className="bg-primary h-full rounded-full w-[60%] animate-grow-bar" />
                </div>
                
                <div className="flex justify-between text-[8px] text-text-muted pt-1">
                  <span>Uptime: 99.99%</span>
                  <span>Load: 24%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand stats strip */}
      <section className="py-10 md:py-20 bg-background border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
            {siteConfig.stats.map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-base md:text-lg font-semibold text-text-desc">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Hub */}
      <section id="services-hub" className="py-12 md:py-24 bg-background border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary uppercase tracking-widest border border-primary/20">
              Our Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-text-main mt-4">
              Professional Tech Services
            </h2>
            <p className="mt-3 text-text-desc text-sm">
              We design and construct high-performance custom architectures tailored to grow your revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {siteConfig.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Serve */}
      <section className="py-12 md:py-24 bg-background-alt border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Interactive Title List */}
            <div className="lg:col-span-6 flex flex-col text-left">
              {/* Top Badge */}
              <div className="flex items-center gap-2 mb-6">
                <svg className="w-4 h-1 text-primary fill-primary" viewBox="0 0 16 4">
                  <line x1="0" y1="2" x2="16" y2="2" stroke="currentColor" strokeWidth="2" />
                </svg>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">
                  Our industries
                </span>
              </div>
              
              {/* Main Heading */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main leading-tight tracking-tight mb-12">
                Whatever your industry, we have the right solutions for you
              </h2>
              
              {/* Accordion / Tab-List */}
              <div className="flex flex-col border-t border-border/80">
                {industriesData.map((ind, idx) => {
                  const isActive = activeIndustry === idx;
                  return (
                    <div key={idx} className="border-b border-border/80">
                      {isActive ? (
                        <div className="py-3.5 my-2.5 bg-primary text-white px-5 rounded-2xl flex items-center justify-between transition-all duration-350 shadow-md group">
                          <span className="text-lg md:text-xl font-bold tracking-wide uppercase">
                            {ind.title}
                          </span>
                          <div className="bg-black/20 text-white rounded-lg p-2.5 flex items-center justify-center">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setActiveIndustry(idx)}
                          className="w-full text-left py-5 px-2 text-lg md:text-xl font-bold text-text-main/80 uppercase hover:text-primary transition-colors duration-205 tracking-wide cursor-pointer focus:outline-none"
                        >
                          {ind.title}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Right Column: Visual Preview (Content Frame) */}
            <div className="lg:col-span-6 w-full relative">
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes slideImageUp {
                  from {
                    transform: translateY(100%);
                    opacity: 0.5;
                  }
                  to {
                    transform: translateY(0);
                    opacity: 1;
                  }
                }
                .animate-slide-image-up {
                  animation: slideImageUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes fadeCardIn {
                  from {
                    opacity: 0;
                    transform: translateY(10px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
                .animate-fade-card-in {
                  animation: fadeCardIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
                  opacity: 0;
                }
              `}} />
              <div className="relative h-[300px] sm:h-[400px] md:h-[440px] rounded-[32px] overflow-hidden shadow-2xl border border-border/40 bg-slate-900 group">
                {/* Active Image opening from bottom to top */}
                <img 
                  key={activeIndustry}
                  src={industriesData[activeIndustry].image} 
                  alt={industriesData[activeIndustry].title} 
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-103 animate-slide-image-up"
                />
                
                {/* Translucent overlay for visual depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
                
                {/* Overlapping Glassmorphic cards in the bottom-right */}
                <div key={`cards-${activeIndustry}`} className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col gap-2 sm:gap-3 max-w-[85%] z-10 text-left animate-fade-card-in">
                  {industriesData[activeIndustry].features.map((feature, fIdx) => (
                    <div 
                      key={fIdx} 
                      className="bg-black/35 dark:bg-[#090d16]/50 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[9px] sm:text-[10px] md:text-xs font-bold text-white tracking-wider flex items-center gap-2.5 shadow-lg transition-transform duration-300 hover:scale-102"
                    >
                      {/* Outline circle icon (similar to Nicepay design) */}
                      <span className="w-4 h-4 rounded-full border border-white/40 flex items-center justify-center shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      </span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
      {/* 5. Blogs & Insights (Replaces Testimonials with attractive designs) */}
      <section className="py-12 md:py-24 bg-background border-t border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 text-center">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary uppercase tracking-widest border border-primary/20">
              PaxTechs Insights
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-text-main mt-4">
              Latest Insights & Tech News
            </h2>
            <p className="mt-3 text-text-desc text-sm sm:text-base leading-relaxed">
              Read our latest engineering articles detailing low-latency execution, payment automation, and Next.js optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogsList.map(formatBlog).map((blog, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-br from-background-card/95 via-background-card/90 to-background-card/80 border border-border/60 rounded-[32px] overflow-hidden group shadow-md hover:shadow-2xl hover:border-primary/30 transition-all duration-500 flex flex-col justify-between h-full hover:-translate-y-2 [transform-style:preserve-3d] cursor-default"
              >
                {/* Image Header with rounded cover boundary */}
                <div className="relative h-52 w-full overflow-hidden rounded-[32px]">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute top-4 left-4 bg-primary/95 text-white text-[9px] font-mono font-bold px-3 py-1 rounded-lg uppercase tracking-wider shadow-md">
                    {blog.date}
                  </span>
                </div>

                {/* Card Body content */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-grow text-left">
                  <div>
                    <div className="flex items-center gap-3 text-[9px] font-bold text-primary uppercase tracking-widest mb-3">
                      <span>{blog.category}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-border" />
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-text-main line-clamp-2 mb-3 leading-snug group-hover:text-primary transition-colors duration-300">
                      {blog.title}
                    </h3>
                    <p className="text-text-desc text-[11px] sm:text-xs leading-relaxed line-clamp-3 mb-6">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer: author info & link */}
                <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0 flex justify-between items-center border-t border-border/20 pt-4 mt-auto">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full border border-border/40 overflow-hidden shrink-0 bg-background-alt">
                      <img src={blog.author.avatar} alt={blog.author.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[11px] font-bold text-text-main">{blog.author.name}</span>
                  </div>
                  <Link 
                    href={blog.slug ? `/blogs/${blog.slug}` : "/support"}
                    className="text-[11px] font-bold text-primary flex items-center gap-1 group/btn hover:underline cursor-pointer"
                  >
                    Read article
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs Section */}
      <section className="py-10 md:py-20 bg-background-alt border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-text-main">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-text-desc text-sm">
              Answers regarding our engineering cycles, scaling practices, and deployment timeline.
            </p>
          </div>
          
          <Accordion items={siteConfig.faqs} />
        </div>
      </section>

      {/* 7. Call to Action */}

      {/* 8. Call to Action Banner */}
      <section className="py-10 md:py-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="relative rounded-2xl overflow-hidden py-16 px-8 md:px-16 text-center text-white ">

  <div
    className="absolute inset-0 bg-white bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/images/waterDrops.png')",
    }}
  />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight font-bold text-black mb-4">
                Transforming Ideas Into Digital Success
              </h2>
              <p className="text-[#454444] md:text-lg mb-8 leading-relaxed">
                Whether you want to build a powerful web portal, deploy a scalable cloud app, or train your product teams, we are here to deliver success.
              </p>
              <Button variant='primary'>

          Start your project

                </Button>
              
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
