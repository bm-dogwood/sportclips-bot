// app/sport-clips-near-me/page.tsx
// Hidden SEO page — Target: "sport clips near me", "find sport clips"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-near-me" });

const FAQS = [
  {
    question: "How do I find a Sport Clips near me?",
    answer:
      "Use the store locator above — it uses your device's GPS to find the nearest Sport Clips locations with hours, wait times, and directions.",
  },
  {
    question: "How many Sport Clips locations are there?",
    answer:
      "Sport Clips has over 1,800 locations across the United States and Canada, making it one of the largest men's hair care franchises in North America.",
  },
  {
    question: "Can I see wait times before I go to Sport Clips?",
    answer:
      "Yes. The SportClips.bot locator shows estimated wait times in real time for each nearby location. You can also check in online to hold your spot before leaving home.",
  },
  {
    question: "Does Sport Clips have locations in Canada?",
    answer:
      "Yes, Sport Clips operates select locations in Canada, primarily in Alberta and Ontario. The store locator above covers both US and Canadian locations.",
  },
  {
    question: "What is the Sport Clips phone number for my local store?",
    answer:
      "Phone numbers vary by franchise. Use the store locator to find your nearest location — each listing includes the direct phone number for that store.",
  },
];

export default function SportClipsNearMe() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            localBusinessSchema(),
            faqSchema(FAQS),
          ]),
        }}
      />
      <main>
        <article>
          <h1>Sport Clips Near Me — Find the Closest Location</h1>
          <p>
            Looking for a Sport Clips near you? Use our GPS-powered store locator
            to instantly find the nearest Sport Clips location — complete with live
            wait times, hours, directions, and online check-in.
          </p>

          {/* ── Locator widget placeholder ─────────────────────────── */}
          <section aria-label="Sport Clips Store Locator">
            <div id="sportclips-locator">
              {/* 
                Your store locator component renders here.
                This wrapper gives search engines a clear signal 
                about the interactive locator's purpose.
              */}
              <p>
                <a href="/">Open the interactive store locator →</a>
              </p>
            </div>
          </section>

          <h2>How to Find Your Nearest Sport Clips</h2>
          <ol>
            <li>
              Allow location access when prompted, or type your zip code or city
              into the search bar.
            </li>
            <li>
              The locator shows the three to five closest Sport Clips locations
              with distance, hours, and current wait time.
            </li>
            <li>
              Tap "Check In" on any location to hold your place in the queue
              before you drive over.
            </li>
            <li>
              Tap "Directions" to open turn-by-turn navigation in Google Maps or
              Apple Maps.
            </li>
          </ol>

          <h2>Live Wait Times</h2>
          <p>
            Unlike other chain locators that only show static hours, our locator
            integrates with Sport Clips' real-time queue data to display estimated
            wait times. This lets you pick the location with the shortest wait if
            multiple stores are within range.
          </p>

          <h2>Where Are Sport Clips Located?</h2>
          <p>
            Sport Clips has over <strong>1,800 locations</strong> across 44
            states and Canada. They're typically found in strip malls and
            lifestyle shopping centers, often co-located with grocery stores and
            national retail chains — making it easy to stop in while running
            errands.
          </p>
          <p>
            High-density metros like Dallas, Atlanta, Houston, and Phoenix have
            the most locations, often with multiple stores per zip code. Suburban
            and rural areas are well-served thanks to franchise growth over the
            last decade.
          </p>

          <h2>Sport Clips in Shopping Centers</h2>
          <p>
            Most Sport Clips locations are found in:
          </p>
          <ul>
            <li>Strip malls anchored by grocery stores (Kroger, Publix, HEB)</li>
            <li>Lifestyle centers near Target, Walmart, or Costco</li>
            <li>Neighborhood retail centers</li>
            <li>Select standalone locations in high-traffic corridors</li>
          </ul>
          <p>
            This co-location strategy means you can often schedule your haircut
            as part of regular errands, minimizing the trip as a standalone event.
          </p>

          <h2>Sport Clips Same-Day vs Walk-In</h2>
          <p>
            Sport Clips operates on a walk-in model — there are no advance
            appointments. However, <strong>online check-in</strong> effectively
            functions as a same-day hold. You can check in up to a few hours in
            advance, monitor your position in the queue, and arrive just before
            it's your turn. This eliminates the bulk of waiting-room time.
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
