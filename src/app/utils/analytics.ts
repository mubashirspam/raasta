// Centralized analytics helper.
// One trackEvent() call fans out to:
//   PostHog · GA4 · Google Ads conversions · Meta Pixel · TikTok Pixel
// Each destination is skipped silently if it isn't loaded / configured.
//
// PostHog autocapture already records every click/pageview automatically;
// use trackEvent() for the key conversions you want named & easy to find
// (WhatsApp, Call, Email, Map directions, form submits, etc.).

import posthog from "posthog-js";

type EventProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    // gtag is injected by @next/third-parties GoogleAnalytics / Google Ads tag
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (...args: unknown[]) => void; page?: () => void };
    dataLayer?: unknown[];
  }
}

const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

// Google Ads conversion labels (Google Ads → Goals → Conversions → tag setup).
// Only events listed here with a label are sent as Ads conversions.
const GOOGLE_ADS_LABELS: Record<string, string | undefined> = {
  submit_contact_form: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  submit_offer_form: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  click_whatsapp: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL,
  click_call: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
  click_book_call: process.env.NEXT_PUBLIC_GOOGLE_ADS_BOOKING_LABEL,
};

// Our event names → Meta / TikTok standard events (used for ad optimisation).
const META_EVENTS: Record<string, string> = {
  submit_contact_form: "Lead",
  submit_offer_form: "Lead",
  click_whatsapp: "Contact",
  click_call: "Contact",
  click_contact: "Contact",
  click_book_call: "Schedule",
  click_agent_connect: "Contact",
  submit_career_application: "SubmitApplication",
  view_property: "ViewContent",
};

const TIKTOK_EVENTS: Record<string, string> = {
  submit_contact_form: "SubmitForm",
  submit_offer_form: "SubmitForm",
  click_whatsapp: "Contact",
  click_call: "Contact",
  click_contact: "Contact",
  click_book_call: "Contact",
  click_agent_connect: "Contact",
  view_property: "ViewContent",
};

// GA4 recommended event for leads (shows up as a key event in GA4 / imports to Ads)
const GA4_ALIASES: Record<string, string> = {
  submit_contact_form: "generate_lead",
  submit_offer_form: "generate_lead",
};

/**
 * Google Ads Enhanced Conversions: pass the lead's
 * email / phone right before firing a lead event. gtag hashes the values
 * (SHA-256) in the browser before sending; nothing is sent in plain text.
 */
export function setLeadUserData(user: { email?: string; phone?: string }) {
  if (typeof window === "undefined") return;
  const email = user.email?.trim().toLowerCase();
  const phone = user.phone?.replace(/[^\d+]/g, "");
  try {
    window.gtag?.("set", "user_data", {
      ...(email ? { email } : {}),
      ...(phone ? { phone_number: phone } : {}),
    });
  } catch {
    /* ignore */
  }
}

/**
 * Track a named conversion/interaction event.
 * @param event  short snake_case name, e.g. "click_whatsapp"
 * @param props  optional extra data, e.g. { location: "hero" }
 */
export function trackEvent(
  event: string,
  props: EventProps = {},
  opts: { eventId?: string } = {},
) {
  if (typeof window === "undefined") return;

  // PostHog
  try {
    posthog.capture(event, props);
  } catch {
    // PostHog not initialized (e.g. key missing) — ignore silently
  }

  // GA4 (+ recommended alias for leads)
  try {
    window.gtag?.("event", event, props);
    const alias = GA4_ALIASES[event];
    if (alias) window.gtag?.("event", alias, props);
  } catch {
    // gtag not loaded — ignore silently
  }

  // GTM dataLayer (lets marketers wire extra tags without code changes)
  try {
    window.dataLayer?.push({ event, ...props });
  } catch {
    /* ignore */
  }

  // Google Ads conversion
  const label = GOOGLE_ADS_LABELS[event];
  if (GOOGLE_ADS_ID && label) {
    try {
      window.gtag?.("event", "conversion", {
        send_to: `${GOOGLE_ADS_ID}/${label}`,
      });
    } catch {
      /* ignore */
    }
  }

  // Meta Pixel
  try {
    const metaEvent = META_EVENTS[event];
    // eventID lets Meta de-duplicate this with the server-side CAPI event
    const meta = opts.eventId ? { eventID: opts.eventId } : undefined;
    if (metaEvent) window.fbq?.("track", metaEvent, props, meta);
    else window.fbq?.("trackCustom", event, props, meta);
  } catch {
    /* ignore */
  }

  // TikTok Pixel
  try {
    const ttEvent = TIKTOK_EVENTS[event];
    if (ttEvent) window.ttq?.track?.(ttEvent, props);
  } catch {
    /* ignore */
  }
}
