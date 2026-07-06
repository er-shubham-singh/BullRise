import BlogsPageClient from '@/components/BlogsPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: "PaxTechs Blog | Software Engineering & Tech Insights",
  description: "Read technical deep-dives into React 19, Next.js speed optimization, custom API architectures, database scaling, and local SEO strategies.",
  keywords: "paxtechs blog, software tutorials dehradun, web engineering articles, quantitative finance technology",
  alternates: {
    canonical: "https://paxtechs.com/blogs",
  },
  openGraph: {
    title: "PaxTechs Blog | Software Engineering & Tech Insights",
    description: "Deep-dives into low-latency algorithms, secure billing, and web engineering written by our specialists.",
    url: "https://paxtechs.com/blogs",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "PaxTechs Blog",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PaxTechs Blog | Software Engineering & Tech Insights",
    description: "Read technical deep-dives and tutorials from our panel of senior developers.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function Blogs() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://paxtechs.com/blogs/#blog",
        "url": "https://paxtechs.com/blogs",
        "name": "PaxTechs Engineering Blog",
        "description": "Deep-dives into low-latency algorithms, secure billing structures, database performance, and web engineering written by our panel of specialists.",
        "isPartOf": {
          "@type": "WebSite",
          "url": "https://paxtechs.com",
          "name": "PaxTechs"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs />
      <BlogsPageClient initialBlogs={[]} />
    </>
  );
}
