"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { siteConfig } from '@/config/site';
import { Phone, MapPin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Support() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Website & Web App Development',
    message: ''
  });
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });

  // Listen to URL query params to pre-select a service
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const serviceParam = params.get('service');
      if (serviceParam) {
        const serviceMap = {
          'website-development': 'Website & Web App Development',
          'custom-software': 'Custom Software Development',
          'mobile-apps': 'Native Mobile App Development',
          'cross-platform': 'Cross-Platform Mobile Apps',
          'saas-development': 'SaaS Application Development',
          'software-integration': 'Software Integration Development',
          'ai-development': 'AI & Machine Learning Development',
          'app-store-deployment': 'App Store Deployment & ASO',
          'digital-marketing': 'Digital Marketing Services',
          'creative-branding': 'Creative & Branding Services'
        };
        const matchedTitle = serviceMap[serviceParam.toLowerCase()] || serviceMap[serviceParam];
        if (matchedTitle) {
          setFormData(prev => ({ ...prev, service: matchedTitle }));
        }
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });
    
    // Simulate API submission
    setTimeout(() => {
      setStatus({ submitting: false, success: true, error: null });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Trading & Algorithmic Systems',
        message: ''
      });
      // Clear success message after 3 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 3000);
    }, 1500);
  };

  return (
    <div className="bg-background min-h-screen">
      
      {/* 1. Contact Us Header & Form Section */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-[900] text-text-main leading-tight tracking-tight mb-4">
              Contact Us
            </h1>
            <p className="text-text-desc text-base sm:text-lg max-w-2xl mx-auto">
              Have a question or project in mind? Fill out the form below and our team will get back to you as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-background-card p-8 rounded-3xl border border-border/40 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John"
                  required
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary text-text-main placeholder-slate-400 text-sm transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="abc@gmail.com"
                  required
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary text-text-main placeholder-slate-400 text-sm transition-colors"
                />
              </div>

              {/* Contact Number */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Contact Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="John"
                  required
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary text-text-main placeholder-slate-400 text-sm transition-colors"
                />
              </div>

              {/* Service Interested In */}
              <div>
                <label className="block text-sm font-bold text-text-main mb-2">Service Interested In</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary text-text-main text-sm transition-colors"
                >
                  <option value="Website & Web App Development">Website & Web App Development</option>
                  <option value="Custom Software Development">Custom Software Development</option>
                  <option value="Native Mobile App Development">Native Mobile App Development</option>
                  <option value="Cross-Platform Mobile Apps">Cross-Platform Mobile Apps</option>
                  <option value="SaaS Application Development">SaaS Application Development</option>
                  <option value="Software Integration Development">Software Integration Development</option>
                  <option value="AI & Machine Learning Development">AI & Machine Learning Development</option>
                  <option value="App Store Deployment & ASO">App Store Deployment & ASO</option>
                  <option value="Digital Marketing Services">Digital Marketing Services</option>
                  <option value="Creative & Branding Services">Creative & Branding Services</option>
                  <option value="Other Tech Services">Other Tech Services</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-bold text-text-main mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How we can help?"
                rows="5"
                required
                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl focus:outline-none focus:border-primary text-text-main placeholder-slate-400 text-sm transition-colors resize-none"
              />
            </div>

            {/* Status alerts */}
            {status.success && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 rounded-xl text-sm font-semibold text-center">
                Your message has been sent successfully!
              </div>
            )}

            <div className="flex justify-center pt-2">
              <Button 
                type="submit" 
                variant="primary" 
                isLoading={status.submitting} 
                className="w-full sm:w-auto font-bold px-8 bg-[#0071E6] hover:bg-[#005bb8]"
              >
                Send your message
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Get in Touch Section */}
      <section className="py-20 bg-background border-t border-border/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-main mb-4">
              Get in Touch
            </h2>
            <p className="text-text-desc text-base max-w-2xl mx-auto">
              We're always ready to answer your questions and help you find the right solution for your business or career growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-12">
            {/* Map Column */}
            <div className="relative rounded-3xl overflow-hidden shadow-sm border border-border h-[320px] md:h-[400px]">
              <iframe 
                src="https://maps.google.com/maps?q=Doon%20University%20Road,%20Near%20Pashupati%20Heights,%20Mothrowala,%20Dehradun&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Details Column */}
            <div className="bg-primary-light/30 dark:bg-background-alt rounded-3xl p-8 flex flex-col justify-center space-y-6 shadow-sm border border-border/40">
              {/* Email */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-xs uppercase tracking-wider font-extrabold text-primary">Email</span>
                </div>
                <p className="text-text-main font-bold text-base">
                  info@paxtechs.com
                </p>
              </div>

              {/* Phone */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-xs uppercase tracking-wider font-extrabold text-primary">Phone</span>
                </div>
                <p className="text-text-main font-bold text-base">
                  {siteConfig.contact.phone}
                </p>
              </div>

              {/* Address */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-5 h-5 text-[#0071E6]" />
                  <span className="text-xs uppercase tracking-wider font-extrabold text-[#0071E6]">Address</span>
                </div>
                <p className="text-text-main font-bold text-base leading-relaxed">
                  2nd Floor, Chandel Tower, Doon University Road, Near Pashupati Heights, Mothrowala, Dehradun - 248121
                </p>
              </div>

              {/* Social Media Circular Links */}
              <div className="flex gap-4 pt-2">
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-[#0071E6] hover:text-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center w-10 h-10 rounded-full transition-all shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-[#0071E6] hover:text-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center w-10 h-10 rounded-full transition-all shadow-sm">
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href={siteConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-[#0071E6] hover:text-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center w-10 h-10 rounded-full transition-all shadow-sm">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Frequently Asked Questions Section */}
      <section className="py-20 bg-background border-t border-border/40">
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
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Call to Action Banner */}
      <section className="pb-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden py-16 px-8 md:px-16 text-center text-white shadow-sm">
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
