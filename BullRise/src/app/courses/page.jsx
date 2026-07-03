"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Layers, Calendar, User, ChevronLeft, ChevronRight, Star, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';
import { StartProjectTrigger } from '@/components/StartProjectTrigger';
import api from '@/config/api';
import { useAuth } from '@/context/AuthContext';

export default function Courses() {
  const { user } = useAuth() || {};
  const [activeTab, setActiveTab] = useState("catalog");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCourses, setTotalCourses] = useState(0);

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [enrolledLoading, setEnrolledLoading] = useState(false);
  const limit = 6;

  const fetchEnrolledCourses = async () => {
    setEnrolledLoading(true);
    try {
      const response = await api.get("/payments/my-courses");
      if (response.data?.success) {
        setEnrolledCourses(response.data.courses || []);
      }
    } catch (err) {
      console.error("Error fetching enrolled courses:", err);
    } finally {
      setEnrolledLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "my-courses" && user) {
      fetchEnrolledCourses();
    }
  }, [activeTab, user]);

  useEffect(() => {
    const handleSwitchTab = () => {
      setActiveTab("my-courses");
      setTimeout(() => {
        const coursesSection = document.getElementById("courses-board");
        if (coursesSection) {
          coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    };
    window.addEventListener('switch-to-my-courses', handleSwitchTab);
    return () => window.removeEventListener('switch-to-my-courses', handleSwitchTab);
  }, []);

  const fetchCourses = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/courses`, {
        params: {
          page,
          limit,
          isPublished: true
        }
      });
      if (response.data?.success) {
        setCourses(response.data.courses || []);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotalCourses(response.data.pagination?.totalCourses || 0);
      } else {
        throw new Error(response.data?.message || "Failed to load courses");
      }
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError(err.message || "An error occurred while fetching courses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Smooth scroll to courses section
    const coursesSection = document.getElementById("courses-board");
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const partners = [
    { name: "Intuit", logo: "INTUIT" },
    { name: "Stripe", logo: "STRIPE" },
    { name: "Microsoft", logo: "MICROSOFT" },
    { name: "Adobe", logo: "ADOBE" },
    { name: "Google", logo: "GOOGLE" }
  ];

  return (
    <div className="bg-background">
      
      {/* 1. Hero Banner */}
      <section className="relative py-20 bg-background-alt border-b border-border overflow-hidden">
        {/* Background visual shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-2xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary uppercase">
            Education & Academy
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-text-main mt-4 mb-6 leading-tight max-w-4xl mx-auto">
            Helping Businesses Grow Digitally & <br />
            Careers Grow <span className="text-primary">Professionally</span>
          </h1>
          <p className="max-w-2xl mx-auto text-text-desc text-base sm:text-lg mb-8 leading-relaxed">
            Gain industry-relevant knowledge led by domain experts. We offer targeted professional courses and share valuable technology insights to keep you ahead of the digital curve.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#courses-board">
              <Button variant="primary" size="md" className="font-bold">
                View Open Courses
              </Button>
            </a>
            <a href="#insights-board">
              <Button variant="outline" size="md" className="font-bold">
                Explore Blog
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Trusted Partners Strip */}
      <section className="py-12 bg-background border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-text-muted uppercase tracking-widest mb-6">
            Trusted by 50+ Businesses Across Industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {partners.map((partner, idx) => (
              <span key={idx} className="font-black text-lg md:text-xl tracking-widest text-text-main">
                {partner.logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Professional Courses Section */}
      <section id="courses-board" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary uppercase">
              Course Catalog
            </span>
            <h2 className="text-3xl font-extrabold text-text-main mt-3">
              Professional Courses & Training
            </h2>
            <p className="mt-2 text-text-desc text-sm">
              Hands-on training, live mentorship, and real-world portfolio capstones to help you level up.
            </p>
          </div>

          {/* Tabs selector */}
          {user && (
            <div className="flex justify-center gap-4 mb-12 border-b border-border pb-6 max-w-md mx-auto">
              <button
                type="button"
                onClick={() => setActiveTab("catalog")}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer border ${
                  activeTab === "catalog"
                    ? "bg-primary text-white border-primary shadow-lg"
                    : "border-border text-text-muted hover:bg-background-alt hover:text-text-main"
                }`}
              >
                Course Catalog
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("my-courses")}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer border ${
                  activeTab === "my-courses"
                    ? "bg-primary text-white border-primary shadow-lg"
                    : "border-border text-text-muted hover:bg-background-alt hover:text-text-main"
                }`}
              >
                My Enrolled Courses
              </button>
            </div>
          )}

          {activeTab === "catalog" ? (
            <>
              {loading ? (
                /* Skeleton Loading State */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-background-card rounded-xl border border-border animate-pulse overflow-hidden">
                      <div className="h-48 bg-border/40 w-full" />
                      <div className="p-6 space-y-4">
                        <div className="h-4 bg-border/40 rounded w-1/4" />
                        <div className="h-6 bg-border/40 rounded w-3/4" />
                        <div className="h-4 bg-border/40 rounded w-1/2" />
                        <div className="h-4 bg-border/40 rounded w-2/3" />
                        <div className="h-10 bg-border/40 rounded w-full pt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                /* Error State */
                <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl border border-dashed border-red-200 bg-red-50/5 text-center max-w-lg mx-auto">
                  <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
                  <h3 className="text-lg font-bold text-text-main mb-1">Failed to load courses</h3>
                  <p className="text-sm text-text-desc mb-4">{error}</p>
                  <Button variant="outline" size="sm" onClick={() => fetchCourses(currentPage)}>
                    Try Again
                  </Button>
                </div>
              ) : courses.length === 0 ? (
                /* Empty State */
                <div className="text-center py-16 px-4 border border-dashed border-border rounded-xl bg-background-alt max-w-md mx-auto">
                  <BookOpen className="w-12 h-12 text-text-muted mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-text-main mb-1">No courses found</h3>
                  <p className="text-sm text-text-desc mb-4">We are currently preparing new professional content. Check back soon!</p>
                </div>
              ) : (
                /* Course Grid */
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => {
                      const hasDiscount = course.discountPrice > 0 && course.discountPrice < course.price;
                      return (
                        <Card key={course._id} className="border border-border flex flex-col justify-between" padded={false} hoverEffect={true}>
                          {/* Image Thumbnail */}
                          <div className="relative h-48 w-full bg-border/10 overflow-hidden group">
                            <Image
                              src={course.image || '/blog-placeholder.png'}
                              alt={course.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                            />
                            <div className="absolute top-3 left-3 bg-primary text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded shadow-md">
                              {course.tag}
                            </div>
                          </div>

                          {/* Card Info Content */}
                          <div className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between text-[11px] text-text-muted font-bold tracking-wider mb-2">
                                <span className="bg-background-alt px-2.5 py-1 rounded border border-border/50 uppercase">
                                  {course.level}
                                </span>
                                <span className="bg-background-alt px-2.5 py-1 rounded border border-border/50">
                                  {course.language}
                                </span>
                              </div>

                              <h3 className="text-lg font-bold text-text-main leading-snug mb-1 hover:text-primary transition-colors line-clamp-2">
                                <Link href={`/courses/${course._id}`}>{course.title}</Link>
                              </h3>

                              <p className="text-xs text-text-desc mb-3 font-semibold">
                                By {course.owner ? `${course.owner.firstName} ${course.owner.lastName}` : 'Academy Team'}
                              </p>

                              {/* Ratings Row */}
                              <div className="flex items-center gap-1.5 mb-3">
                                <span className="text-xs font-bold text-amber-500">{course.rating || '4.8'}</span>
                                <div className="flex items-center text-amber-400">
                                  {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} className="w-3 h-3 fill-current" />
                                  ))}
                                </div>
                                <span className="text-[10px] text-text-muted font-medium">(25 ratings)</span>
                              </div>

                              <p className="text-text-desc text-xs leading-relaxed line-clamp-2 mb-4">
                                {course.description}
                              </p>
                            </div>

                            {/* Footer & Pricing */}
                            <div className="border-t border-border/60 pt-4 mt-auto">
                              <div className="flex justify-between items-baseline mb-4">
                                <div className="text-xs font-semibold text-text-muted flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {course.duration}
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                  {hasDiscount ? (
                                    <>
                                      <span className="text-lg font-extrabold text-text-main">
                                        ₹{course.discountPrice}
                                      </span>
                                      <span className="text-xs text-text-muted line-through">
                                        ₹{course.price}
                                      </span>
                                    </>
                                  ) : (
                                    <span className="text-lg font-extrabold text-text-main">
                                      {course.price > 0 ? `₹${course.price}` : 'Free'}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <Link href={`/courses/${course._id}`} className="block w-full">
                                <Button
                                  variant="outline"
                                  className="w-full font-bold justify-between py-2 text-xs cursor-pointer"
                                >
                                  Explore Syllabus
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Pagination Navigation */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center mt-12 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="p-2 border border-border rounded-lg disabled:opacity-30 disabled:pointer-events-none hover:bg-background-alt"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`w-9 h-9 rounded-lg font-bold text-sm transition-all duration-200 cursor-pointer ${
                            currentPage === page
                              ? 'bg-primary text-white shadow-md'
                              : 'border border-border text-text-main hover:bg-background-alt'
                          }`}
                        >
                          {page}
                        </button>
                      ))}

                      <Button
                        variant="outline"
                        size="sm"
                        className="p-2 border border-border rounded-lg disabled:opacity-30 disabled:pointer-events-none hover:bg-background-alt"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            /* activeTab === "my-courses" */
            <>
              {enrolledLoading ? (
                /* Skeleton Loading State */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-background-card rounded-xl border border-border animate-pulse overflow-hidden">
                      <div className="h-48 bg-border/40 w-full" />
                      <div className="p-6 space-y-4">
                        <div className="h-4 bg-border/40 rounded w-1/4" />
                        <div className="h-6 bg-border/40 rounded w-3/4" />
                        <div className="h-4 bg-border/40 rounded w-1/2" />
                        <div className="h-4 bg-border/40 rounded w-2/3" />
                        <div className="h-10 bg-border/40 rounded w-full pt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : enrolledCourses.length === 0 ? (
                /* Empty State */
                <div className="text-center py-16 px-4 border border-dashed border-border rounded-xl bg-background-alt max-w-md mx-auto">
                  <BookOpen className="w-12 h-12 text-text-muted mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-text-main mb-1">No enrolled courses</h3>
                  <p className="text-sm text-text-desc mb-6">You haven't enrolled in any professional classes yet.</p>
                  <Button variant="primary" size="sm" onClick={() => setActiveTab("catalog")}>
                    Browse Course Catalog
                  </Button>
                </div>
              ) : (
                /* Enrolled Course Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {enrolledCourses.map((course) => (
                    <Card key={course._id} className="border border-border flex flex-col justify-between" padded={false} hoverEffect={true}>
                      {/* Image Thumbnail */}
                      <div className="relative h-48 w-full bg-border/10 overflow-hidden group">
                        <Image
                          src={course.image || '/blog-placeholder.png'}
                          alt={course.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                        />
                        <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded shadow-md">
                          Enrolled
                        </div>
                      </div>

                      {/* Card Info Content */}
                      <div className="p-6 flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between text-[11px] text-text-muted font-bold tracking-wider mb-2">
                            <span className="bg-background-alt px-2.5 py-1 rounded border border-border/50 uppercase">
                              {course.level}
                            </span>
                            <span className="bg-background-alt px-2.5 py-1 rounded border border-border/50">
                              {course.language}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-text-main leading-snug mb-1 hover:text-primary transition-colors line-clamp-2">
                            <Link href={`/courses/${course._id}`}>{course.title}</Link>
                          </h3>

                          <p className="text-xs text-text-desc mb-3 font-semibold">
                            By {course.owner ? `${course.owner.firstName} ${course.owner.lastName}` : 'Academy Team'}
                          </p>

                          <p className="text-text-desc text-xs leading-relaxed line-clamp-2 mb-4">
                            {course.description}
                          </p>
                        </div>

                        {/* Footer & CTA */}
                        <div className="border-t border-border/60 pt-4 mt-auto">
                          <div className="flex justify-between items-baseline mb-4">
                            <div className="text-xs font-semibold text-text-muted flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {course.duration}
                            </div>
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded font-black uppercase">
                              Purchased
                            </span>
                          </div>

                          <Link href={`/courses/${course._id}`} className="block w-full">
                            <Button
                              variant="primary"
                              className="w-full font-bold justify-between py-2 text-xs cursor-pointer"
                            >
                              Resume Learning
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Reusable Stats strip */}
      <section className="bg-background-alt py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <h2 className="text-3xl font-extrabold text-text-main leading-tight">
                Trusted digital and<br />IT solutions
              </h2>
              <p className="mt-3 text-text-desc text-sm">
                We deliver robust, high-performance systems that fuel growth, increase productivity, and secure operations worldwide.
              </p>
            </div>
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {siteConfig.stats.map((stat, idx) => (
                <div key={idx} className="bg-background-card p-6 rounded-xl border border-border text-center shadow-sm">
                  <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-text-desc uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Insights & Industry Knowledge (Blog section) */}
      <section id="insights-board" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-light text-primary uppercase">
                Publications
              </span>
              <h2 className="text-3xl font-extrabold text-text-main leading-tight mt-3">
                Insights & Industry Knowledge
              </h2>
            </div>
            <div>
              <Button variant="outline" className="font-bold">
                View All Articles
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.blogs.map((blog) => (
              <Card key={blog.id} className="hover:-translate-y-1" padded={false}>
                {/* Visual Thumbnail */}
                <div className="relative h-[200px] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <Image
                    src="/blog-placeholder.png"
                    alt={blog.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-primary text-white shadow-md">
                    {blog.category}
                  </span>
                </div>
                
                {/* Blog Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-text-muted font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {blog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {blog.author}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-text-main leading-snug mb-3 hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-text-desc text-sm leading-relaxed mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  <button onClick={() => window.dispatchEvent(new CustomEvent('open-project-modal'))} className="text-primary hover:text-primary-hover font-bold text-sm inline-flex items-center gap-1 group">
                    Read Article
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs Section */}
      <section className="py-20 bg-background-alt border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-text-main">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-text-desc text-sm">
              Quick answers regarding course prerequisites, certification validity, and schedules.
            </p>
          </div>
          
          <Accordion items={siteConfig.faqs} />
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden glass-dark-effect py-16 px-8 md:px-16 text-center text-white shadow-2xl border border-white/10 bg-slate-950">
            <div className="absolute top-[-20%] left-[-10%] w-60 h-60 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-60 h-60 rounded-full bg-primary/30 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-white mb-4">
                Transforming Ideas Into Digital Success
              </h2>
              <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed">
                Whether you want to build a powerful web portal, deploy a scalable cloud app, or train your product teams, we are here to deliver success.
              </p>
              <StartProjectTrigger />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
