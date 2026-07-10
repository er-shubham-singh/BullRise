"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { StartProjectTrigger } from '@/components/StartProjectTrigger';
import { AnimatedCounter } from '@/components/AnimatedCounter';

const companyLogos = [
  { src: '/trustedCompany/EA.png', alt: 'EA Logo' },
  { src: '/trustedCompany/Logo.svg (1).png', alt: 'Company Logo' },
  { src: '/trustedCompany/dropbox_logo.svg.png', alt: 'Dropbox Logo' },
  { src: '/trustedCompany/intuit_logo.svg.png', alt: 'Intuit Logo' }
];

const logoList = [...companyLogos, ...companyLogos, ...companyLogos];
const displayLogos = [...logoList, ...logoList];

const coursesData = [
  {
    id: "c-1",
    title: "UI/UX Design",
    description: "Learn modern UI/UX design principles, wireframing, prototyping, and user-centered design using industry tools like Figma.",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&q=80",
    price: "₹ 14,999"
  },
  {
    id: "c-2",
    title: "Web Development",
    description: "Master HTML, CSS, JavaScript, React, Next.js, and modern back-end integration concepts.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    price: "₹ 19,999"
  },
  {
    id: "c-3",
    title: "Data Analytics",
    description: "Dive into SQL, Python, Excel, PowerBI, and learn to make data-driven corporate decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    price: "₹ 12,999"
  },
  {
    id: "c-4",
    title: "Graphic Design",
    description: "Master Adobe Illustrator, Photoshop, Indesign, and core typography and branding rules.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    price: "₹ 9,999"
  }
];

export default function Home() {
  const containerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const scroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount = containerRef.current.clientWidth;
      containerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          containerRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
        }
      }
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused]);
  return (
    <div className="bg-background">
      
      {/* 1. Hero Section */}
<section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-white bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/images/BannerBg.png')",
    }}
  />

  {/* Content */}
  <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
    <p className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-[600] text-black leading-tight">
      Helping Businesses
      <br />
      Grow Digitally & Careers
      <br />
      Grow Professionally
    </p>

    <p className="mt-8 max-w-[900px] mx-auto text-sm sm:text-base md:text-xl text-slate-600 leading-relaxed">
      Bullrise delivers innovative IT services and career-focused training programs designed to help
       businesses succeed and students build future-ready skills
    </p>
    <div className='flex gap-4 mt-6 items-center justify-center z-10'>
      <Button variant="primary" className="font-semibold">
        Explore Services
      </Button>
      <Button variant="outline" className="bg-white hover:bg-blue-50 font-semibold">
        Join Courses
      </Button>
    </div>
  </div>
</section>

      {/* 2. Stats Section */}
      <section className=" py-12 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-text-main leading-tight">
              Trusted by 50+ Businesses Across Industries
            </h2>
          </div>

          {/* Infinite Logo Carousel */}
          <div className="w-full overflow-hidden relative py-4">
            {/* <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background-alt to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background-alt to-transparent z-10 pointer-events-none" />
             */}
            <div className="flex animate-logo-scroll w-max items-center gap-20">
              {displayLogos.map((logo, idx) => (
                <div key={idx} className="flex-shrink-0 h-10 w-32 relative flex items-center justify-center">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-full max-w-full object-contain  hover:opacity-100 transition-opacity duration-200 dark:brightness-0 dark:invert"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2.2. Professional Courses Section */}
      <section className="py-20 bg-[#F1F8FF] dark:bg-[#111724] border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-main">
                Professional Courses & Training
              </h2>
              <p className="mt-3 text-text-desc text-base">
                Build industry-ready skills through practical, expert-led training programs.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/courses">
                <Button variant="outline" className="bg-white hover:bg-blue-50 font-bold">
                  Explore Courses
                </Button>
              </Link>
            </div>
          </div>

          {/* Slider Container */}
          <div 
            ref={containerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-none pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {coursesData.map((course) => (
              <div 
                key={course.id} 
                className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start bg-background-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col"
              >
                {/* Course Image */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Course Details */}
                <div className="p-5 md:p-6 flex-grow flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-text-main">
                  {course.title}
                </h3>
                <p className="text-sm text-text-desc mt-1.5 leading-relaxed line-clamp-3">
                  {course.description}
                </p>
              </div>
              
              {/* Footer (Enroll Button & Price) */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                <Button variant="outline" className="font-semibold text-sm bg-white hover:bg-blue-50">
                  Enroll Now
                </Button>
                <span className="text-lg font-bold text-text-main">
                  {course.price}
                </span>
              </div>
            </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows below Cards */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-border bg-background hover:bg-background-alt text-text-main hover:text-primary transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
              aria-label="Previous Slide"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-border bg-background hover:bg-background-alt text-text-main hover:text-primary transition-all duration-200 cursor-pointer shadow-sm hover:scale-105 active:scale-95"
              aria-label="Next Slide"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
      </section>

      {/* 2.5. Stats/Solutions Section */}
      <section className="py-20 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-16">
            <div className="md:col-span-6">
              <h2 className="text-4xl font-extrabold text-text-main leading-tight tracking-tight">
                Trusted digital and<br />IT solutions
              </h2>
            </div>
            <div className="md:col-span-6 text-text-desc text-base sm:text-lg leading-relaxed md:text-right">
              We get involved in each project to offer useful, modern technology<br className="hidden md:inline" /> adapted to what you really need.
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

      {/* 3. Who We Are */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 relative">
                Who We Are
              </h2>
              <div className="space-y-4 text-text-desc">
                <p className="text-base sm:text-lg leading-relaxed font-medium">
                  At Bullrise, we believe technology should create meaningful impact. We help businesses transform digitally through innovative IT services and empower future professionals with industry-focused training programs designed for real-world success.
                </p>
              </div>
              <Button variant="outline" className="bg-white hover:bg-blue-50 font-bold mt-5">
                More about us
              </Button>
            </div>
            <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border">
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

      {/* 4. Testimonials Section */}
      <section className="py-20 bg-[#F1F8FF] dark:bg-[#111724]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-main leading-tight tracking-tight">
                What Our Clients Say
              </h2>
              <p className="mt-4 text-text-desc text-base sm:text-lg leading-relaxed">
                Trusted by businesses, startups, and learners for delivering innovative digital solutions and professional training experiences.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link href="/testimonials">
                <Button variant="outline" className="bg-white hover:bg-blue-50 font-bold border-primary text-primary">
                  View Customer Stories
                </Button>
              </Link>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {siteConfig.testimonials.map((test, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-background-card rounded-[24px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100/50 dark:border-slate-800/50 flex flex-col justify-between"
              >
                <div>
                  {/* Company Name */}
                  <div className="mb-6">
                    <span className="font-extrabold text-2xl tracking-widest text-text-main uppercase">
                      {test.company}
                    </span>
                  </div>
                  {/* Quote */}
                  <p className="text-text-desc text-sm md:text-base leading-relaxed font-normal mb-8">
                    “{test.quote}”
                  </p>
                </div>
                {/* Author Info */}
                <div>
                  <h4 className="text-base font-bold text-text-main">
                    {test.author}
                  </h4>
                  <p className="text-sm text-text-muted mt-1">
                    {test.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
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
              <Button   variant='outline' className='text-[#3096FF] bg-white' >View All FAQ</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Call to Action Banner */}
      <section className="pb-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="relative rounded-2xl overflow-hidden py-12 px-6 md:py-16 md:px-16 text-center text-white">

  <div
    className="absolute inset-0 bg-white bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/images/WaterDrops.png')",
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
