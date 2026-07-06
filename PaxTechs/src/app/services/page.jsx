import ServicesPageClient from '@/components/ServicesPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: "IT Services & Software Solutions in Dehradun | PaxTechs",
  description: "Browse PaxTechs list of professional IT services in Dehradun, Uttarakhand, India. Custom web apps, mobile apps (Android/iOS), AI engineering, and technical SEO.",
  keywords: "it services dehradun, software packages doon, mobile app agency uttarakhand, corporate api designs, branding assets",
  alternates: {
    canonical: "https://paxtechs.com/services",
  },
  openGraph: {
    title: "IT Services & Software Solutions in Dehradun | PaxTechs",
    description: "Browse our capabilities in web applications, native mobile apps, SaaS tools, and AI algorithms.",
    url: "https://paxtechs.com/services",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "PaxTechs Capabilities Hub",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services & Software Solutions in Dehradun | PaxTechs",
    description: "Browse our complete technical stack and software engineering process pipeline.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function Services() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://paxtechs.com/services/#webpage",
        "url": "https://paxtechs.com/services",
        "name": "Bespoke Tech Services & Systems Engineering | PaxTechs",
        "description": "Explore PaxTechs specialized IT capabilities: custom website development, SaaS platforms, native and cross-platform mobile app development, and AI tools.",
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
      <ServicesPageClient />
    </>
  );
}
