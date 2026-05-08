// lib/schema.ts
// JSON-LD schema builders for Schema.org structured data

import { SITE_CONFIG } from "./seo-config";

// ─── LocalBusiness ──────────────────────────────────────────
export function localBusinessSchema(overrides?: Partial<object>) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Sport Clips Haircuts",
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description:
      "Sport Clips Haircuts is a sports-themed men's and boys' hair care franchise with thousands of locations across the US and Canada.",
    priceRange: "$$",
    servesCuisine: undefined,
    sameAs: [
      "https://www.sportclips.com",
      "https://www.facebook.com/SportClips",
      "https://www.instagram.com/sportclips",
      "https://twitter.com/SportClips",
    ],
    ...overrides,
  };
}

// ─── FAQPage ─────────────────────────────────────────────────
export type FAQItem = { question: string; answer: string };

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// ─── Product / Service ───────────────────────────────────────
export function serviceSchema({
  name,
  description,
  price,
  currency = "USD",
}: {
  name: string;
  description: string;
  price?: string;
  currency?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    provider: {
      "@type": "LocalBusiness",
      name: "Sport Clips Haircuts",
    },
    ...(price && {
      offers: {
        "@type": "Offer",
        price,
        priceCurrency: currency,
      },
    }),
  };
}

// ─── BreadcrumbList ──────────────────────────────────────────
export function breadcrumbSchema(
  crumbs: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

// ─── WebSite (sitelinks search box) ─────────────────────────
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/sport-clips-near-me?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ─── Comparison / ItemList ───────────────────────────────────
export function itemListSchema(
  items: { name: string; url: string; description: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url,
      description: item.description,
    })),
  };
}
