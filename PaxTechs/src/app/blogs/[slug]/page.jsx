import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { ALL_BLOGS } from '@/config/defaultBlogs';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

async function getBlogBySlug(slug) {
  // 1. Try to fetch from backend database API
  try {
    const res = await fetch(`${API_BASE}/blogs/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 }
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.blog) {
        return data.blog;
      }
    }
  } catch (error) {
    console.error('Failed to load blog article from API, will check local default blogs:', error);
  }

  // 2. Fall back to checking local default blogs dataset
  const localBlog = ALL_BLOGS.find((b) => b.slug === slug);
  return localBlog || null;
}

async function getRelatedBlogs(blog) {
  if (!blog?.category) return [];

  // 1. Try to fetch from backend database API
  try {
    const res = await fetch(`${API_BASE}/blogs?type=paxtechs&status=published&category=${encodeURIComponent(blog.category)}`, {
      next: { revalidate: 60 }
    });

    if (res.ok) {
      const data = await res.json();
      const apiRelated = (data?.blogs || []).filter((item) => item.slug !== blog.slug);
      if (apiRelated.length > 0) {
        return apiRelated.slice(0, 3);
      }
    }
  } catch (error) {
    console.error('Failed to load related blogs from API, will check local default blogs:', error);
  }

  // 2. Fall back to local default blogs dataset
  const localRelated = ALL_BLOGS.filter(
    (b) => b.category === blog.category && b.slug !== blog.slug
  );

  if (localRelated.length > 0) {
    return localRelated.slice(0, 3);
  }

  // General fallback to other posts if category matches are dry
  const fallbackRelated = ALL_BLOGS.filter((b) => b.slug !== blog.slug);
  return fallbackRelated.slice(0, 3);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: 'PaxTechs Blog',
      description: 'Insights and engineering articles from PaxTechs.'
    };
  }

  return {
    title: blog.metaTitle || blog.title || 'PaxTechs Blog',
    description: blog.metaDescription || blog.excerpt || 'Read more from PaxTechs.',
    keywords: blog.metaKeywords || ['PaxTechs', blog.category, 'technology blog'].join(', '),
    alternates: {
      canonical: `/blogs/${blog.slug}`
    },
    openGraph: {
      title: blog.metaTitle || blog.title,
      description: blog.metaDescription || blog.excerpt,
      images: blog.image ? [{ url: blog.image }] : []
    }
  };
}

const parseHeadingsAndInsertIds = (htmlContent) => {
  const headings = [];
  if (!htmlContent) return { headings, contentWithIds: "" };
  
  let index = 0;
  // Replace <h2>Text</h2> with <h2 id="heading-slug-index">Text</h2>
  const contentWithIds = htmlContent.replace(/<h2>(.*?)<\/h2>/g, (match, title) => {
    const cleanId = title
      .toLowerCase()
      .replace(/<[^>]*>/g, '') // Strip HTML tags inside title if any
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `sec-${cleanId}-${index++}`;
    headings.push({ id, title: title.replace(/<[^>]*>/g, '') });
    return `<h2 id="${id}">${title}</h2>`;
  });

  return { headings, contentWithIds };
};

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = await getRelatedBlogs(blog);
  
  // Format dates
  const displayDate = blog.createdAt 
    ? new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : (blog.date || 'Recently Published');

  // Format author
  const authorName = blog.authorName || (blog.author && blog.author.name) || "Admin";
  const authorRole = (blog.author && blog.author.role) || "Contributor";
  const authorAvatar = (blog.author && blog.author.avatar) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80";

  // Parse HTML content to extract <h2> headings for Table of Contents
  const { headings, contentWithIds } = parseHeadingsAndInsertIds(blog.content);

  return (
    <div className="min-h-screen bg-background text-text-main relative overflow-hidden">
      
      {/* Background glow visuals */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      {/* Local custom styling for rich text rendering */}
      <style dangerouslySetInnerHTML={{ __html: `
        .blog-content-body h2 {
          font-size: 1.5rem;
          font-weight: 900;
          color: var(--text-main);
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
          scroll-margin-top: 150px;
        }
        .blog-content-body h2:first-of-type {
          margin-top: 0;
        }
        .blog-content-body p {
          color: var(--text-desc);
          line-height: 1.8;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }
        .blog-content-body code {
          background-color: var(--background-alt);
          color: var(--primary);
          padding: 0.2rem 0.4rem;
          border-radius: 6px;
          font-size: 0.85em;
          font-family: monospace;
          border: 1px solid var(--border);
          word-break: break-word;
        }
        .blog-content-body pre {
          background-color: var(--background-alt);
          padding: 1rem;
          border-radius: 8px;
          overflow-x: auto;
          margin-bottom: 1.5rem;
          border: 1px solid var(--border);
        }
        .blog-content-body pre code {
          padding: 0;
          background-color: transparent;
          border: none;
          word-break: normal;
          white-space: pre;
        }
        .blog-content-body ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--text-desc);
        }
        .blog-content-body li {
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
          line-height: 1.8;
        }
      ` }} />

      {/* Main post container */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-10 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          
          {/* Back Nav Link */}
          <Link 
            href="/blogs" 
            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline mb-8 group cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Insights
          </Link>

          {/* Heading metadata */}
          <div className="max-w-3xl text-left mb-10">
            <div className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-primary">
              <span>{blog.category || 'Technology'}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span>{blog.readTime || '5 min read'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-text-main">
              {blog.title}
            </h1>

            {/* Author card row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-text-desc pt-6 border-t border-border/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full border border-border/60 overflow-hidden shrink-0 bg-background-alt">
                  <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="font-bold text-text-main block leading-none">{authorName}</span>
                  <span className="text-[9px] text-text-muted mt-0.5 block leading-none">{authorRole}</span>
                </div>
              </div>
              <span className="hidden sm:inline text-border">|</span>
              <span className="inline-flex items-center gap-2 text-text-muted font-mono text-[10px] uppercase tracking-wider">
                <Calendar className="h-3.5 w-3.5" />
                {displayDate}
              </span>
            </div>
          </div>

          {/* Cover image banner */}
          {blog.image ? (
            <div className="overflow-hidden rounded-[28px] md:rounded-[36px] border border-border/60 bg-background-card h-[320px] sm:h-[450px] w-full mb-16 shadow-md">
              <img src={blog.image} alt={blog.title} className="h-full w-full object-cover" />
            </div>
          ) : null}

          {/* Splitted contents (NewsCatcher inspired style) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative text-left">
            
            {/* Left: Sticky Table of Contents (Hidden on mobile) */}
            <aside className="lg:col-span-3 sticky top-[130px] hidden lg:block border-l border-border/60 pl-6 py-1">
              <h4 className="text-[10px] font-mono font-bold tracking-widest text-text-muted uppercase mb-4">
                Table of Contents
              </h4>
              <nav className="space-y-3">
                {headings.length > 0 ? (
                  headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className="block text-xs font-semibold text-text-desc hover:text-primary transition-colors leading-relaxed hover:underline"
                    >
                      {h.title}
                    </a>
                  ))
                ) : (
                  <span className="text-xs text-text-muted">General Reading</span>
                )}
              </nav>
            </aside>

            {/* Right: Rich Text Content Body */}
            <div className="lg:col-span-9 bg-background-card/45 border border-border/40 rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-sm">
              <article 
                className="blog-content-body"
                dangerouslySetInnerHTML={{ __html: contentWithIds || '<p>No content available.</p>' }}
              />
            </div>

          </div>

          {/* Related blog posts section at the bottom */}
          {relatedBlogs.length > 0 ? (
            <div className="mt-12 md:mt-24 pt-8 md:pt-16 border-t border-border/40 text-left">
              <h2 className="text-2xl font-black text-text-main mb-8">
                You may also be interested in...
              </h2>
              <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
                {relatedBlogs.map((item, idx) => {
                  const relDate = item.createdAt 
                    ? new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                    : (item.date || 'Recently Published');
                  const relAuthorAvatar = (item.author && item.author.avatar) || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80";
                  
                  return (
                    <div 
                      key={idx}
                      className="group bg-background-card border border-border/60 rounded-[24px] overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full relative"
                    >
                      {/* Related Image */}
                      {item.image && (
                        <div className="relative h-44 w-full overflow-hidden shrink-0">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                          <span className="absolute top-3 left-3 bg-background-card/90 backdrop-blur-sm border border-border/40 text-text-main text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            {relDate}
                          </span>
                        </div>
                      )}

                      {/* Related Details */}
                      <div className="p-5 flex flex-col justify-between flex-grow">
                        <div className="mb-4">
                          <span className="text-[8px] font-bold text-primary uppercase tracking-widest block mb-2">{item.category}</span>
                          <Link href={`/blogs/${item.slug}`}>
                            <h3 className="text-base font-black text-text-main line-clamp-2 leading-snug hover:text-primary transition-colors cursor-pointer">{item.title}</h3>
                          </Link>
                          <p className="mt-2 text-xs text-text-desc line-clamp-2 leading-relaxed">{item.excerpt}</p>
                        </div>

                        {/* Related Card Footer */}
                        <div className="pt-3 border-t border-border/40 flex justify-between items-center mt-auto">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full border border-border/60 overflow-hidden bg-background-alt shrink-0">
                              <img src={relAuthorAvatar} alt={item.author?.name || "Admin"} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-[10px] font-bold text-text-main">{item.author?.name || "Admin"}</span>
                          </div>
                          
                          <Link 
                            href={`/blogs/${item.slug}`} 
                            className="text-[10px] font-bold text-primary flex items-center gap-0.5 group/btn hover:underline cursor-pointer"
                          >
                            Read
                            <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

        </div>
      </section>
    </div>
  );
}
