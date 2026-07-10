import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0071E6] text-white pt-12 pb-32 sm:pb-48 md:pb-56 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Slogan Header */}
        <div className="text-center mb-12">
          <p className="text-lg md:text-[24px] font-medium italic text-slate-100">
            "Engineering high-performance systems for global scale"
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1: Company */}
          <div className="col-span-1 order-1">
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Company
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/about" className="hover:underline transition-all">About Us</Link></li>
              <li><Link href="/testimonials" className="hover:underline transition-all">Testimonials</Link></li>
              <li><Link href="/support" className="hover:underline transition-all">Support & Contact</Link></li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="col-span-2 order-3 md:order-2">
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Services
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-base text-white">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.id}`} className="hover:underline transition-all block">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="col-span-1 sm:col-span-2 pt-2 border-t border-white/10">
                <Link href="/services" className="font-bold hover:underline transition-all text-[#C6D7FD] block">
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social */}
          <div className="col-span-1 order-2 md:order-3">
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Social
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline transition-all">Instagram</a></li>
              <li><a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline transition-all">Facebook</a></li>
              <li><a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="hover:underline transition-all">Twitter (X)</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="col-span-1 order-4">
            <h4 className="font-bold text-base uppercase tracking-wider mb-4 text-[#C6D7FD]">
              Legal
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li><Link href="/" className="hover:underline transition-all">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:underline transition-all">Terms of Service</Link></li>
              <li><Link href="/" className="hover:underline transition-all">Refund Policy</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-200 gap-4">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p>Designed and engineered professionally for enterprise scale.</p>
        </div>

      </div>

      {/* Watermark brand name shown in giant letters across the background */}
      <div className="absolute bottom-[25px] left-0 right-0 w-full flex justify-center pointer-events-none select-none h-auto opacity-[0.04]">
        <h2 className="text-[70px] sm:text-[120px] md:text-[220px] font-bold text-white tracking-widest leading-none select-none uppercase">
          {siteConfig.logoText} 
        </h2>
      </div>

    </footer>
  );
};
