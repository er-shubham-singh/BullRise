"use client";

import React from 'react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export default function AboutPageClient() {
  return (
    <div className="bg-background">
      
      {/* 1. Hero Section */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-10 md:pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start mb-6 md:mb-12">
            <div className="md:col-span-7">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-[900] text-text-main leading-tight tracking-tight">
                Engineering Custom<br />Software Platforms
              </h1>
            </div>
            <div className="md:col-span-5 text-text-desc text-sm sm:text-base md:text-lg leading-relaxed pt-2 text-left">
              At PaxTechs, we believe technology should scale your operations seamlessly. We build custom algorithmic engines, payment systems, high-performance web applications, and intuitive designs.
            </div>
          </div>

          <div className="relative w-full h-[250px] sm:h-[450px] md:h-[550px] rounded-[24px] overflow-hidden shadow-md">
            <Image
              src="/hero-sky.png"
              alt="Engineering Custom Software Platforms"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-10 md:py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end mb-8 md:mb-16">
            <div className="md:col-span-6 text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main leading-tight tracking-tight">
                High-Performance Systems & Custom Integrations
              </h2>
            </div>
            <div className="md:col-span-6 text-text-desc text-sm sm:text-base md:text-lg leading-relaxed text-left">
              We dive deep into your project specifications to design and configure software architectures adapted for high-throughput concurrency and security.
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-left">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="350+" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Systems Deployed
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="40+" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Live Trading Bots
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="99.9%" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                API Uptime Status
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="98%" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who We Are Section */}
      <section className="py-10 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-18 items-center">
            <div className="text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-main mb-4 md:mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 font-[600] text-[#202020] dark:text-[#cbd5e1]">
                <p className="text-base sm:text-lg md:text-[19px] leading-relaxed">
                  PaxTechs is composed of dedicated quantitative engineers, full-stack developers, and creative UI/UX designers. We build low-latency solutions and secure transactions pipelines for clients worldwide.
                </p>
              </div>
            </div>
            <div className="relative h-[250px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-lg border border-border">
              <Image
                src="/who-we-are.png"
                alt="Who We Are"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Mission Section */}
      <section className="py-10 md:py-20 bg-[#F1F8FF] dark:bg-[#111724] border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main mb-4">
            Our Mission
          </h2>
          <p className="text-text-desc text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-6 md:mb-12 leading-relaxed">
            To provide businesses with robust, high-performance, and secure digital architectures that streamline scaling, drive revenue growth, and secure transactions.
          </p>
          <div className="relative w-full h-[200px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-lg border border-border">
            <Image
              src="/our-mission.png"
              alt="Our Mission"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions Section */}
      <section className="py-8 md:py-16 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl font-extrabold text-text-main">
              Frequently Asked Questions
            </h2>
          </div>
          
          <Accordion items={siteConfig.faqs} />
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <section className="pb-8 md:pb-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden py-10 px-6 sm:py-16 sm:px-12 md:px-16 text-center text-white shadow-sm">
            <div
              className="absolute inset-0 bg-white bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('/images/waterDrops.png')",
              }}
            />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-black mb-4">
                Transforming Ideas Into Digital Success
              </h2>
              <p className="text-[#454444] md:text-lg mb-8 leading-relaxed">
                Whether you want to build a powerful web portal, deploy a scalable cloud app, or automate your trading strategies, we are here to deliver success.
              </p>
              <Button variant="primary" onClick={() => window.dispatchEvent(new CustomEvent('open-project-modal'))}>
                Start your project
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
