"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Briefcase, MapPin, Clock, ArrowRight, User, Mail, Link as LinkIcon, FileText } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Accordion } from '@/components/ui/Accordion';
import { mockApiClient, API_CONFIG } from '@/config/api';

export default function Career() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Application Form State
  const [formFields, setFormFields] = useState({
    name: '',
    email: '',
    resumeUrl: '',
    portfolioUrl: '',
    coverLetter: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const categories = ['All', 'Design', 'Development', 'Finance'];

  const filteredJobs = selectedCategory === 'All'
    ? siteConfig.jobs
    : siteConfig.jobs.filter(job => job.category === selectedCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFields(prev => ({ ...prev, [name]: value }));
  };

  const handleOpenApply = (job) => {
    setSelectedJob(job);
    setStatus(null);
  };

  const handleCloseApply = () => {
    if (!isSubmitting) {
      setSelectedJob(null);
      setFormFields({
        name: '',
        email: '',
        resumeUrl: '',
        portfolioUrl: '',
        coverLetter: ''
      });
    }
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const payload = {
        ...formFields,
        jobId: selectedJob?.id,
        jobTitle: selectedJob?.title
      };
      
      const response = await mockApiClient.post(API_CONFIG.endpoints.applyJob, payload);
      if (response.success) {
        setStatus({ success: true, message: "Your application has been received successfully! Our HR team will reach out to you shortly." });
        
        // Reset form details
        setFormFields({
          name: '',
          email: '',
          resumeUrl: '',
          portfolioUrl: '',
          coverLetter: ''
        });

        // Close modal after success delay
        setTimeout(() => {
          setSelectedJob(null);
          setStatus(null);
        }, 2500);
      } else {
        setStatus({ success: false, message: response.message });
      }
    } catch (err) {
      setStatus({ success: false, message: "An error occurred while submitting. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToOpenings = () => {
    const el = document.getElementById('openings-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-background">
      
      {/* 1. Hero Section */}
      <section className="relative py-20 bg-background-alt border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-text-main leading-tight mb-6">
                Build Your Future<br />
                With <span className="text-primary">Bullrise</span>
              </h1>
              <p className="text-text-desc text-sm sm:text-base md:text-lg mb-8 leading-relaxed max-w-lg">
                Join our team of creative developers, digital marketers, designers, and educators. 
                We offer a remote-friendly workspace, rapid growth timelines, and high-performance engineering incentives.
              </p>
              <div className="flex gap-4">
                <Button variant="primary" size="md" onClick={scrollToOpenings} className="font-bold">
                  View Open Positions
                </Button>
                <Button variant="outline" size="md" onClick={() => window.dispatchEvent(new CustomEvent('open-project-modal'))} className="font-bold">
                  Join As Partner
                </Button>
              </div>
            </div>
            
            <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-xl border border-border">
              <Image
                src="/career-hero.png"
                alt="Build your Future - Team high five"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Join Us Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-lg border border-border order-2 md:order-1">
              <Image
                src="/career-why.png"
                alt="Why Join Us - Whiteboard Meeting"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-text-main mb-6 relative">
                Why Join Us<br />
                Work With Innovation & Creativity
                <span className="absolute bottom-[-8px] left-0 w-16 h-1 bg-primary rounded-full" />
              </h2>
              <div className="space-y-4 text-text-desc text-sm sm:text-base leading-relaxed">
                <p>
                  At Bullrise, we focus on digital experiences that stand out. We provide engineers, designers, and managers the operational autonomy they need to build cutting-edge solutions.
                </p>
                <p>
                  We prioritize continuous professional learning, support remote work-life balance, and offer robust health, retirement, and equity incentives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Positions Board */}
      <section id="openings-section" className="py-20 bg-background-alt border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-text-main">
              Open Positions
            </h2>
            <p className="mt-2 text-text-desc text-sm">
              Filter roles by department and find your next career challenge below.
            </p>
          </div>

          {/* Filtering Buttons */}
          <div className="flex justify-center flex-wrap gap-3 mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-background-card border border-border text-text-desc hover:bg-background-alt hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Job Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card key={job.id} className="hover:-translate-y-1" padded={true}>
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary uppercase">
                      {job.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-text-muted font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {job.type}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-text-main mb-2">
                    {job.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-text-desc text-sm mb-6">
                    <MapPin className="w-4 h-4 text-text-muted" />
                    {job.location}
                  </div>
                  
                  <Button
                    variant="outline"
                    className="w-full font-bold"
                    onClick={() => handleOpenApply(job)}
                  >
                    Apply Now
                  </Button>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-text-muted">
                No job openings found in this category. Please check back later!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. FAQs Section */}
      <section className="pt-20 pb-10 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-text-main">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-text-desc text-sm">
              Everything you need to know about our recruitment process, hiring pipelines, and benefits.
            </p>
          </div>
          
          <Accordion items={siteConfig.faqs} />
        </div>
      </section>

      {/* 5. Start Project Banner */}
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


      {/* Application Form Modal */}
      <Modal
        isOpen={selectedJob !== null}
        onClose={handleCloseApply}
        title={selectedJob ? `Apply: ${selectedJob.title}` : 'Apply for Position'}
      >
        {status?.success ? (
          <div className="text-center py-8 px-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="text-2xl font-bold text-text-main mb-2">Application Received!</h4>
            <p className="text-text-desc">{status.message}</p>
            <p className="text-xs text-text-muted mt-6">Closing application portal...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            <div>
              <label htmlFor="app-name" className="block text-sm font-semibold text-text-main mb-1.5 flex items-center gap-1">
                <User className="w-4 h-4 text-text-muted" />
                Full Name *
              </label>
              <input
                type="text"
                id="app-name"
                name="name"
                value={formFields.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="app-email" className="block text-sm font-semibold text-text-main mb-1.5 flex items-center gap-1">
                <Mail className="w-4 h-4 text-text-muted" />
                Email Address *
              </label>
              <input
                type="email"
                id="app-email"
                name="email"
                value={formFields.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="app-resume" className="block text-sm font-semibold text-text-main mb-1.5 flex items-center gap-1">
                <FileText className="w-4 h-4 text-text-muted" />
                Resume Link (PDF/Drive URL) *
              </label>
              <input
                type="url"
                id="app-resume"
                name="resumeUrl"
                value={formFields.resumeUrl}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="https://drive.google.com/.../resume.pdf"
              />
            </div>

            <div>
              <label htmlFor="app-portfolio" className="block text-sm font-semibold text-text-main mb-1.5 flex items-center gap-1">
                <LinkIcon className="w-4 h-4 text-text-muted" />
                Portfolio or LinkedIn Link
              </label>
              <input
                type="url"
                id="app-portfolio"
                name="portfolioUrl"
                value={formFields.portfolioUrl}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div>
              <label htmlFor="app-cover" className="block text-sm font-semibold text-text-main mb-1.5">
                Cover Letter (Optional)
              </label>
              <textarea
                id="app-cover"
                name="coverLetter"
                value={formFields.coverLetter}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-text-main focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                placeholder="Tell us briefly why you are a great fit for Bullrise..."
              />
            </div>

            {status && !status.success && (
              <div className="text-red-600 text-sm font-medium bg-red-50 dark:bg-red-950/20 p-3 rounded-lg border border-red-200 dark:border-red-900">
                {status.message}
              </div>
            )}

            <div className="pt-2 flex justify-end gap-3">
              <Button
                type="button"
                variant="white"
                onClick={handleCloseApply}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
              >
                Submit Application
              </Button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
}
