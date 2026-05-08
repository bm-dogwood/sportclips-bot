// app/robots.ts
// Auto-generates /robots.txt pointing crawlers at the sitemap

import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Exclude any admin or API routes from indexing
        disallow: ["/api/", "/admin/", "/_next/"],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
