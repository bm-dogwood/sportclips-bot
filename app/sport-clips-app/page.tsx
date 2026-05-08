// app/sport-clips-app/page.tsx
// Hidden SEO page — Target: "sport clips app", "sport clips check in app"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-app" });

const FAQS = [
  {
    question: "Is the Sport Clips app free?",
    answer:
      "Yes, the Sport Clips app is free to download on iOS (App Store) and Android (Google Play). All core features — check-in, wait times, location finder, MVP Card — are free.",
  },
  {
    question: "Can I use the Sport Clips app to make an appointment?",
    answer:
      "Sport Clips doesn't offer traditional future appointments. The app's check-in feature adds you to the live queue for same-day service. You can join the queue before leaving home to minimize your wait.",
  },
  {
    question: "What is the Sport Clips MVP Card in the app?",
    answer:
      "The MVP Card is Sport Clips' loyalty program. Each qualifying visit earns a punch on your card. After a set number of MVP Experience visits, you earn a free MVP. The app tracks your card digitally so you don't need a physical card.",
  },
  {
    question: "How do I cancel my Sport Clips online check-in?",
    answer:
      "Open the Sport Clips app, navigate to your active check-in, and select Cancel. You can also call the location directly if you can't cancel via the app.",
  },
  {
    question: "Does the Sport Clips app work at all locations?",
    answer:
      "The app works at the vast majority of Sport Clips locations. A small number of older franchise locations may not support online check-in — the app will indicate if a location is unavailable for digital check-in.",
  },
];

export default function SportClipsApp() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />
      <main>
        <article>
          <h1>Sport Clips App — Complete Guide to Check-In, Wait Times & MVP Card</h1>
          <p>
            The Sport Clips app is the best tool for managing your visits —
            eliminating lobby waits, tracking your MVP Card progress, and finding
            the nearest location with the shortest queue. Here's everything you
            need to know.
          </p>

          <h2>How to Download the Sport Clips App</h2>
          <ul>
            <li>
              <strong>iOS:</strong> Search "Sport Clips" in the App Store or{" "}
              <a
                href="https://apps.apple.com/us/app/sport-clips-haircuts/id462281047"
                rel="nofollow"
              >
                download directly
              </a>
              .
            </li>
            <li>
              <strong>Android:</strong> Search "Sport Clips" in Google Play or{" "}
              <a
                href="https://play.google.com/store/apps/details?id=com.sportclips"
                rel="nofollow"
              >
                download directly
              </a>
              .
            </li>
          </ul>
          <p>The app is free and requires no account to use the basic locator.</p>

          <h2>Online Check-In — Step by Step</h2>
          <ol>
            <li>Open the Sport Clips app and allow location access.</li>
            <li>
              The app shows nearby locations with estimated wait times. Select
              your preferred store.
            </li>
            <li>
              Tap "Check In." You'll see your estimated position in the queue.
            </li>
            <li>
              The app sends a notification when you're next — leave home so you
              arrive just as your name is called.
            </li>
            <li>
              Check in at the front desk when you arrive and confirm your
              service (Championship, MVP, etc.).
            </li>
          </ol>

          <h2>Estimated Wait Times</h2>
          <p>
            The app pulls live wait data from each location's queue system. This
            is more accurate than the estimated times shown on Google Maps, which
            are based on historical traffic patterns rather than real-time
            queuing. If multiple stores are nearby, compare wait times to pick
            the fastest option.
          </p>

          <h2>Managing Your MVP Card</h2>
          <p>
            The <strong>MVP Card</strong> is Sport Clips' punch-card loyalty
            program. Create an account in the app to:
          </p>
          <ul>
            <li>Track your punch progress digitally</li>
            <li>Redeem free MVP Experiences automatically</li>
            <li>View your visit history</li>
            <li>Receive exclusive app-only promotions</li>
          </ul>
          <p>
            Earning a free MVP: after a set number of qualifying MVP or Legendary
            Experience purchases (typically 5), the app credits your account with
            a free MVP Experience valued at $10–$15.
          </p>

          <h2>App Coupons & Promotions</h2>
          <p>
            Sport Clips occasionally pushes promotional codes through the app.
            Enable notifications to catch:
          </p>
          <ul>
            <li>$5 off your next MVP Experience</li>
            <li>Free upgrade from Championship to MVP</li>
            <li>Seasonal promotions around major sporting events</li>
          </ul>

          <h2>Alternatives to the App</h2>
          <p>
            If you don't want to install the app, SportClips.bot offers the same
            store locator, wait time viewer, and online check-in functionality
            via mobile browser — no download required.
          </p>

          <h2>Frequently Asked Questions</h2>
          {FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>
                <strong>{faq.question}</strong>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </article>
      </main>
    </>
  );
}
