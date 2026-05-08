import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";
import "leaflet/dist/leaflet.css";
import { SITE_CONFIG } from "@/lib/seo-config";
import { websiteSchema, localBusinessSchema } from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // ── Defaults (overridden per page via generateMetadata) ───
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Sport Clips Locator & Competitor Intel | SportClips.bot",
    template: "%s | SportClips.bot",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "sport clips near me",
    "sport clips locator",
    "sport clips online check in",
    "sport clips mvp experience",
    "sport clips vs supercuts",
    "sport clips prices",
    "mens haircut near me",
  ],
  authors: [{ name: "SportClips.bot" }],
  creator: "SportClips.bot",
  publisher: "SportClips.bot",

  // ── Robots ───────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ───────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Sport Clips Locator & Competitor Intel | SportClips.bot",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/hero.jpeg",
        width: 1200,
        height: 630,
        alt: "SportClips.bot — Sport Clips Store Locator & Intel",
      },
    ],
  },

  // ── Twitter / X ──────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.twitterHandle,
    creator: SITE_CONFIG.twitterHandle,
    title: "Sport Clips Locator & Competitor Intel | SportClips.bot",
    description: SITE_CONFIG.description,
    images: ["/hero.jpeg"],
  },

  // ── Icons ────────────────────────────────────────────────
  icons: {
    icon: "/hero.jpeg",
    shortcut: "/clippers.jpeg",
    apple: "/download.jpeg",
  },
};

const ROOT_SCHEMAS = [websiteSchema(), localBusinessSchema()];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ROOT_SCHEMAS),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {" "}
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
