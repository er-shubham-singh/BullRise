"use client";

import React from 'react';
import { Quote, Star } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Card } from '@/components/ui/Card';
import { StartProjectTrigger } from '@/components/StartProjectTrigger';
import { Button } from '@/components/ui/Button';

export default function Testimonials() {
  return (
    <div className="bg-background">
      
      {/* 1. Hero Title Header */}
      <section className="pt-24 sm:pt-28 lg:pt-32 pb-10 md:pb-20 bg-background-alt border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary uppercase">
            Client Success Stories
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-text-main mt-4 mb-6 leading-tight">
            What Our <span className="text-primary">Clients Say</span>
          </h1>
          <p className="max-w-2xl mx-auto text-text-desc text-base sm:text-lg leading-relaxed">
            Trusted by businesses, quant funds, and startups worldwide for delivering low-latency trading engines, secure payment portals, and high-fidelity UI/UX design.
          </p>
        </div>
      </section>

      {/* 2. Grid of Testimonial Cards */}
      <section className="py-8 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteConfig.testimonials.map((test, idx) => (
              <Card key={idx} className="relative flex flex-col justify-between" padded={true}>
                <div>
                  {/* Top Quote Icon and Brand Logo */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-extrabold text-lg tracking-widest text-primary">
                      {test.company}
                    </span>
                    <Quote className="w-6 h-6 text-primary/20 rotate-180" />
                  </div>
                  
                  {/* Testimonial Text */}
                  <p className="text-text-desc text-base italic leading-relaxed mb-8">
                    "{test.quote}"
                  </p>
                </div>
                
                {/* Author Info */}
                <div className="border-t border-border/60 pt-5 mt-auto flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-text-main">
                      {test.author}
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5">
                      {test.role} at {test.company}
                    </p>
                  </div>
                  
                  {/* 5-star Rating */}
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* 3. Call to Action Banner */}
      <section className="pb-10 md:pb-16 bg-background relative">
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
                Whether you want to build a powerful web portal, deploy a scalable cloud app, or automate your trading systems, we are here to deliver success.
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
