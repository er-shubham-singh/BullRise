import ServiceDetailPageClient from '@/components/ServiceDetailPageClient';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { seoServicesData } from '@/config/seoServicesData';
import { siteConfig } from '@/config/site';

export async function generateStaticParams() {
  const keys = Object.keys(seoServicesData);
  return keys.map((key) => ({
    id: key
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const seoData = seoServicesData[id];
  const service = siteConfig.services.find(s => s.id === id);

  const title = seoData?.title || (service ? `${service.title} | PaxTechs` : "IT Service | PaxTechs");
  const description = seoData?.metaDescription || (service ? service.description : "Professional IT capabilities.");
  const keywords = seoData?.keywords || "paxtechs, software development, dehradun";

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://paxtechs.com/services/${id}`
    },
    openGraph: {
      title,
      description,
      url: `https://paxtechs.com/services/${id}`,
      images: [{ url: "https://paxtechs.com/images/og_image.png" }]
    }
  };
}

export default async function ServiceDetailPage({ params }) {
  const { id } = await params;
  const seoData = seoServicesData[id];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": seoData?.h1 || id.replace(/-/g, ' '),
        "description": seoData?.intro || seoData?.metaDescription || "Professional IT Capability",
        "provider": {
          "@type": "LocalBusiness",
          "name": "PaxTechs IT Services",
          "url": "https://paxtechs.com"
        }
      }
    ]
  };

  if (seoData?.faqs) {
    jsonLd["@graph"].push({
      "@type": "FAQPage",
      "mainEntity": seoData.faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs />
      <ServiceDetailPageClient />
    </>
  );
}
