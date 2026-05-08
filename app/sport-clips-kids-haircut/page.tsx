// app/sport-clips-kids-haircut/page.tsx
// Hidden SEO page — Target: "sport clips kids haircut", "sport clips boys haircut"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-kids-haircut" });

const FAQS = [
  {
    question: "What age qualifies for the Sport Clips kids haircut price?",
    answer:
      "Most Sport Clips locations offer the discounted kids price for boys 12 and under. Some locations extend it to age 14. Ask your local store when booking or checking in.",
  },
  {
    question: "Does Sport Clips cut girls' hair?",
    answer:
      "Sport Clips specializes in men's and boys' haircuts. Most locations do not cut girls' hair or women's hair as it falls outside their service training and model.",
  },
  {
    question: "How much is a kids haircut at Sport Clips?",
    answer:
      "A kids haircut at Sport Clips typically costs $15–$20 depending on location. This is for boys 12 and under and includes the same precision cut in the sports-themed environment.",
  },
  {
    question: "Is Sport Clips good for toddlers and young boys?",
    answer:
      "Sport Clips is well-suited for boys old enough to sit still in a chair — typically age 3 and up. For very young toddlers, a salon with booster seats and a gentler environment may be more appropriate. Most locations are patient and experienced with school-age boys.",
  },
  {
    question: "Do I need to make an appointment for my son at Sport Clips?",
    answer:
      "No appointment needed. Sport Clips is walk-in only, but you can use online check-in through their app or website to add your son to the queue before you arrive.",
  },
];

export default function SportClipsKidsHaircut() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqSchema(FAQS),
            serviceSchema({
              name: "Kids Haircut at Sport Clips",
              description:
                "Boys' haircut service at Sport Clips for ages 12 and under. Includes precision cut in a sports-themed environment with ESPN on screen.",
              price: "17.00",
            }),
          ]),
        }}
      />
      <main>
        <article>
          <h1>Sport Clips Kids Haircut — Everything Parents Need to Know</h1>
          <p>
            Getting your son a haircut at Sport Clips is a different experience
            than a kids' salon — in the best way. Here's what parents need to
            know about age limits, pricing, what to expect, and tips for making
            the visit smooth.
          </p>

          <h2>Kids Haircut Price at Sport Clips</h2>
          <p>
            Most Sport Clips locations charge <strong>$15–$20</strong> for a
            boys' haircut for kids 12 and under. This is a flat-rate cut — the
            same precision service as the adult Championship Haircut, just with a
            age-based discount. There's no kids' MVP Experience, but you can
            always upgrade to adult services for older teens.
          </p>

          <h2>Age Requirements</h2>
          <p>
            The standard Sport Clips kids price applies to boys{" "}
            <strong>12 and under</strong> at most locations. Some franchise
            owners extend the discount to age 13 or 14 — call your local store to
            confirm. Boys 13 and up are typically charged the adult price.
          </p>

          <h2>What Happens During a Kids' Cut at Sport Clips</h2>
          <ol>
            <li>
              Check in at the front desk or via online check-in. Let them know
              you're there for a kids' haircut.
            </li>
            <li>
              Your son will be seated at a styling station with a direct view of
              the ESPN screens — most kids find this distracting in a good way.
            </li>
            <li>
              The stylist will ask about the cut style. Bring a reference photo
              for anything specific (fades, taper details, part placement).
            </li>
            <li>
              The cut takes 15–20 minutes. No shampoo is included in the standard
              kids cut, but a basic rinse may be offered.
            </li>
          </ol>

          <h2>Tips for a Smooth Visit with Kids</h2>
          <ul>
            <li>
              <strong>Use online check-in:</strong> Nothing makes a kid more
              impatient than a long lobby wait. Check in before you leave home so
              you arrive just in time.
            </li>
            <li>
              <strong>Bring a photo:</strong> Young stylists may not be familiar
              with every current boys' cut trend. A photo reference eliminates
              miscommunication.
            </li>
            <li>
              <strong>Go mid-week:</strong> Weekday afternoons after school are
              quieter than Saturday mornings. Your son will have more stylist
              attention with fewer distractions.
            </li>
            <li>
              <strong>Stick with the same stylist:</strong> Once you find a
              stylist your son is comfortable with, ask for them by name on return
              visits.
            </li>
          </ul>

          <h2>Sport Clips vs Kids' Salons</h2>
          <p>
            Dedicated kids' salons (like Cookie Cutters or Cartoon Cuts) offer
            car-shaped chairs, tablets, and a louder playful environment. Sport
            Clips is quieter, more mature, and sports-focused — which many boys
            actually prefer by age 6–7. It also tends to be faster and less
            expensive than specialty kids' salons.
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
