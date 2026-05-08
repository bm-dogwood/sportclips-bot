// app/sport-clips-hours/page.tsx
// Hidden SEO page — Target: "sport clips hours", "what time does sport clips close"

import type { Metadata } from "next";
import { buildMetadata } from "@/lib/generate-metadata";
import { faqSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({ pageKey: "sport-clips-hours" });

const TYPICAL_HOURS = [
  { day: "Monday", open: "9:00 AM", close: "9:00 PM" },
  { day: "Tuesday", open: "9:00 AM", close: "9:00 PM" },
  { day: "Wednesday", open: "9:00 AM", close: "9:00 PM" },
  { day: "Thursday", open: "9:00 AM", close: "9:00 PM" },
  { day: "Friday", open: "9:00 AM", close: "9:00 PM" },
  { day: "Saturday", open: "9:00 AM", close: "6:00 PM" },
  { day: "Sunday", open: "11:00 AM", close: "5:00 PM" },
];

const FAQS = [
  {
    question: "What are Sport Clips hours on Sunday?",
    answer:
      "Most Sport Clips locations open at 11:00 AM and close at 5:00 PM on Sundays. Hours vary by franchise, so check your specific location using the store locator.",
  },
  {
    question: "Is Sport Clips open on Christmas Day?",
    answer:
      "Most Sport Clips locations are closed on Christmas Day (December 25). Many also close early on Christmas Eve. Always call ahead or check online before visiting on major holidays.",
  },
  {
    question: "Is Sport Clips open on Thanksgiving?",
    answer:
      "Hours on Thanksgiving vary by location. Some franchises close entirely; others operate reduced hours (typically 10 AM–3 PM). Check your specific location's hours before going.",
  },
  {
    question: "What time does Sport Clips open in the morning?",
    answer:
      "Most Sport Clips locations open at 9:00 AM Monday through Saturday. On Sundays, most open at 11:00 AM. A small number of locations open as early as 8:00 AM on weekdays.",
  },
  {
    question: "How do I find the exact hours for my nearest Sport Clips?",
    answer:
      "Use our store locator to find your nearest Sport Clips location. Each listing shows live hours and updates for holidays and special closures.",
  },
];

export default function SportClipsHours() {
  const lbSchema = localBusinessSchema({
    openingHoursSpecification: TYPICAL_HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([lbSchema, faqSchema(FAQS)]),
        }}
      />
      <main>
        <article>
          <h1>Sport Clips Hours — Opening & Closing Times by Day</h1>
          <p>
            Sport Clips store hours vary by franchise and location, but most
            locations follow a consistent weekly schedule. Below are typical hours
            plus guidance on holiday closures and how to verify your local store's
            exact times.
          </p>

          <h2>Typical Sport Clips Hours (Most Locations)</h2>
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Open</th>
                <th>Close</th>
              </tr>
            </thead>
            <tbody>
              {TYPICAL_HOURS.map((h) => (
                <tr key={h.day}>
                  <td>
                    <strong>{h.day}</strong>
                  </td>
                  <td>{h.open}</td>
                  <td>{h.close}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <em>
              These are typical hours. Individual franchises may open earlier,
              close later, or keep reduced hours. Always verify via our{" "}
              <a href="/sport-clips-near-me">store locator</a>.
            </em>
          </p>

          <h2>Sport Clips Sunday Hours</h2>
          <p>
            Sunday hours are where Sport Clips most commonly diverges from its
            weekday schedule. Most locations open at <strong>11:00 AM</strong>{" "}
            and close by <strong>5:00 PM</strong> on Sundays — two hours later
            to open and four hours earlier to close compared to weekdays. If
            you're planning a Sunday visit, arrive by 3:30 PM to avoid being
            turned away before the last appointment.
          </p>

          <h2>Sport Clips Holiday Hours</h2>
          <p>
            Sport Clips is a franchise chain, so holiday schedules are set by
            individual owners. Here's what to expect around major holidays:
          </p>
          <ul>
            <li>
              <strong>New Year's Day:</strong> Most locations open late (noon) or
              keep reduced hours.
            </li>
            <li>
              <strong>Memorial Day / Labor Day:</strong> Many open on regular or
              slightly reduced hours. Expect higher demand.
            </li>
            <li>
              <strong>Independence Day (July 4):</strong> Mixed — some open, some
              close early.
            </li>
            <li>
              <strong>Thanksgiving:</strong> Most close or operate 10 AM–3 PM.
            </li>
            <li>
              <strong>Christmas Eve:</strong> Most close by 3–5 PM.
            </li>
            <li>
              <strong>Christmas Day:</strong> Closed at virtually all locations.
            </li>
          </ul>

          <h2>How to Check Your Location's Live Hours</h2>
          <ol>
            <li>
              Use our <a href="/sport-clips-near-me">Sport Clips near me</a> tool
              to find your closest store.
            </li>
            <li>
              Each listing shows real-time hours pulled from the location's
              Google Business Profile.
            </li>
            <li>
              The Sport Clips app also shows hours and estimated wait times for
              each location.
            </li>
          </ol>

          <h2>Best Times to Visit Sport Clips</h2>
          <p>
            Wait times fluctuate significantly by day and time. Based on typical
            patterns:
          </p>
          <ul>
            <li>
              <strong>Lowest wait:</strong> Tuesday–Thursday, 10 AM–12 PM or 2–4
              PM. Rarely more than 10–15 minutes.
            </li>
            <li>
              <strong>Moderate wait:</strong> Monday and Friday afternoons.
              15–25 minutes typical.
            </li>
            <li>
              <strong>Longest wait:</strong> Saturday 10 AM–2 PM and any evening
              after 6 PM on weekdays. Expect 30–60 minutes without online
              check-in.
            </li>
          </ul>
          <p>
            Use <a href="/check-in">online check-in</a> to hold your spot
            before you arrive, especially on weekends.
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
