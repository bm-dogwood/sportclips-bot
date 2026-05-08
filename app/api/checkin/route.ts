/**
 * app/api/checkin/route.ts
 * ────────────────────────────────────────────────────────────────────────────
 * Booking endpoint. In production, replace the TODO block with a Puppeteer
 * session that posts to Sport Clips' internal check-in endpoint.
 *
 * Capture the real request:
 *   1. Open DevTools → Network → XHR on sportclips.com/check-in
 *   2. Fill in the waitlist form and click "Join"
 *   3. Copy the POST request as fetch (right-click → Copy → Copy as fetch)
 *   4. Replicate that request here with the user's data substituted in
 * ────────────────────────────────────────────────────────────────────────────
 */

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // TODO: replace with real Sport Clips booking proxy
    // const result = await proxySportClipsCheckin(body);

    // Demo response
    return NextResponse.json({
      success: true,
      confirmationId: `SC-${Date.now()}`,
      message: `Check-in confirmed for ${body.name ?? "Guest"} at ${body.slot ?? "next available"}.`,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Check-in failed" },
      { status: 500 }
    );
  }
}
