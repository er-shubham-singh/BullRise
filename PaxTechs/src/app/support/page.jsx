import SupportPageClient from '@/components/SupportPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: "Contact PaxTechs | IT Support & Project Consultations",
  description: "Get in touch with PaxTechs in Dehradun, Uttarakhand, India. Schedule a roadmap scoping session for custom software, web apps, mobile apps, or local SEO.",
  keywords: "contact paxtechs, support dehradun, consultation meeting, phone number, physical address",
  alternates: {
    canonical: "https://paxtechs.com/support",
  },
  openGraph: {
    title: "Contact PaxTechs | IT Support & Scoping",
    description: "Fill out our form or visit our office in Mothrowala, Dehradun to start your systems project.",
    url: "https://paxtechs.com/support",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "Contact PaxTechs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact PaxTechs | IT Support & Scoping",
    description: "Scope your custom databases, trading API integration, or payments project with our team.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function Support() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://paxtechs.com/support/#webpage",
        "url": "https://paxtechs.com/support",
        "name": "Contact PaxTechs | IT Support & Project Consultations",
        "description": "Get in touch with PaxTechs in Dehradun, Uttarakhand, India. Schedule a roadmap scoping session for custom software.",
        "isPartOf": {
          "@type": "WebSite",
          "url": "https://paxtechs.com",
          "name": "PaxTechs"
        }
      },
      {
        "@type": "LocalBusiness",
        "name": "PaxTechs IT Services",
        "image": "https://paxtechs.com/images/og_image.png",
        "url": "https://paxtechs.com",
        "telephone": "+91-7985432100",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "2nd Floor, Chandel Tower, Doon University Road, Near Pashupati Heights, Mothrowala",
          "addressLocality": "Dehradun",
          "addressRegion": "Uttarakhand",
          "postalCode": "248121",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.2872,
          "longitude": 78.0416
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
      <SupportPageClient />
    </>
  );
}
