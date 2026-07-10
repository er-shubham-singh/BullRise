"use client";

import React from 'react';
import Image from 'next/image';
import { Globe, Monitor, Cpu, Shield, HelpCircle, Activity } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { StartProjectTrigger } from '@/components/StartProjectTrigger';
import { Button } from '@/components/ui/Button';

export default function WebsiteDevelopment() {
  const services = [
    {
      title: "Custom Development",
      description: "Leverage our skilled developers to bring your unique web application to life, tailored to your specific business needs.",
      icon: <Globe className="w-8 h-8 text-primary" />
    },
    {
      title: "Portal Development",
      description: "Transform your online presence with dynamic and user-friendly portals tailored to your unique business requirements.",
      icon: <Monitor className="w-8 h-8 text-primary" />
    },
    {
      title: "SaaS Development",
      description: "Experience the power of Software as a Service (SaaS) with our innovative development solutions, providing scalable and efficient software delivery.",
      icon: <Cpu className="w-8 h-8 text-primary" />
    },
    {
      title: "Dynamic Web Apps",
      description: "We specialize in creating interactive, responsive, and feature-rich web applications that adapt to user behavior and deliver a dynamic user experience.",
      icon: <Activity className="w-8 h-8 text-primary" />
    },
    {
      title: "Testing and Quality Assurance",
      description: "Ensure the reliability and performance of your web application through rigorous testing procedures and quality assurance.",
      icon: <Shield className="w-8 h-8 text-primary" />
    },
    {
      title: "Scalability and Future-Proofing",
      description: "Build scalable solutions that adapt to your growing needs, ensuring your web application remains relevant in the ever-evolving digital landscape.",
      icon: <HelpCircle className="w-8 h-8 text-primary" />
    }
  ];

  return (
    <div className="bg-background">
      
      {/* 1. Hero Section */}
      <section className="relative py-20 overflow-hidden bg-slate-900 text-white min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/web-dev-hero.png"
            alt="Website Development Banner Code"
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              Website<br />
              <span className="text-primary">Development</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed max-w-xl">
              We design and construct high-performance digital architectures tailored to grow your revenue, support your traffic, and optimize conversion funnels.
            </p>
            <StartProjectTrigger />
          </div>
        </div>
      </section>

      {/* 2. Build Powerful Websites Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-text-main leading-tight mb-6">
                Build Powerful Websites<br />
                That Drive Business Growth
              </h2>
              <div className="space-y-4 text-text-desc text-base leading-relaxed">
                <p>
                  A professional website is more than just an online presence—it is a powerful tool for attracting customers, building trust, and growing your business. At Bullrise, we design and develop modern, responsive, and high-performance websites tailored to your business goals.
                </p>
                <p>
                  Our website development solutions combine creativity, user experience, and cutting-edge technology to deliver fast, secure, and scalable websites. From corporate websites and business portals to e-commerce platforms and custom web applications, we help businesses create impactful digital experiences that engage users and drive results.
                </p>
              </div>
            </div>
            
            <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border">
              <Image
                src="/web-dev-details.png"
                alt="Web Development Code on Screen"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Services Section */}
      <section className="py-20 bg-background-alt border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-text-main leading-tight">
                Our End-to-End Web App<br />
                Development Services
              </h2>
            </div>
            <div>
              <StartProjectTrigger />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="group" padded={true}>
                <div className="mb-6 w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-text-main group-hover:text-primary transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-text-desc text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            ))}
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
