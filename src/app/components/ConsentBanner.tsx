"use client";

// Cookie consent + Google Consent Mode v2.
// The default consent state is set in layout.tsx (denied for EEA/UK/CH,
// granted elsewhere); this banner records the visitor's choice and updates
// Google, Meta, TikTok and PostHog accordingly.

import { useEffect, useState } from "react";
import posthog from "posthog-js";

const KEY = "rr_consent";

type Choice = "granted" | "denied";

export function applyConsent(choice: Choice) {
  const v = choice;
  try {
    window.gtag?.("consent", "update", {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });
  } catch {}
  try {
    window.fbq?.("consent", choice === "granted" ? "grant" : "revoke");
  } catch {}
  try {
    const ttq = window.ttq as unknown as Record<string, () => void> | undefined;
    if (choice === "granted") ttq?.grantConsent?.();
    else ttq?.revokeConsent?.();
  } catch {}
  try {
    if (choice === "granted") posthog.opt_in_capturing();
    else posthog.opt_out_capturing();
  } catch {}
}

export function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      // storage blocked: don't nag on every page
    }
  }, []);

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {}
    applyConsent(choice);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-[9999] rounded-2xl border border-slate-200 bg-white/95 backdrop-blur p-4 shadow-xl text-sm text-slate-600"
    >
      <p className="mb-3">
        We use cookies to measure traffic and improve our ads. See our{" "}
        <a href="/privacy" className="text-emerald-600 underline">
          privacy policy
        </a>
        .
      </p>
      <div className="flex gap-2 justify-end">
        <button
          onClick={() => choose("denied")}
          className="px-4 py-2 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-50"
        >
          Reject
        </button>
        <button
          onClick={() => choose("granted")}
          className="px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-700"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
