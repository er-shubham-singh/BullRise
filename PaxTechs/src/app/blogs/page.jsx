"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, User, Calendar, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import api from '@/config/api';
import { ALL_BLOGS } from '@/config/defaultBlogs';

const formatBlog = (blog) => {
  if (blog.author && typeof blog.author === "object") {
    return blog;
  }
  const authorAvatars = {
    "Piyush Bisht": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    "Elena Petrova": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80",
    "David Vance": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  };
  const authorRoles = {
    "Piyush Bisht": "Quantitative Architect",
    "Elena Petrova": "FinTech Integration Lead",
    "David Vance": "Senior Web Engineer"
  };
  const authorName = blog.authorName || "Admin";
  return {
    ...blog,
    date: blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    }) : (blog.date || "June 30, 2026"),
    author: {
      name: authorName,
      avatar: authorAvatars[authorName] || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
      role: authorRoles[authorName] || "Contributor"
    }
  };
};

const CATEGORIES = [
  "All",
  "Quantitative Finance",
  "FinTech & Payments",
  "Web Engineering",
  "Databases & Scaling",
  "Web3 & Security",
  "AI & Machine Learning"
];

export default function BlogsPage() {
  const [blogsList, setBlogsList] = useState(ALL_BLOGS);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const res = await api.get("/blogs?type=paxtechs&status=published");
        if (res.data?.success && res.data.blogs?.length > 0) {
          setBlogsList(res.data.blogs);
        }
      } catch (err) {
        console.error("Failed to load backend blogs, falling back to local dataset:", err);
      }
    };
    loadBlogs();
  }, []);

  const formattedBlogs = blogsList.map(formatBlog);

  const filteredBlogs = formattedBlogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" ||
      blog.category.toLowerCase() === activeCategory.toLowerCase();
    
    const searchString = `${blog.title} ${blog.excerpt} ${blog.category}`.toLowerCase();
    const matchesSearch = searchString.includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const featuredBlog = filteredBlogs[0];
  const regularBlogs = filteredBlogs.slice(1);

  return (
    <div className="bg-background min-h-screen relative overflow-hidden">
      
      {/* Background glow visuals */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      {/* Header section */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-6 md:pb-12 bg-background text-left border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-6 group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Home Directory
          </Link>
          
          <div className="max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary uppercase tracking-widest border border-primary/20">
              Company Insights & Tutorials
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-main leading-tight">
              PaxTechs <span className="text-primary">Blog</span>
            </h1>
            <p className="text-text-desc text-sm sm:text-base leading-relaxed max-w-2xl">
              Deep-dives into low-latency algorithms, secure billing structures, database performance, and web engineering written by our panel of specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar Section (NewsCatcher inspired) */}
      <section className="py-4 md:py-8 bg-background border-b border-border/40 sticky top-[80px] z-30 backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category tabs scrolling list */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                    activeCategory === category
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-background-card hover:bg-background-alt border-border text-text-desc hover:text-text-main"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search inputs */}
            <div className="relative w-full md:w-80 shrink-0">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-text-muted" />
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full text-xs font-semibold bg-background-card border border-border text-text-main focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 placeholder:text-text-muted transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-background-card/50 rounded-3xl border border-border/60">
            <p className="text-text-desc text-base">No blog posts found matching your search criteria.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("All");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <>
            {/* Featured Post Card (Top) */}
            {featuredBlog && activeCategory === "All" && searchTerm === "" && (
              <div className="mb-16">
                <div className="group bg-background-card border border-border/60 rounded-[32px] overflow-hidden p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-primary/30 hover:shadow-2xl transition-all duration-500 text-left">
                  {/* Left: Featured Image */}
                  <div className="lg:col-span-7 h-64 md:h-[400px] w-full overflow-hidden rounded-[24px] relative">
                    <img 
                      src={featuredBlog.image} 
                      alt={featuredBlog.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-mono font-bold px-3 py-1.5 rounded-xl uppercase tracking-wider shadow-lg">
                      Featured Post
                    </span>
                  </div>

                  {/* Right: Featured Info */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                    <div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-primary uppercase tracking-widest mb-3">
                        <span>{featuredBlog.category}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{featuredBlog.readTime}</span>
                      </div>
                      
                      <Link href={`/blogs/${featuredBlog.slug}`}>
                        <h2 className="text-2xl md:text-3xl font-black text-text-main leading-tight mb-4 hover:text-primary transition-colors duration-300 cursor-pointer">
                          {featuredBlog.title}
                        </h2>
                      </Link>
                      
                      <p className="text-text-desc text-sm leading-relaxed mb-6">
                        {featuredBlog.excerpt}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-border/40 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-border/60 overflow-hidden bg-background-alt shrink-0">
                          <img src={featuredBlog.author.avatar} alt={featuredBlog.author.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-text-main leading-none">{featuredBlog.author.name}</h4>
                          <p className="text-[10px] text-text-muted mt-1 leading-none">{featuredBlog.author.role}</p>
                        </div>
                      </div>

                      <Link 
                        href={`/blogs/${featuredBlog.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline group/feat cursor-pointer"
                      >
                        Read Article
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/feat:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Grid of Regular Posts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(activeCategory !== "All" || searchTerm !== "" ? filteredBlogs : regularBlogs).map((blog, idx) => (
                <div 
                  key={idx} 
                  className="group bg-background-card border border-border/60 rounded-[28px] overflow-hidden hover:border-primary/30 hover:shadow-2xl transition-all duration-500 flex flex-col justify-between h-full hover:-translate-y-1 relative text-left"
                >
                  {/* Card Image */}
                  <div className="relative h-56 w-full overflow-hidden rounded-t-[28px] shrink-0">
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <span className="absolute top-4 left-4 bg-background-card/90 backdrop-blur-sm border border-border/40 text-text-main text-[9px] font-mono font-bold px-3 py-1 rounded-lg uppercase tracking-wider shadow-md">
                      {blog.date}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col justify-between flex-grow">
                    <div className="mb-6">
                      <div className="flex items-center gap-2.5 text-[9px] font-bold text-primary uppercase tracking-widest mb-3">
                        <span>{blog.category}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{blog.readTime}</span>
                      </div>
                      
                      <Link href={`/blogs/${blog.slug}`}>
                        <h3 className="text-lg font-black text-text-main line-clamp-2 mb-3 leading-snug hover:text-primary transition-colors duration-300 cursor-pointer">
                          {blog.title}
                        </h3>
                      </Link>
                      
                      <p className="text-text-desc text-xs leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-4 border-t border-border/40 flex justify-between items-center mt-auto">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full border border-border/60 overflow-hidden bg-background-alt shrink-0">
                          <img src={blog.author.avatar} alt={blog.author.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-text-main block leading-none">{blog.author.name}</span>
                          <span className="text-[9px] text-text-muted mt-0.5 block leading-none">{blog.author.role}</span>
                        </div>
                      </div>
                      
                      <Link 
                        href={`/blogs/${blog.slug}`}
                        className="text-[11px] font-bold text-primary flex items-center gap-1 group/btn hover:underline cursor-pointer"
                      >
                        Read Post
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer CTA */}
      <section className="py-20 bg-background border-t border-border/40">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-background-card rounded-[32px] border border-border/60 p-10 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl font-black text-text-main">
                Need engineering support on your project?
              </h2>
              <p className="text-text-desc text-sm leading-relaxed max-w-lg mx-auto">
                Discuss API connections, high-performance database optimization, or payments architecture with our engineering squad.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center pt-2">
                <Link href="/support">
                  <Button variant="primary" size="md">
                    Schedule a Consultation
                  </Button>
                </Link>
                <Link href="/support">
                  <Button variant="outline" size="md">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

