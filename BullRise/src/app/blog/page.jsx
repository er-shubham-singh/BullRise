"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import api from '@/config/api';
import { Loader } from '@/components/ui/Loader';

const FALLBACK_POSTS = [
  { id: 1, date: "June 30, 2026", title: "AI Automation for Small Businesses", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" },
  { id: 2, date: "June 25, 2026", title: "Maximizing ROI with Cloud-Scale Architectures", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" },
  { id: 3, date: "June 20, 2026", title: "Security Guidelines for Modern API Gates", image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80" },
  { id: 4, date: "June 18, 2026", title: "Optimizing SaaS Subscriptions Billing Models", image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80" },
  { id: 5, date: "June 12, 2026", title: "The Future of Web Development with React 19", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" }
];

const formatBlog = (blog) => {
  return {
    ...blog,
    date: blog.createdAt ? new Date(blog.createdAt).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    }) : (blog.date || "April 22, 2026")
  };
};

export default function Blog() {
  const [blogsList, setBlogsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlogs = async () => {
      setLoading(true);
      try {
        const res = await api.get("/blogs?type=bullrise&status=published");
        if (res.data?.success && res.data.blogs?.length > 0) {
          setBlogsList(res.data.blogs);
        }
      } catch (err) {
        console.error("Failed to load backend blogs for BullRise:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const formattedBlogs = blogsList.map(formatBlog);
  const featuredPost = formattedBlogs[0];
  const sidePosts = formattedBlogs.slice(1, 3);
  const remainingPosts = formattedBlogs.slice(3);

  return (
    <div className="bg-background text-left">
      
      {/* 1. Header Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-5xl font-[900] text-text-main leading-tight tracking-tight mb-4">
              Insights & Industry Knowledge
            </h1>
            <p className="max-w-3xl mx-auto text-text-desc text-sm sm:text-base md:text-lg leading-relaxed">
            Explore the latest trends, technologies, strategies, and digital solutions shaping the future of businesses and careers.
          </p>
        </div>
      </section>

      {/* 2. Blog Grid Section */}
      <section className="pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {loading ? (
            <Loader />
          ) : blogsList.length === 0 ? (
            <div className="text-center py-16 px-4 border border-dashed border-border rounded-[20px] bg-background-alt max-w-md mx-auto">
              <p className="text-text-desc text-base font-semibold">No insights published yet. Check back soon!</p>
            </div>
          ) : (
            <>
              {/* Featured Row (1 Large Card on left, 2 stacked Small Cards on right) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
                {featuredPost && (
                  <div className="md:col-span-2 md:row-span-2 relative rounded-[20px] overflow-hidden group shadow-sm h-[320px] md:h-[480px] cursor-pointer border border-border/10">
                    <Image
                      src={featuredPost.image || "/blog-placeholder.png"}
                      alt={featuredPost.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      priority
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    
                    <div className="relative z-10 flex flex-col justify-between h-full w-full p-6 md:p-8">
                      <div className="self-start">
                        <span className="bg-white/15 backdrop-blur-md text-white text-xs md:text-sm font-medium px-4 py-2 rounded-md">
                          {featuredPost.date}
                        </span>
                      </div>
                      
                      <div>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                          {featuredPost.title}
                        </h2>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stack of two small cards on the right */}
                <div className="flex flex-col gap-6 md:gap-8 md:col-span-1 justify-between">
                  {sidePosts.map(post => (
                    <div key={post._id || post.id} className="relative rounded-[20px] overflow-hidden group shadow-sm h-[224px] cursor-pointer border border-border/10">
                      <Image
                        src={post.image || "/blog-placeholder.png"}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      
                      <div className="relative z-10 flex flex-col justify-between h-full w-full p-5">
                        <div className="self-start">
                          <span className="bg-white/15 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-md">
                            {post.date}
                          </span>
                        </div>
                        
                        <div>
                          <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                            {post.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grid of remaining cards (3 columns) */}
              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                  {remainingPosts.map(post => (
                    <div key={post._id || post.id} className="relative rounded-[20px] overflow-hidden group shadow-sm h-[224px] cursor-pointer border border-border/10">
                      <Image
                        src={post.image || "/blog-placeholder.png"}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      
                      <div className="relative z-10 flex flex-col justify-between h-full w-full p-5">
                        <div className="self-start">
                          <span className="bg-white/15 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-md">
                            {post.date}
                          </span>
                        </div>
                        
                        <div>
                          <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                            {post.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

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
