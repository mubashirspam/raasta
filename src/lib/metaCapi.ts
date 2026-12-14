// Meta Conversions API (PLAN 3.8): sends the Lead event server-side as well
// as from the browser Pixel. Meta de-duplicates the two using the shared
// event_id, and the server copy survives ad blockers / iOS tracking limits.
//
// Off unless both env vars are set in Vercel:
//   NEXT_PUBLIC_META_PIXEL_ID  (already used by the browser Pixel)
//   META_CAPI_TOKEN            (Events Manager → Settings → Conversions API → Generate access token)
// Optional: META_TEST_EVENT_CODE to see events in Events Manager → Test events.

import { createHash } from "crypto";

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

export async function sendMetaLead(input: {
  eventId?: string;
  email?: string;
  phone?: string; // full number incl. country code
  firstName?: string;
  ip?: string;
  userAgent?: string;
  pageUrl?: string;
  fbp?: string;
  fbc?: string;
}) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) return { skipped: true };

  const email = input.email?.trim().toLowerCase();
  const phone = input.phone?.replace(/\D/g, "");
  const fn = input.firstName?.trim().toLowerCase();

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        ...(input.eventId ? { event_id: input.eventId } : {}),
        ...(input.pageUrl ? { event_source_url: input.pageUrl } : {}),
        user_data: {
          ...(email ? { em: [sha256(email)] } : {}),
          ...(phone ? { ph: [sha256(phone)] } : {}),
          ...(fn ? { fn: [sha256(fn)] } : {}),
          ...(input.ip ? { client_ip_address: input.ip } : {}),
          ...(input.userAgent ? { client_user_agent: input.userAgent } : {}),
          ...(input.fbp ? { fbp: input.fbp } : {}),
          ...(input.fbc ? { fbc: input.fbc } : {}),
        },
      },
    ],
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) },
    );
    if (!res.ok) console.error("Meta CAPI error:", res.status, await res.text());
    return { status: res.status };
  } catch (error) {
    console.error("Meta CAPI failed:", error);
    return { error: true };
  }
}
