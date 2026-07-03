"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { AuthProvider } from '@/context/AuthContext';

// Local mock API client for the contact inquiry form since the main api config was upgraded to Axios for DB interactions
const API_CONFIG = {
  endpoints: {
    contact: "/contact/submit",
  }
};

const mockApiClient = {
  async post(endpoint, data) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log(`[Mock API POST] ${endpoint}`, data);
    if (!data.name || !data.email || !data.message) {
      return {
        success: false,
        message: "Please fill in all required fields.",
      };
    }
    return {
      success: true,
      message: "Form submitted successfully! Thank you.",
    };
  }
};


export const LayoutWrapper = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'website-development',
    budget: 'under-$5,000',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Listen to the custom global modal trigger event
  useEffect(() => {
    const handleOpenModal = (event) => {
      if (event.detail?.service) {
        setFormData((prev) => ({ ...prev, service: event.detail.service }));
      }
      setIsModalOpen(true);
    };

    window.addEventListener('open-project-modal', handleOpenModal);
    return () => {
      window.removeEventListener('open-project-modal', handleOpenModal);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await mockApiClient.post(API_CONFIG.endpoints.contact, formData);
      if (response.success) {
        setSubmitStatus({ success: true, message: response.message });
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'website-development',
          budget: 'under-$5,000',
          message: ''
        });
        // Auto close modal after 2 seconds on success
        setTimeout(() => {
          setIsModalOpen(false);
          setSubmitStatus(null);
        }, 2200);
      } else {
        setSubmitStatus({ success: false, message: response.message });
      }
    } catch (error) {
      setSubmitStatus({ success: false, message: "An unexpected error occurred. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");
  const isAuthRoute = pathname === "/login" || pathname === "/register";

  if (isAdminRoute || isAuthRoute) {
    return (
      <AuthProvider>
        <main className="flex-grow">
          {children}
        </main>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />

      {/* Global Start Project modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          if (!isSubmitting) setIsModalOpen(false);
        }}
        title="Start Your Project With PaxTechs"
      >
        {submitStatus?.success ? (
          <div className="text-center py-8 px-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold text-text-main mb-2">Thank You!</h4>
            <p className="text-text-desc">{submitStatus.message}</p>
            <p className="text-xs text-text-muted mt-6">Closing this window...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-text-main mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-text-main mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-text-main mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  placeholder="(555) 000-0000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-text-main mb-1.5">
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                >
                  <option value="website-development">Website & Web App Development</option>
                  <option value="custom-software">Custom Software Development</option>
                  <option value="mobile-apps">Native Mobile App Development</option>
                  <option value="cross-platform">Cross-Platform Mobile Apps</option>
                  <option value="saas-development">SaaS Application Development</option>
                  <option value="software-integration">Software Integration Development</option>
                  <option value="ai-development">AI & Machine Learning Development</option>
                  <option value="app-store-deployment">App Store Deployment & ASO</option>
                  <option value="digital-marketing">Digital Marketing Services</option>
                  <option value="creative-branding">Creative & Branding Services</option>
                  <option value="other">Other Tech Services</option>
                </select>
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-text-main mb-1.5">
                  Estimated Budget
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                >
                  <option value="under-$5,000">Under $5,000</option>
                  <option value="$5,000---$10,000">$5,000 - $10,000</option>
                  <option value="$10,000---$25,000">$10,000 - $25,000</option>
                  <option value="over-$25,000">Over $25,000</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-text-main mb-1.5">
                Project Details *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                placeholder="Tell us about your project requirements..."
              />
            </div>

            {submitStatus && !submitStatus.success && (
              <div className="text-red-600 text-sm font-medium bg-red-50 dark:bg-red-950/20 p-3 rounded-lg border border-red-200 dark:border-red-900">
                {submitStatus.message}
              </div>
            )}

            <div className="pt-2 flex justify-end gap-3">
              <Button
                type="button"
                variant="white"
                onClick={() => setIsModalOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
              >
                Submit Inquiry
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </AuthProvider>
  );
};
