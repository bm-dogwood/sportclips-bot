// app/sitemap.ts
// Auto-generates /sitemap.xml — submitted to Google Search Console
// Next.js 13+ built-in sitemap API (no extra package needed)

import { MetadataRoute } from "next";
import { SITE_CONFIG, SITEMAP_ENTRIES } from "@/lib/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  return SITEMAP_ENTRIES.map((entry) => ({
    url: `${SITE_CONFIG.url}${entry.url}`,
    lastModified: entry.lastmod ?? now,
    changeFrequency: entry.changefreq,
    priority: entry.priority,
  }));
}
