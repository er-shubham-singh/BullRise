"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User, ChevronDown, BookOpen, Loader2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';
import api from '@/config/api';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth() || {};

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [enrolledLoading, setEnrolledLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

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

  // Fetch enrolled courses for the logged-in user
  useEffect(() => {
    if (user && !user.isAdmin) {
      const fetchEnrolledCourses = async () => {
        setEnrolledLoading(true);
        try {
          const response = await api.get("/payments/my-courses");
          if (response.data?.success) {
            setEnrolledCourses(response.data.courses || []);
          }
        } catch (err) {
          console.error("Error fetching enrolled courses in Navbar:", err);
        } finally {
          setEnrolledLoading(false);
        }
      };
      fetchEnrolledCourses();
    } else {
      setEnrolledCourses([]);
    }
  }, [user]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.my-courses-dropdown-container')) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-350 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50 ${scrolled
        ? 'py-3'
        : 'py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <img src='/images/logo.png' alt="Bullrise Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-text-main group-hover:text-primary transition-colors">
              {siteConfig.logoText}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.nav.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-semibold text-5 transition-colors duration-200 py-1 ${isActive ? 'text-primary' : 'text-text-desc hover:text-primary'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in slide-in-from-bottom-1 duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions Area */}
          <div className="hidden md:flex items-center gap-5">
            <ThemeToggle />
            
            {user ? (
              <div className="flex items-center gap-4">
                {user.isAdmin ? (
                  <Link href="/admin" className="font-bold text-sm text-primary hover:underline">
                    Admin Panel
                  </Link>
                ) : (
                  <div className="relative my-courses-dropdown-container">
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center gap-1 font-bold text-sm text-primary hover:text-primary-hover transition-colors cursor-pointer focus:outline-none"
                    >
                      My Courses
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
                    </button>

                    {showDropdown && (
                      <div className="absolute right-0 mt-3 w-80 bg-background-card border border-border rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {/* Dropdown Header */}
                        <div className="px-4 py-3 border-b border-border bg-background-alt/50 flex justify-between items-center">
                          <span className="font-bold text-xs text-text-main uppercase tracking-wider">My Enrolled Courses</span>
                          <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-black">
                            {enrolledCourses.length}
                          </span>
                        </div>

                        {/* Dropdown Body */}
                        <div className="max-h-64 overflow-y-auto">
                          {enrolledLoading ? (
                            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                              <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
                              <p className="text-xs text-text-muted">Loading courses...</p>
                            </div>
                          ) : enrolledCourses.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                              <BookOpen className="w-10 h-10 text-text-muted mb-2 stroke-[1.5]" />
                              <h4 className="text-xs font-bold text-text-main mb-1">No Courses Enrolled</h4>
                              <p className="text-[11px] text-text-desc mb-3 max-w-[200px] leading-normal">
                                Start your learning journey today! Explore our high-quality programs.
                              </p>
                              <Link href="/courses" onClick={() => setShowDropdown(false)}>
                                <span className="inline-block text-[11px] font-bold bg-primary text-white px-3 py-1.5 rounded-lg hover:bg-primary-hover transition-colors">
                                  Browse Catalog
                                </span>
                              </Link>
                            </div>
                          ) : (
                            <div className="divide-y divide-border/50">
                              {enrolledCourses.map((course) => (
                                <Link 
                                  key={course._id} 
                                  href={`/courses/${course._id}`}
                                  onClick={() => setShowDropdown(false)}
                                  className="flex items-center gap-3 p-3 hover:bg-background-alt transition-colors group"
                                >
                                  <div className="relative w-12 h-8 rounded bg-border/20 overflow-hidden flex-shrink-0">
                                    <img 
                                      src={course.image || '/blog-placeholder.png'} 
                                      alt={course.title} 
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="overflow-hidden flex-grow text-left">
                                    <h4 className="text-xs font-bold text-text-main group-hover:text-primary transition-colors truncate leading-tight">
                                      {course.title}
                                    </h4>
                                    <p className="text-[10px] text-text-muted truncate mt-0.5">
                                      By {course.owner ? `${course.owner.firstName} ${course.owner.lastName}` : 'Academy Team'}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Dropdown Footer */}
                        {enrolledCourses.length > 0 && (
                          <div className="p-2 border-t border-border bg-background-alt/30 text-center">
                            <Link 
                              href="/courses" 
                              onClick={() => {
                                setShowDropdown(false);
                                setTimeout(() => {
                                  window.dispatchEvent(new CustomEvent('switch-to-my-courses'));
                                }, 100);
                              }}
                              className="block text-[11px] font-bold text-primary hover:underline py-1"
                            >
                              Go to Dashboard
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Profile Avatar Trigger */}
                <Link href="/profile" title="View Profile" className="relative group shrink-0">
                  {user.profileImage ? (
                    <img 
                      src={user.profileImage} 
                      alt={`${user.firstName}'s Profile`}
                      className="w-9 h-9 rounded-full object-cover border border-primary/20 hover:border-primary transition-all shadow-sm"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary hover:bg-primary/20 flex items-center justify-center font-bold text-sm border border-primary/20 hover:border-primary transition-all select-none uppercase">
                      {user.firstName?.[0]}
                    </div>
                  )}
                </Link>

                <button
                  onClick={logout}
                  className="font-semibold text-sm text-text-desc hover:text-red-500 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {/* Simplified Person Icon Link */}
                <Link href="/login" title="Sign In / Register" className="p-2.5 rounded-full hover:bg-background-alt text-text-desc hover:text-primary transition-all border border-border/40 hover:border-primary/20">
                  <User className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Actions Area */}
          <div className="flex items-center gap-3 md:hidden">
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
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            style={{ animation: 'fadeInBackdrop 0.3s ease forwards' }}
            onClick={() => setIsOpen(false)}
          />
          
          {/* Side Drawer */}
          <div
            className="fixed inset-y-0 left-0 w-[300px] max-w-[85vw] bg-background-card z-50 md:hidden shadow-2xl border-r border-border flex flex-col h-[100dvh]"
            style={{ animation: 'slideInFromLeft 0.3s ease forwards' }}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                <div className="w-10 h-10 overflow-hidden flex items-center justify-center">
                  <img src='/images/logo.png' alt="Bullrise Logo" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-text-main uppercase">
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
            <div className="flex-grow px-4 py-6 overflow-y-auto scrollbar-none space-y-2">
              {siteConfig.nav.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg font-bold text-base transition-colors ${
                      isActive
                        ? 'bg-primary-light text-primary'
                        : 'text-text-desc hover:bg-background-alt hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Authentication Links for Mobile */}
              {user && (
                <div className="border-t border-border pt-4 mt-4 space-y-2">
                  {/* User Mini Profile */}
                  <Link 
                    href="/profile" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-background-alt/50 hover:bg-background-alt border border-border/35 transition-all mb-4"
                  >
                    {user.profileImage ? (
                      <img 
                        src={user.profileImage} 
                        alt={user.firstName}
                        className="w-10 h-10 rounded-full object-cover border border-primary/20"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-base select-none uppercase">
                        {user.firstName?.[0]}
                      </div>
                    )}
                    <div className="overflow-hidden">
                      <h4 className="text-sm font-bold text-text-main truncate leading-tight">{user.firstName} {user.lastName}</h4>
                      <p className="text-xs text-text-muted truncate mt-0.5">{user.email}</p>
                    </div>
                  </Link>

                  {!user.isAdmin && (
                    <div className="space-y-1 py-2">
                      <div className="flex justify-between items-center px-4 py-2 text-text-desc font-bold text-sm">
                        <span>My Enrolled Courses</span>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-black">
                          {enrolledCourses.length}
                        </span>
                      </div>

                      <div className="pl-4 pr-2 space-y-1 max-h-48 overflow-y-auto scrollbar-none">
                        {enrolledLoading ? (
                          <div className="flex items-center gap-2 py-2 text-xs text-text-muted">
                            <Loader2 className="w-4 h-4 text-primary animate-spin" />
                            <span>Loading...</span>
                          </div>
                        ) : enrolledCourses.length === 0 ? (
                          <div className="py-3 px-2 rounded-xl bg-background-alt/40 border border-dashed border-border/80 text-center mr-2">
                            <BookOpen className="w-8 h-8 text-text-muted mx-auto mb-1.5 stroke-[1.5]" />
                            <p className="text-[11px] font-bold text-text-main mb-0.5">No Courses Purchased</p>
                            <p className="text-[10px] text-text-muted mb-2 leading-tight">Explore the catalog to start learning.</p>
                            <Link 
                              href="/courses" 
                              onClick={() => setIsOpen(false)}
                              className="inline-block text-[10px] font-bold bg-primary text-white px-2.5 py-1 rounded"
                            >
                              Explore Catalog
                            </Link>
                          </div>
                        ) : (
                          enrolledCourses.map((course) => (
                            <Link
                              key={course._id}
                              href={`/courses/${course._id}`}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-background-alt transition-colors group text-left"
                            >
                              <div className="w-10 h-7 rounded overflow-hidden flex-shrink-0 bg-border/20">
                                <img
                                  src={course.image || '/blog-placeholder.png'}
                                  alt={course.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <span className="text-xs font-bold text-text-main group-hover:text-primary transition-colors truncate">
                                {course.title}
                              </span>
                            </Link>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Pinned Bottom Drawer Footer */}
            {user ? (
              <div className="p-4 border-t border-border bg-background-card/95 backdrop-blur-md sticky bottom-0 mt-auto z-30 flex items-center justify-between gap-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                  }}
                  className="font-bold text-sm text-red-500 hover:bg-background-alt px-3 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  Sign Out
                </button>
                {user.isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className="font-bold text-sm text-primary hover:bg-background-alt px-3 py-2 rounded-lg transition-colors"
                  >
                    Admin Panel
                  </Link>
                )}
              </div>
            ) : (
              <div className="p-4 border-t border-border bg-background-card/95 backdrop-blur-md sticky bottom-0 mt-auto z-30">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-hover text-white hover:opacity-95 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  Sign In / Register
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};
