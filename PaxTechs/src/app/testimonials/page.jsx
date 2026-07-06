import TestimonialsPageClient from '@/components/TestimonialsPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: "Client Testimonials & Success Stories | PaxTechs",
  description: "Read reviews and feedback from quantitative funds, SaaS founders, and corporate clients partnering with PaxTechs in Dehradun, Uttarakhand.",
  keywords: "paxtechs reviews, client testimonials, case studies, software feedback, customer reviews",
  alternates: {
    canonical: "https://paxtechs.com/testimonials",
  },
  openGraph: {
    title: "Client Testimonials & Success Stories | PaxTechs",
    description: "Read about how our low-latency software and custom dashboards helped companies achieve 99.99% uptime.",
    url: "https://paxtechs.com/testimonials",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "PaxTechs Testimonials",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Testimonials & Success Stories | PaxTechs",
    description: "See what global quant funds and startups say about PaxTechs software engineering capabilities.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function Testimonials() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://paxtechs.com/testimonials/#webpage",
        "url": "https://paxtechs.com/testimonials",
        "name": "PaxTechs Client Testimonials & Success Stories",
        "description": "Read reviews and feedback from global quant funds, e-commerce brands, and technology startups who partner with PaxTechs.",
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
      <TestimonialsPageClient />
    </>
  );
}
