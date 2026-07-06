"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs = () => {
  const pathname = usePathname();
  if (!pathname || pathname === '/') return null;

  const pathParts = pathname.split('/').filter(x => x);

  const breadcrumbsList = pathParts.map((part, idx) => {
    const href = '/' + pathParts.slice(0, idx + 1).join('/');
    // Convert slugs to Title Case
    const label = part
      .replace(/-/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
    return { label, href };
  });

  // Generate JSON-LD schema
  const schemaItems = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://paxtechs.com"
    },
    ...breadcrumbsList.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 2,
      "name": item.label,
      "item": `https://paxtechs.com${item.href}`
    }))
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": schemaItems
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
