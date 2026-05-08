// lib/generate-metadata.ts
// Reusable helper — call from each page's generateMetadata export

import type { Metadata } from "next";
import { PAGE_META, SITE_CONFIG } from "./seo-config";

type Options = {
  pageKey: keyof typeof PAGE_META;
  /** Override or extend any field */
  overrides?: Partial<Metadata>;
};

export function buildMetadata({ pageKey, overrides = {} }: Options): Metadata {
  const meta = PAGE_META[pageKey];
  if (!meta) {
    throw new Error(`No metadata found for page key: "${pageKey}"`);
  }

  const canonical = meta.canonical ?? SITE_CONFIG.url;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: `${SITE_CONFIG.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_CONFIG.twitterHandle,
      title: meta.title,
      description: meta.description,
      images: [`${SITE_CONFIG.url}/og-image.png`],
    },
    ...overrides,
  };
}
