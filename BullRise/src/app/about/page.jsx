"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export default function About() {
  return (
    <div className="bg-background">
      
      {/* 1. Hero Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
            <div className="md:col-span-7">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-[900] text-text-main leading-tight tracking-tight">
                Building Future-Ready<br />Digital Experiences
              </h1>
            </div>
            <div className="md:col-span-5 text-text-desc text-sm sm:text-base md:text-lg leading-relaxed pt-2">
              At Bullrise, we believe technology should create meaningful impact. We help businesses transform digitally through innovative IT services and empower futures through skills and training.
            </div>
          </div>

          <div className="relative w-full h-[300px] sm:h-[450px] md:h-[550px] rounded-[24px] overflow-hidden shadow-md">
            <Image
              src="/hero-sky.png"
              alt="Building Future-Ready Digital Experiences"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-16">
            <div className="md:col-span-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main leading-tight tracking-tight">
                Trusted digital and<br />IT solutions
              </h2>
            </div>
            <div className="md:col-span-6 text-text-desc text-sm sm:text-base md:text-lg leading-relaxed">
              We get involved in each project to offer useful, modern technology adapted to what you really need.
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8">
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="100+" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Projects Delivered
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="1000+" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Students Trained
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-main mb-3">
                <AnimatedCounter value="25+" />
              </div>
              <div className="text-sm sm:text-base md:text-lg font-semibold text-text-desc">
                Professional Courses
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
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-text-desc">
                <p className="text-base sm:text-lg md:text-[19px] leading-relaxed font-medium">
                  At Bullrise, we believe technology should create meaningful impact. We help businesses transform digitally through innovative IT services and empower future professionals with industry-focused training programs designed for real-world success.
                </p>
              </div>
            </div>
            <div className="relative h-[300px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-lg border border-border">
              <Image
                src="/who-we-are.png"
                alt="Who We Are - Corporate Leader"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Mission Section */}
      <section className="py-20 bg-[#F1F8FF] dark:bg-[#111724]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main mb-4">
            Our Mission
          </h2>
          <p className="text-text-desc text-sm sm:text-base md:text-lg max-w-3xl mx-auto mb-12 leading-relaxed">
            At Bullrise, we believe technology should create meaningful impact. We help businesses transform digitally through innovative IT services and empower futures through skills and training.
          </p>
          <div className="relative w-full h-[250px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-lg border border-border">
            <Image
              src="/our-mission.png"
              alt="Our Mission"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-text-main mb-12">
            Meet the Creative Minds Behind <span className="text-primary">Bullrise</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {siteConfig.team.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-background-card rounded-[20px] overflow-hidden shadow-sm border border-border/50 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="relative h-[320px] w-full bg-slate-50 dark:bg-slate-900">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 text-center bg-white dark:bg-background-card border-t border-border/30">
                  <h3 className="text-lg font-bold text-text-main">
                    {member.name}
                  </h3>
                  <p className="text-sm text-text-muted mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Join Our Team Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[300px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-lg border border-border">
              <Image
                src="/join-team.png"
                alt="Join Our Team"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start">
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-main mb-4">
                Join Our Team
              </h2>
              <p className="text-text-desc text-base sm:text-lg mb-8 leading-relaxed">
                Looking to grow your career in a creative and technology-driven environment? Bullrise is committed to building a culture focused on innovation, collaboration, and professional growth.
              </p>
              <Link href="/career">
                <Button variant="primary" className="font-bold">
                  Explore Careers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions Section */}
      <section className="py-15 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-text-main">
              Frequently Asked Questions
            </h2>
          </div>
          
          <Accordion items={siteConfig.faqs} />
          
          <div className="text-center mt-12">
            <Link href="/career" className="text-primary hover:text-primary-hover font-bold text-sm inline-flex items-center gap-1">
              <Button variant="outline" className="text-[#3096FF] bg-white">
                View All FAQ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="pb-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden py-12 px-6 md:py-16 md:px-16 text-center text-white shadow-sm">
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
                Whether you want to build a powerful web portal, deploy a scalable cloud app, or train your product teams, we are here to deliver success.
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
