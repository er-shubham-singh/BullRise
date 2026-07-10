"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  Globe,
  Calendar,
  Star,
  PlayCircle,
  Video,
  FileText,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Award,
  Monitor,
  Smartphone,
  Share2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import api from '@/config/api';
import { Loader } from '@/components/ui/Loader';
import { useAuth } from '@/context/AuthContext';

export default function CourseDetails() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.id;
  const { user, updateUser } = useAuth() || {};

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [paymentLoading, setPaymentLoading] = useState(false);

  const isEnrolled = user?.enrolledCourses?.includes(courseId);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleBuyCourse = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    setError(null);
    setPaymentLoading(true);

    try {
      const res = await api.post("/payments/create-order", { courseId });
      
      if (res.data?.isFree) {
        updateUser(res.data.user);
        alert("Success! You have enrolled in this course for free.");
        return;
      }

      const { orderId, amount, currency } = res.data;

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert("Failed to load payment gateway. Please check your internet connection.");
        setPaymentLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_API_KEY || "rzp_test_T4fY7JIUCf7dDI",
        amount: amount,
        currency: currency,
        name: "BULLRISE",
        description: `Enrollment for ${course.title}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            const verifyRes = await api.post("/payments/verify-payment", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              courseId
            });

            if (verifyRes.data?.success) {
              updateUser(verifyRes.data.user);
              alert("Payment Successful! Welcome to the course.");
            } else {
              alert("Payment verification failed.");
            }
          } catch (err) {
            console.error("Verification error:", err);
            alert("Payment verification error. Contact support.");
          }
        },
        prefill: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          contact: user.mobileNo || "",
        },
        theme: {
          color: "#0080ff",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error("Payment initiation failed:", err);
      alert(err.response?.data?.error || "Error initiating transaction.");
    } finally {
      setPaymentLoading(false);
    }
  };

  const scrollToCurriculum = () => {
    const section = document.getElementById("syllabus-content");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!courseId) return;

    const fetchCourseDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/courses/${courseId}`);
        if (response.data?.success) {
          setCourse(response.data.course);
          
          // Pre-expand the first module by default
          if (response.data.course?.syllabus?.length > 0) {
            const firstModuleId = response.data.course.syllabus[0]._id;
            setExpandedModules({ [firstModuleId]: true });
          }
        } else {
          throw new Error(response.data?.message || "Course details not found");
        }
      } catch (err) {
        console.error("Error fetching course details:", err);
        setError(err.message || "Failed to load course details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseId]);

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const getChapterIcon = (type) => {
    switch (type) {
      case 'recorded':
        return <PlayCircle className="w-4 h-4 text-sky-500" />;
      case 'live':
        return <Video className="w-4 h-4 text-emerald-500" />;
      case 'offline':
        return <FileText className="w-4 h-4 text-amber-500" />;
      default:
        return <BookOpen className="w-4 h-4 text-text-muted" />;
    }
  };

  if (loading) {
    return (
      <div className="bg-background min-h-screen flex flex-col items-center justify-center p-6">
        <Loader />
        <p className="text-text-desc font-medium mt-4">Loading course details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="bg-background min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-black text-text-main mb-2">Error Loading Course</h1>
        <p className="text-text-desc max-w-md mb-6">{error || "The requested course could not be found."}</p>
        <div className="flex gap-4">
          <Button variant="primary" size="md" onClick={() => router.push('/courses')}>
            Back to Catalog
          </Button>
          <Button variant="outline" size="md" onClick={() => router.refresh()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const hasDiscount = course.discountPrice > 0 && course.discountPrice < course.price;
  const discountPercent = hasDiscount ? Math.round(((course.price - course.discountPrice) / course.price) * 100) : 0;

  // Calculate syllabus stats
  const totalLectures = course.syllabus?.reduce((acc, mod) => acc + (mod.chapters?.length || 0), 0) || 0;

  return (
    <div className="bg-background min-h-screen pb-20">
      
      {/* 1. Dynamic Udemy-style Header Banner (Dark Theme) */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-12 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[300px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Back Link */}
              <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to all courses
              </Link>

              {/* Tag / Category Badge */}
              <div className="flex flex-wrap gap-2 items-center">
                <span className="px-3 py-1 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                  {course.tag}
                </span>
                <span className="px-3 py-1 rounded bg-white/10 text-white/90 text-xs font-bold uppercase">
                  {course.level}
                </span>
              </div>

              {/* Title & Description */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white max-w-4xl">
                {course.title}
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">
                {course.description}
              </p>

              {/* Rating, Students Count & Language */}
              <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-slate-300">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-amber-500 text-base">{course.rating || '4.8'}</span>
                  <div className="flex items-center text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="underline text-slate-400">(45 ratings)</span>
                </div>
                <div>
                  <span className="font-bold text-white">120+</span> students enrolled
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span>Language: <span className="font-bold text-white">{course.language}</span></span>
                </div>
              </div>

              {/* Author and Update Time */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <p>Created by <span className="font-bold text-white text-sm">{course.owner ? `${course.owner.firstName} ${course.owner.lastName}` : "Academy Team"}</span></p>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Last updated {new Date(course.updatedAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

            </div>

            {/* Right Column Spacer for desktop (so page doesn't overlap floating widget) */}
            <div className="hidden lg:block lg:col-span-4" />

          </div>
        </div>
      </section>

      {/* 2. Main Page Body & Floating Media Widget Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-12 pr-0 lg:pr-6">
            
            {/* Outcomes Block ("What you'll learn") */}
            {course.whatYouWillLearn && course.whatYouWillLearn.length > 0 && (
              <section className="border border-border rounded-2xl bg-background-card p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-text-main mb-6">What you'll learn</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.whatYouWillLearn.map((outcome, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-text-desc leading-relaxed">{outcome}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Course Content / Syllabus Accordions */}
            <section id="syllabus-content" className="space-y-6">
              <div className="flex justify-between items-end border-b border-border pb-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-text-main">Course content</h2>
                  <p className="text-xs text-text-muted mt-1">
                    {course.syllabus?.length || 0} modules • {totalLectures} lectures • {course.duration} total duration
                  </p>
                </div>
              </div>

              {course.syllabus && course.syllabus.length > 0 ? (
                <div className="space-y-3">
                  {course.syllabus.map((moduleItem, modIdx) => {
                    const isExpanded = !!expandedModules[moduleItem._id];
                    return (
                      <div key={moduleItem._id} className="border border-border rounded-xl bg-background-card shadow-sm overflow-hidden transition-all duration-200">
                        {/* Accordion Trigger */}
                        <button
                          onClick={() => toggleModule(moduleItem._id)}
                          className="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-text-main hover:bg-background-alt transition-colors focus:outline-none"
                        >
                          <div className="flex gap-3 items-center">
                            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                              {modIdx + 1}
                            </span>
                            <div>
                              <span className="text-sm sm:text-base font-bold">{moduleItem.moduleTitle}</span>
                              <span className="block text-[11px] text-text-muted mt-0.5 font-medium">
                                {moduleItem.chapters?.length || 0} items
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {isExpanded ? (
                              <ChevronUp className="w-5 h-5 text-primary" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-primary" />
                            )}
                          </div>
                        </button>

                        {/* Accordion Content (Chapters list) */}
                        {isExpanded && (
                          <div className="border-t border-border/60 bg-background-card">
                            {moduleItem.moduleDescription && (
                              <div className="px-6 py-3.5 text-xs text-text-muted bg-background-alt/50 border-b border-border/40 leading-relaxed italic">
                                {moduleItem.moduleDescription}
                              </div>
                            )}

                            {moduleItem.chapters && moduleItem.chapters.length > 0 ? (
                              <div className="divide-y divide-border/40">
                                {moduleItem.chapters.map((chapter, chapIdx) => (
                                  <div key={chapter._id} className="px-6 py-4 flex justify-between items-center hover:bg-background-alt/40 transition-colors">
                                    <div className="flex items-center gap-3 pr-4">
                                      {getChapterIcon(chapter.contentType)}
                                      <div>
                                        <p className="text-sm font-semibold text-text-main">
                                          {chapter.title}
                                        </p>
                                        <div className="flex gap-2 items-center text-[10px] text-text-muted mt-0.5 font-bold uppercase tracking-wider">
                                          <span>{chapter.contentType}</span>
                                          {chapter.isPreview && (
                                            <span className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.2 rounded font-black">
                                              Preview
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-xs text-text-muted font-bold flex-shrink-0 flex items-center gap-2">
                                      {chapter.contentType === 'recorded' && chapter.recordedVideo?.duration && (
                                        <span>{chapter.recordedVideo.duration}</span>
                                      )}
                                      {chapter.contentType === 'live' && chapter.liveSession?.startDate && (
                                        <span>Live Session</span>
                                      )}
                                      {chapter.contentType === 'offline' && (
                                        <span>Document PDF</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="p-6 text-center text-xs text-text-muted">
                                No chapters registered for this module yet.
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-10 px-4 border border-dashed border-border rounded-xl bg-background-alt">
                  <p className="text-sm text-text-muted">No curriculum content listed yet.</p>
                </div>
              )}
            </section>

            {/* Requirements Section */}
            {course.requirements && course.requirements.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-extrabold text-text-main">Requirements</h2>
                <ul className="list-disc pl-6 space-y-2.5">
                  {course.requirements.map((req, idx) => (
                    <li key={idx} className="text-sm text-text-desc leading-relaxed pl-1">
                      {req}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Detailed Description */}
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold text-text-main">Course description</h2>
              <div className="text-sm text-text-desc leading-relaxed space-y-4 whitespace-pre-line border-l-4 border-primary/20 pl-4">
                {course.description}
              </div>
            </section>

          </div>

          {/* Right Column: Floating Udemy Sticky Card Widget */}
          <div className="lg:col-span-4 lg:absolute lg:right-8 lg:top-[-180px] lg:w-[350px] z-20">
            <div className="bg-background-card rounded-2xl border border-border shadow-2xl overflow-hidden sticky top-6">
              
              {/* Promo Video Area */}
              <div className="relative aspect-video w-full bg-slate-900 border-b border-border/80">
                {course.video ? (
                  <video
                    src={course.video}
                    controls
                    className="w-full h-full object-cover"
                    poster={course.image || ''}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-slate-400 bg-slate-950">
                    <PlayCircle className="w-12 h-12 text-slate-500 mb-2" />
                    <p className="text-xs">No preview video available</p>
                  </div>
                )}
                <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  Preview Video
                </span>
              </div>

              {/* Info & CTA details */}
              <div className="p-6 space-y-6 bg-background-card">
                
                {/* Pricing Block */}
                <div>
                  <div className="flex items-baseline gap-2.5">
                    {hasDiscount ? (
                      <>
                        <span className="text-3xl font-black text-text-main">
                          ₹{course.discountPrice}
                        </span>
                        <span className="text-sm text-text-muted line-through">
                          ₹{course.price}
                        </span>
                        <span className="text-xs text-primary font-black bg-primary/10 px-2 py-0.5 rounded">
                          {discountPercent}% OFF
                        </span>
                      </>
                    ) : (
                      <span className="text-3xl font-black text-text-main">
                        {course.price > 0 ? `₹${course.price}` : 'Free'}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-red-500 font-bold mt-2 uppercase tracking-wider animate-pulse">
                    🔥 Special discount rate ends in 18 hours!
                  </p>
                </div>

                {/* Main CTAs */}
                <div className="space-y-3">
                  {isEnrolled ? (
                    <Button variant="primary" className="w-full font-bold shadow-lg" onClick={scrollToCurriculum}>
                      You Are Enrolled! Go to Curriculum
                    </Button>
                  ) : (
                    <>
                      <Button 
                        variant="primary" 
                        className="w-full font-bold shadow-lg" 
                        onClick={handleBuyCourse}
                        isLoading={paymentLoading}
                      >
                        Buy Course Now
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full font-bold" 
                        onClick={handleBuyCourse}
                        disabled={paymentLoading}
                      >
                        Enroll / Try Now
                      </Button>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-center text-text-muted font-medium">
                  30-Day Money-Back Guarantee • Lifetime Access
                </p>

                {/* Deliverables details list */}
                <div className="border-t border-border pt-5 space-y-4">
                  <h4 className="text-xs font-bold text-text-main uppercase tracking-wider">
                    This course includes:
                  </h4>
                  <ul className="space-y-3 text-xs text-text-desc">
                    <li className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{course.duration} on-demand video</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>Downloadable resources (Notes, PDFs)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Monitor className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>Access on mobile and TV/desktop</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Smartphone className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>Regular tests & assignments</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Award className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>Certificate of Completion</span>
                    </li>
                  </ul>
                </div>

                {/* Share Option */}
                <div className="border-t border-border pt-4 flex justify-center">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Course link copied to clipboard!");
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share this course link
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Call to Action Banner */}
      <section className="pb-16 bg-background relative mt-12">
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
