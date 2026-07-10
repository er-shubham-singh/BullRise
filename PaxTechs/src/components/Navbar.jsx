"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, TrendingUp, DollarSign, Cpu, Sparkles, Activity, Video, ChevronDown, Megaphone, Palette, BookOpen, Users, Code, Layers, Smartphone, Eye, Rocket, GitBranch } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  // Handle shadow/backdrop changes when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4 text-primary" />;
      case 'DollarSign':
        return <DollarSign className="w-4 h-4 text-primary" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-primary" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-primary" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-primary" />;
      case 'Video':
        return <Video className="w-4 h-4 text-primary" />;
      case 'Megaphone':
        return <Megaphone className="w-4 h-4 text-primary" />;
      case 'Palette':
        return <Palette className="w-4 h-4 text-primary" />;
      case 'BookOpen':
        return <BookOpen className="w-4 h-4 text-primary" />;
      case 'Users':
        return <Users className="w-4 h-4 text-primary" />;
      case 'Code':
        return <Code className="w-4 h-4 text-primary" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-primary" />;
      case 'Smartphone':
        return <Smartphone className="w-4 h-4 text-primary" />;
      case 'Eye':
        return <Eye className="w-4 h-4 text-primary" />;
      case 'Rocket':
        return <Rocket className="w-4 h-4 text-primary" />;
      case 'GitBranch':
        return <GitBranch className="w-4 h-4 text-primary" />;
      default:
        return <Cpu className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <>
      <header
        className={`fixed z-40 transition-all duration-300 left-0 right-0 mx-auto w-[calc(100%-2rem)] max-w-5xl ${scrolled
          ? 'top-2 py-2 shadow-lg bg-background-card/90 border border-border/80 rounded-full'
          : 'top-4 py-3 bg-background-card/80 border border-border/50 rounded-full'
          } backdrop-blur-md px-6`}
      >
        <div className="flex items-center justify-between w-full">
  
            {/* Logo Brand */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <img src='/images/logo.png' alt="PaxTechs Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-text-main group-hover:text-primary transition-colors">
                {siteConfig.logoText}
              </span>
            </Link>
  
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link
                href="/about"
                className={`relative font-semibold text-sm transition-colors duration-200 py-1 ${pathname === '/about' ? 'text-primary' : 'text-text-desc hover:text-primary'
                  }`}
              >
                Company
                {pathname === '/about' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in slide-in-from-bottom-1 duration-300" />
                )}
              </Link>
  
              {/* Services Dropdown Trigger */}
              <div className="relative group/dropdown">
                <Link
                  href="/services"
                  className="flex items-center gap-1 font-semibold text-sm text-text-desc hover:text-primary transition-colors py-1 cursor-pointer focus:outline-none"
                >
                  Services
                  <ChevronDown className="w-4 h-4 transition-transform group-hover/dropdown:rotate-180 duration-200" />
                </Link>
  
                {/* Services Dropdown Panel */}
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[840px] bg-background-card border border-border rounded-2xl shadow-xl overflow-hidden invisible group-hover/dropdown:visible opacity-0 group-hover/dropdown:opacity-100 transition-all duration-200 transform translate-y-2 group-hover/dropdown:translate-y-0 z-50 p-5">
                  <div className="grid grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-2 scrollbar-thin">
                    {siteConfig.services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="flex items-start gap-3.5 p-2.5 rounded-xl hover:bg-background-alt transition-colors group/item"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-primary/20 transition-colors">
                          {getServiceIcon(service.icon)}
                        </div>
                        <div className="text-left overflow-hidden">
                          <div className="font-bold text-xs text-text-main group-hover/item:text-primary transition-colors leading-tight truncate">
                            {service.title}
                          </div>
                          <p className="text-[10px] text-text-muted mt-0.5 leading-snug line-clamp-2">
                            {service.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
  
              <Link
                href="/blogs"
                className={`relative font-semibold text-sm transition-colors duration-200 py-1 ${pathname === '/blogs' ? 'text-primary' : 'text-text-desc hover:text-primary'
                  }`}
              >
                Blogs
                {pathname === '/blogs' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in slide-in-from-bottom-1 duration-300" />
                )}
              </Link>
  
              <Link
                href="/support"
                className={`relative font-semibold text-sm transition-colors duration-200 py-1 ${pathname === '/support' ? 'text-primary' : 'text-text-desc hover:text-primary'
                  }`}
              >
                Support
                {pathname === '/support' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in slide-in-from-bottom-1 duration-300" />
                )}
              </Link>
            </nav>
  
            {/* Desktop Actions Area */}
            <div className="hidden lg:flex items-center gap-5">
              <ThemeToggle />
              <Link href="/support">
                <span className="inline-flex items-center gap-2 bg-primary text-white hover:bg-primary-hover px-5 py-2.5 rounded-full text-sm font-bold shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all hover:-translate-y-0.5 cursor-pointer">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
  
            {/* Mobile Actions Area */}
            <div className="flex items-center gap-3 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-text-desc hover:bg-background-alt transition-colors duration-150 focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
        </div>
      </header>
  
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            style={{ animation: 'fadeInBackdrop 0.3s ease forwards' }}
            onClick={() => setIsOpen(false)}
          />
          
          {/* Side Drawer */}
          <div
            className="fixed inset-y-0 left-0 w-[300px] max-w-[85vw] bg-background-card/95 backdrop-blur-lg z-50 lg:hidden shadow-2xl border-r border-border flex flex-col h-[100dvh]"
            style={{ animation: 'slideInFromLeft 0.3s ease forwards' }}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-background-card/80 backdrop-blur-md sticky top-0 z-30">
              <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                <div className="w-10 h-10 overflow-hidden flex items-center justify-center">
                  <img src='/images/logo.png' alt="PaxTechs Logo" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-lg tracking-tight text-text-main uppercase">
                  {siteConfig.logoText}
                </span>
              </Link>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg text-text-desc hover:bg-background-alt transition-colors"
                aria-label="Close Navigation Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
  
            {/* Drawer Links */}
            <div className="flex-grow px-4 py-6 overflow-y-auto scrollbar-none space-y-3">
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-lg font-bold text-base transition-colors ${
                  pathname === '/about' ? 'bg-primary-light text-primary' : 'text-text-desc hover:bg-background-alt'
                }`}
              >
                Company
              </Link>
  
              {/* Mobile Services Section (Interactive Dropdown) */}
              <div className="px-4 py-2 bg-background-alt/40 border border-border/50 rounded-xl">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex justify-between items-center w-full mb-1 text-xs uppercase tracking-wider font-extrabold text-text-muted hover:text-primary focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    Our Services
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                  </span>
                  <Link
                    href="/services"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsOpen(false);
                    }}
                    className="text-[10px] font-bold text-primary hover:underline flex items-center gap-0.5 normal-case"
                  >
                    View All <ArrowRight className="w-3 h-3" />
                  </Link>
                </button>
                {mobileServicesOpen && (
                  <div className="pl-2 border-l border-border space-y-1 mt-2 animate-in fade-in slide-in-from-top-1 duration-200 text-left">
                    {siteConfig.services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        onClick={() => setIsOpen(false)}
                        className={`block py-2 px-3 rounded-lg text-xs font-semibold transition-colors ${
                          pathname === `/services/${service.id}` ? 'text-primary bg-primary/5 font-bold' : 'text-text-desc hover:bg-background-alt'
                        }`}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
  
              <Link
                href="/blogs"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-lg font-bold text-base transition-colors ${
                  pathname === '/blogs' ? 'bg-primary-light text-primary' : 'text-text-desc hover:bg-background-alt'
                }`}
              >
                Blogs
              </Link>
  
              <Link
                href="/support"
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2.5 rounded-lg font-bold text-base transition-colors ${
                  pathname === '/support' ? 'bg-primary-light text-primary' : 'text-text-desc hover:bg-background-alt'
                }`}
              >
                Support
              </Link>
            </div>

            {/* Pinned Bottom Drawer Footer */}
            <div className="p-4 border-t border-border bg-background-card/90 backdrop-blur-md sticky bottom-0 z-30 mt-auto">
              <Link href="/support" onClick={() => setIsOpen(false)} className="block w-full">
                <span className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-hover text-white hover:opacity-95 py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer">
                  Get Started <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
};
