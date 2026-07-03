"use client";

import React, { useState, useMemo } from 'react';
import { Search, X, Sparkles, Server, Terminal, Shield, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { ServiceCard } from '@/components/ServiceCard';

const CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'web-apps', label: 'Web & Engineering' },
  { id: 'marketing-brand', label: 'Marketing & Brand' },
  { id: 'consulting', label: 'Consulting & SLA' }
];

const SERVICE_CATEGORY_MAP = {
  'website-development': 'web-apps',
  'app-developer-on-demand': 'web-apps',
  'digital-marketing': 'marketing-brand',
  'creative-branding': 'marketing-brand',
  'it-technology': 'web-apps',
  'training-consulting': 'consulting'
};

const TIMELINE_STEPS = [
  {
    step: "01",
    title: "System Architecture Scoping",
    desc: "We run deep technical scoping sessions to design custom systems, mapping broker WebSockets, database clusters, and payment rails.",
    icon: <Terminal className="w-5 h-5 text-primary" />
  },
  {
    step: "02",
    title: "Interactive UI/UX Wireframing",
    desc: "We structure full vector brand books, layout schemes, and 3D asset workflows in Figma for client review prior to programming.",
    icon: <Sparkles className="w-5 h-5 text-primary" />
  },
  {
    step: "03",
    title: "Bespoke Clean Coding",
    desc: "Our senior developers write low-latency algorithms, responsive Next.js apps, or database schemas using strict typescript standards.",
    icon: <Server className="w-5 h-5 text-primary" />
  },
  {
    step: "04",
    title: "SLA Infrastructure Deployment",
    desc: "We deploy secure endpoints to AWS or GCP with load-balancers, AES-256 encryption layers, and guarantee 24/7 SLA monitoring support.",
    icon: <Shield className="w-5 h-5 text-primary" />
  }
];

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices = useMemo(() => {
    return siteConfig.services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.details.some(detail => detail.toLowerCase().includes(searchQuery.toLowerCase()));

      const serviceCategory = SERVICE_CATEGORY_MAP[service.id] || 'all';
      const matchesCategory = activeCategory === 'all' || serviceCategory === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-background min-h-screen pt-24 sm:pt-28 lg:pt-32 pb-12 md:pb-24 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Hero Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-4 animate-fade-in shadow-sm select-none">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            PaxTechs Capabilities Hub
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-text-main tracking-tight leading-none mb-6">
            Bespoke Tech Services & <br />
            <span className="bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
              Systems Engineering
            </span>
          </h1>
          <p className="text-text-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            We build and ship high-end transactional architectures, trading infrastructures, and premium brand designs customized to accelerate corporate growth.
          </p>
        </div>

        {/* Filter Controls Panel */}
        <div className="bg-background-card/50 backdrop-blur-md rounded-3xl border border-border p-6 shadow-xl max-w-4xl mx-auto mb-16 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 text-xs font-bold rounded-full transition-all cursor-pointer ${activeCategory === category.id
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-background hover:bg-background-alt text-text-desc border border-border hover:border-primary/20'
                  }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Search Inputs */}
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-text-muted" />
            </span>
            <input
              type="text"
              placeholder="Search tech integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-border rounded-full py-2.5 pl-10 pr-10 text-xs text-text-main placeholder-text-muted focus:border-primary/60 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Grid Results */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mb-24">
            {filteredServices.map(service => (
              <div key={service.id} className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-border rounded-3xl mb-24 max-w-xl mx-auto bg-background-card/20">
            <p className="text-text-desc text-sm font-semibold mb-2">No matching services found</p>
            <p className="text-text-muted text-xs mb-4">Try searching for other key terms like "crypto", "seo", or "billing".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="text-xs font-bold text-primary hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}

        {/* Dynamic Timeline / Workflow Section */}
        <section className="border-t border-border/80 pt-12 md:pt-24 pb-6 md:pb-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary uppercase tracking-widest border border-primary/20">
              Our Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-text-main mt-4">
              Our Engineering Execution Pipeline
            </h2>
            <p className="mt-3 text-text-desc text-sm">
              We apply quantitative methodology to build system blueprints that scale predictably.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TIMELINE_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-background-card border border-border rounded-2xl p-6 relative hover:border-primary/30 transition-all group duration-300 hover:shadow-lg"
              >
                {/* Visual Step Counter Badge */}
                <div className="absolute top-4 right-4 text-3xl font-black text-primary/10 group-hover:text-primary/20 transition-colors">
                  {step.step}
                </div>

                {/* Icon Wrapper */}
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="font-bold text-base text-text-main mb-2 tracking-tight group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-text-desc leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
