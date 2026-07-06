import AboutPageClient from '@/components/AboutPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: "About PaxTechs | Custom Software & Web Engineering Experts",
  description: "Learn about PaxTechs, a leading custom software development and website design agency in Dehradun, Uttarakhand. Meet our team of database and systems engineers.",
  keywords: "about paxtechs, software agency doon, web designers dehradun, quant engineers india, system integrators",
  alternates: {
    canonical: "https://paxtechs.com/about",
  },
  openGraph: {
    title: "About PaxTechs | Custom Software & Systems Engineering",
    description: "Learn how we build high-performance custom engines, secure billing frameworks, and premium UI/UX design libraries.",
    url: "https://paxtechs.com/about",
    siteName: "PaxTechs",
    images: [
      {
        url: "https://paxtechs.com/images/og_image.png",
        width: 1200,
        height: 630,
        alt: "About PaxTechs",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About PaxTechs | Custom Software & Web Engineering",
    description: "Meet our panel of software engineers, UI/UX designers, and quant specialists in Dehradun.",
    images: ["https://paxtechs.com/images/og_image.png"],
  },
};

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://paxtechs.com/about/#webpage",
        "url": "https://paxtechs.com/about",
        "name": "About PaxTechs | Software Engineers & Designers",
        "description": "Learn about our mission, design paradigms, low-latency architectures, and the engineering panel behind PaxTechs in Dehradun, Uttarakhand.",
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
      <AboutPageClient />
    </>
  );
}
