// app/sport-clips-reviews/page.tsx
// Hidden SEO page — Target: "sport clips reviews", "is sport clips good"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-reviews" });

const FAQS = [
  {
    question: "Is Sport Clips worth it?",
    answer:
      "For most men, yes. Sport Clips consistently rates 4.0–4.4 stars on Google across locations nationwide. The sports atmosphere, MVP Experience, and online check-in make it worth the slight price premium over budget chains.",
  },
  {
    question: "What do customers say about the MVP Experience?",
    answer:
      "The MVP Experience is the most-praised service in customer reviews. Reviewers frequently highlight the hot steam towel and massaging shampoo as standout features. It's consistently called 'worth the extra cost' by regulars.",
  },
  {
    question: "Does Sport Clips quality vary by location?",
    answer:
      "Yes — as a franchise chain, stylist quality varies. The best approach is to find a high-rated location near you (4.3+ stars) and request the same stylist on each visit once you find one you like.",
  },
  {
    question: "How do I leave a review for Sport Clips?",
    answer:
      "You can leave a review on Google Maps, Yelp, or Facebook for your specific location. Sport Clips corporate also collects feedback through receipts and the app.",
  },
];

export default function SportClipsReviews() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />
      <main>
        <article>
          <h1>Sport Clips Reviews — What Customers Say in 2025</h1>
          <p>
            Before visiting a new hair salon, most people check reviews. Here's
            what aggregated customer feedback across thousands of Sport Clips
            locations tells us — including what's consistently praised, what's
            criticized, and how to find the best-rated store near you.
          </p>

          <h2>Overall Ratings</h2>
          <p>
            Across Google, Yelp, and Facebook, Sport Clips locations average
            between <strong>3.9 and 4.4 stars</strong>. The median is
            approximately <strong>4.2 stars</strong> on Google — a strong
            rating for a walk-in hair care chain, especially given the volume
            of customers served daily.
          </p>

          <h2>What Customers Love</h2>
          <ul>
            <li>
              <strong>MVP Experience:</strong> The steam towel and shampoo bowl
              are consistently called out as highlights — many customers describe
              it as a "mini spa experience."
            </li>
            <li>
              <strong>Sports atmosphere:</strong> Men appreciate the ESPN screens
              and sports-themed décor. Several reviewers say it's the only place
              they actually enjoy getting their hair cut.
            </li>
            <li>
              <strong>Online check-in:</strong> Reducing wait times via the app
              is the most frequently mentioned practical benefit.
            </li>
            <li>
              <strong>Consistent cuts:</strong> Regulars who stick with the same
              stylist report high consistency. Sport Clips' training program
              focuses on men's cuts specifically.
            </li>
          </ul>

          <h2>Common Criticisms</h2>
          <ul>
            <li>
              <strong>Stylist turnover:</strong> Like most franchise chains,
              stylist turnover can be high. Finding "your" stylist and sticking
              with them is the most common advice given in 5-star reviews.
            </li>
            <li>
              <strong>Wait times on weekends:</strong> Without online check-in,
              Saturday morning waits of 45–60 minutes are occasionally reported.
              The solution is checking in online before leaving home.
            </li>
            <li>
              <strong>Upselling:</strong> Some customers note they feel
              pressured to upgrade to MVP or Legendary. It's fine to decline —
              the Championship Haircut alone is a solid service.
            </li>
          </ul>

          <h2>How to Find the Best Sport Clips Near You</h2>
          <p>
            Use our <a href="/sport-clips-near-me">store locator</a> — it shows
            the Google rating for each nearby location so you can choose the
            highest-rated store in your area rather than defaulting to the
            closest one.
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
