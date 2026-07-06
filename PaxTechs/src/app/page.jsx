import HomePageClient from '@/components/HomePageClient';

export const metadata = {
  title: "PaxTechs | Best Custom Software & Web Development Company in Dehradun",
  description: "PaxTechs provides responsive, high-performance website development, custom software, mobile apps, SaaS, and AI integrations in Dehradun, Uttarakhand, India.",
  keywords: "custom software development dehradun, website development uttarakhand, mobile app developers india, ai development, fintech billing solutions, local seo dehradun",
  alternates: {
    canonical: "https://paxtechs.com",
  },
  openGraph: {
    title: "PaxTechs | Custom Software & Website Development in Dehradun",
    description: "PaxTechs builds high-performance custom engines, secure billing frameworks, mobile apps, and premium UI/UX design libraries in Uttarakhand.",
    url: "https://paxtechs.com",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "PaxTechs Software & Systems Engineering",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PaxTechs | Custom Software & Web Development in Dehradun",
    description: "Scale your business with high-performance Next.js websites, mobile apps, and custom software in Uttarakhand.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://paxtechs.com/#organization",
        "name": "PaxTechs",
        "url": "https://paxtechs.com",
        "logo": "https://paxtechs.com/images/logo.png",
        "sameAs": [
          "https://www.facebook.com/paxtechs",
          "https://www.instagram.com/paxtechs",
          "https://twitter.com/paxtechs"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://paxtechs.com/#localbusiness",
        "name": "PaxTechs IT Services",
        "image": "https://paxtechs.com/images/og_image.png",
        "url": "https://paxtechs.com",
        "telephone": "+91-7985432100",
        "priceRange": "$$",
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
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://paxtechs.com/#website",
        "url": "https://paxtechs.com",
        "name": "PaxTechs",
        "publisher": {
          "@id": "https://paxtechs.com/#organization"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://paxtechs.com/#webpage",
        "url": "https://paxtechs.com",
        "name": "PaxTechs | Custom Software & Website Development Company in Dehradun",
        "isPartOf": {
          "@id": "https://paxtechs.com/#website"
        },
        "about": {
          "@id": "https://paxtechs.com/#organization"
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
      <HomePageClient />
    </>
  );
}
