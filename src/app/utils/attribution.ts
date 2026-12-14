// Lead attribution: remembers where a visitor came from (UTM tags, ad click
// IDs, referrer, landing page) so every form submission can be credited to
// the right channel / campaign — Google Ads, Meta Ads, TikTok, organic, AI
// assistants, etc.
//
// first-touch = the very first visit (kept 90 days)
// last-touch  = the most recent visit that carried campaign info

import { trackEvent } from "./analytics";

const KEY_FIRST = "rr_attr_first";
const KEY_LAST = "rr_attr_last";
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

const PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "ttclid",
  "msclkid",
  "li_fat_id",
] as const;

// Referrers we classify as AI assistants (GEO traffic)
const AI_REFERRERS: Record<string, string> = {
  "chatgpt.com": "chatgpt",
  "chat.openai.com": "chatgpt",
  "perplexity.ai": "perplexity",
  "claude.ai": "claude",
  "gemini.google.com": "gemini",
  "copilot.microsoft.com": "copilot",
  "meta.ai": "meta_ai",
  "you.com": "you",
  "deepseek.com": "deepseek",
};

export type Touch = Partial<Record<(typeof PARAMS)[number], string>> & {
  referrer?: string;
  landingPage?: string;
  channel?: string;
  timestamp?: string;
};

export type Attribution = {
  firstTouch?: Touch;
  lastTouch?: Touch;
  pageUrl?: string;
};

function read(key: string): Touch | undefined {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return undefined;
    const t = JSON.parse(raw) as Touch;
    if (t.timestamp && Date.now() - Date.parse(t.timestamp) > TTL_MS) {
      localStorage.removeItem(key);
      return undefined;
    }
    return t;
  } catch {
    return undefined;
  }
}

function write(key: string, t: Touch) {
  try {
    localStorage.setItem(key, JSON.stringify(t));
  } catch {
    /* storage blocked — ignore */
  }
}

function classify(t: Touch): string {
  if (t.gclid || t.gbraid || t.wbraid) return "google_ads";
  if (t.fbclid && t.utm_medium?.match(/cpc|paid|ads/i)) return "meta_ads";
  if (t.ttclid) return "tiktok_ads";
  if (t.msclkid) return "microsoft_ads";
  if (t.utm_source) return `${t.utm_source}${t.utm_medium ? `/${t.utm_medium}` : ""}`;
  if (t.fbclid) return "facebook";
  if (!t.referrer) return "direct";
  try {
    const host = new URL(t.referrer).hostname.replace(/^www\./, "");
    for (const [domain, name] of Object.entries(AI_REFERRERS)) {
      if (host === domain || host.endsWith(`.${domain}`)) return `ai/${name}`;
    }
    if (/google\.|bing\.|duckduckgo\.|yahoo\.|yandex\./.test(host)) return "organic_search";
    if (/facebook\.|instagram\.|linkedin\.|tiktok\.|t\.co|x\.com|youtube\./.test(host))
      return "social";
    return `referral/${host}`;
  } catch {
    return "referral";
  }
}

/** Call on every page view (client only). */
export function captureAttribution() {
  if (typeof window === "undefined") return;

  const qs = new URLSearchParams(window.location.search);
  const touch: Touch = {};
  for (const p of PARAMS) {
    const v = qs.get(p);
    if (v) touch[p] = v.slice(0, 200);
  }

  const ref = document.referrer;
  const external = ref && !ref.startsWith(window.location.origin);
  if (external) touch.referrer = ref.slice(0, 300);

  const hasCampaignInfo = Object.keys(touch).length > 0;
  if (!hasCampaignInfo && read(KEY_FIRST)) return; // internal navigation

  touch.landingPage = window.location.pathname + window.location.search;
  touch.timestamp = new Date().toISOString();
  touch.channel = classify(touch);

  if (!read(KEY_FIRST)) write(KEY_FIRST, touch);
  if (hasCampaignInfo || !read(KEY_LAST)) write(KEY_LAST, touch);

  // GEO: name AI-assistant visits so they show up as their own event in
  // GA4 (mark "ai_referral" as a key event) and PostHog.
  // Delayed so gtag / GTM (loaded afterInteractive) are ready to receive it.
  if (touch.channel?.startsWith("ai/")) {
    const props = { assistant: touch.channel.slice(3), landing_page: touch.landingPage };
    window.setTimeout(() => trackEvent("ai_referral", props), 2500);
  }
}

/** Attach to form submissions. */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return {
    firstTouch: read(KEY_FIRST),
    lastTouch: read(KEY_LAST),
    pageUrl: window.location.href.slice(0, 500),
  };
}
