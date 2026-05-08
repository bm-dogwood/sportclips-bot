// app/sport-clips-prices/page.tsx
// Hidden SEO page — Target: "sport clips prices", "sport clips cost 2025"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema, serviceSchema, itemListSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-prices" });

const SERVICES = [
  {
    name: "Championship Haircut",
    price: "$18–$25",
    description:
      "The standard Sport Clips men's haircut — includes a precision cut tailored to your style. Prices vary slightly by region.",
  },
  {
    name: "MVP Experience",
    price: "$28–$40",
    description:
      "Championship Haircut + hot steam towel, massaging shampoo bowl, and conditioning scalp treatment. The signature Sport Clips service.",
  },
  {
    name: "Legendary Experience",
    price: "$38–$50",
    description:
      "All the MVP Experience elements plus a hair and scalp conditioning masque. Sport Clips' premium tier.",
  },
  {
    name: "Kids Haircut (12 & under)",
    price: "$15–$20",
    description:
      "Haircut for boys 12 and under. Includes the same sports-themed experience. Prices vary by location.",
  },
  {
    name: "Beard Trim",
    price: "$7–$12",
    description:
      "Add-on beard shaping and trimming service available at most locations.",
  },
  {
    name: "Neck Shave / Shape-Up",
    price: "$5–$8",
    description: "Razor neck cleanup add-on at select locations.",
  },
];

const FAQS = [
  {
    question: "How much does Sport Clips charge for a haircut in 2025?",
    answer:
      "A standard Championship Haircut at Sport Clips costs approximately $18–$25 in 2025, depending on location. The MVP Experience (haircut + steam towel + shampoo + conditioner) runs $28–$40.",
  },
  {
    question: "Does Sport Clips charge extra for thick or long hair?",
    answer:
      "Most Sport Clips locations charge a flat rate for the service tier you choose regardless of hair thickness. However, a few locations may apply a small surcharge for very long hair — ask your stylist before the cut.",
  },
  {
    question: "Is the MVP Experience worth the extra cost?",
    answer:
      "For most men, yes. The steam towel relaxes the scalp, and the massaging shampoo bowl is a genuinely relaxing experience that typical walk-in chains don't offer. If you visit Sport Clips regularly, the MVP Card loyalty perk means every fifth MVP is free.",
  },
  {
    question: "Why do Sport Clips prices vary by location?",
    answer:
      "Sport Clips is a franchise, so individual owners set prices within company guidelines. Urban locations in high cost-of-living areas (e.g. Manhattan, San Francisco) typically charge more than suburban or rural franchises.",
  },
  {
    question: "Does Sport Clips accept tips?",
    answer:
      "Yes — tipping is customary at Sport Clips. Most customers tip $3–$5 for a basic cut and $5–$10 for an MVP Experience, though any amount is appreciated.",
  },
];

export default function SportClipsPrices() {
  const schemas = [
    faqSchema(FAQS),
    itemListSchema(
      SERVICES.map((s) => ({
        name: s.name,
        url: `https://sportclips.bot/sport-clips-prices#${s.name.toLowerCase().replace(/\s+/g, "-")}`,
        description: s.description,
      }))
    ),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <main>
        <article>
          <h1>Sport Clips Prices & Haircut Cost Guide (2025)</h1>
          <p>
            Sport Clips prices depend on the service tier you choose and your
            local franchise. Below is the most up-to-date price guide for all
            Sport Clips services, from the standard Championship Haircut to the
            premium Legendary Experience.
          </p>

          <h2>Sport Clips Price Menu 2025</h2>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Price Range</th>
                <th>What's Included</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s) => (
                <tr key={s.name}>
                  <td>
                    <strong>{s.name}</strong>
                  </td>
                  <td>{s.price}</td>
                  <td>{s.description}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p>
            <em>
              Prices are typical national averages. Your local Sport Clips may
              differ. Use our{" "}
              <a href="/sport-clips-near-me">store locator</a> to find your
              nearest location and call ahead to confirm pricing.
            </em>
          </p>

          <h2>Understanding Sport Clips Service Tiers</h2>

          <h3>Championship Haircut — The Baseline</h3>
          <p>
            The Championship Haircut is Sport Clips' entry-level service — a
            precision men's haircut by a trained stylist in a sports-themed
            environment. At $18–$25, it's competitive with other walk-in chains
            like Great Clips and Supercuts while offering a better atmosphere.
          </p>

          <h3>MVP Experience — The Sweet Spot</h3>
          <p>
            The MVP Experience is Sport Clips' flagship service and the most
            popular tier. On top of the Championship Haircut, you get:
          </p>
          <ul>
            <li>Hot steam towel applied to face and neck</li>
            <li>Massaging shampoo bowl wash</li>
            <li>Precision haircut</li>
            <li>Conditioning scalp treatment</li>
            <li>Neck and shoulder massage (most locations)</li>
          </ul>
          <p>
            At $28–$40, it undercuts most barbershop full-service experiences
            while delivering genuine relaxation. It's the best value for men
            who want more than a utility haircut.
          </p>

          <h3>Legendary Experience — Full Premium</h3>
          <p>
            The Legendary tier adds a hair and scalp conditioning masque to
            everything in the MVP Experience. Best suited for men with dry scalps,
            color-treated hair, or those who simply want the full treatment.
            At $38–$50, it competes with upscale walk-in barbershops.
          </p>

          <h2>How to Save Money at Sport Clips</h2>
          <ul>
            <li>
              <strong>MVP Card:</strong> Every fifth qualifying MVP purchase is
              free. This effectively gives you a ~20% discount over time.
            </li>
            <li>
              <strong>App coupons:</strong> Download the Sport Clips app — it
              occasionally surfaces $5 off promotions.
            </li>
            <li>
              <strong>Groupon:</strong> Many Sport Clips franchises run Groupon
              deals, especially for the MVP Experience.
            </li>
            <li>
              <strong>Off-peak visits:</strong> No direct discount, but shorter
              waits mean you can get in and out faster mid-week.
            </li>
          </ul>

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
