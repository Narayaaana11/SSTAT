import React from "react";

const BASE_URL = "https://www.srisadhgurutoursandtravels.com";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageJsonLdProps {
  breadcrumbs?: BreadcrumbItem[];
  schemas?: Record<string, unknown>[];
}

/**
 * Emits page-specific BreadcrumbList and additional structured data schemas
 * (e.g., BlogPosting, TouristTrip, AboutPage, ContactPage, ProfilePage) for SEO/GEO/AEO.
 */
export default function PageJsonLd({ breadcrumbs, schemas = [] }: PageJsonLdProps) {
  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            item: item.path.startsWith("http") ? item.path : `${BASE_URL}${item.path}`,
          })),
        }
      : null;

  const allSchemas = [...(breadcrumbSchema ? [breadcrumbSchema] : []), ...schemas];

  if (allSchemas.length === 0) return null;

  return (
    <>
      {allSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
