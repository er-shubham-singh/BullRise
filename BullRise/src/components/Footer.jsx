import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0071E6] text-white pt-16 pb-56 overflow-hidden">
      
      {/* Decorative top wave/glow border */}
      <div className="" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Slogan Header */}
        <div className="text-center mb-12">
          <p className="text-lg md:text-[24px] font-medium italic">
            "Empowering wealth through knowledge"
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12">
          
          {/* Column 1: Company */}
          <div>
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Company
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/about" className="hover:text-white hover:underline transition-all">About</Link></li>
              <li><Link href="/blog" className="hover:text-white hover:underline transition-all">Insights</Link></li>
              <li><Link href="/career" className="hover:text-white hover:underline transition-all">Careers</Link></li>
              <li><Link href="/support" className="hover:text-white hover:underline transition-all">Support</Link></li>
              <li><Link href="/testimonials" className="hover:text-white hover:underline transition-all">Testimonials/review</Link></li>

            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Services
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">Website Development</Link></li>
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">App Development</Link></li>
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">Graphic Design</Link></li>
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">Video Editing</Link></li>
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">Social Media Marketing</Link></li>
              <li><Link href="/services/website-development" className="hover:text-white hover:underline transition-all">SEO Optimization</Link></li>
            </ul>
          </div>

          {/* Column 3: Courses */}
          <div>
            <h4 className="font-bold text-smbase uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Courses
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/courses" className="hover:text-white hover:underline transition-all">Data Analytics</Link></li>
              <li><Link href="/courses" className="hover:text-white hover:underline transition-all">Stock Market</Link></li>
              <li><Link href="/courses" className="hover:text-white hover:underline transition-all">Website Development</Link></li>
              <li><Link href="/courses" className="hover:text-white hover:underline transition-all">Advanced Excel</Link></li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Social
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all">Instagram</a></li>
              <li><a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all">Facebook</a></li>
              <li><a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-all">Twitter (X)</a></li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Legal
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/" className="hover:text-white hover:underline transition-all">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-white hover:underline transition-all">Terms of Services</Link></li>
              <li><Link href="/" className="hover:text-white hover:underline transition-all">Refund Policy</Link></li>
              <li><Link href="/" className="hover:text-white hover:underline transition-all">Cookie Policy</Link></li>
            </ul>
          </div>

        </div>

      </div>

      {/* Watermark brand name shown in giant letters across the background */}
      <div className="absolute bottom-[25px] left-0 right-0 w-full flex justify-center pointer-events-none select-none h-auto opacity-10">
        <h2 className="text-[120px] md:text-[220px] font-bold text-[red] tracking-widest leading-none select-none uppercase">
          {siteConfig.logoText} 
        </h2>
      </div>

    </footer>
  );
};
