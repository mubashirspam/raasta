import { writeClient } from "@/sanity/lib/client";

interface ContactFormData {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  purpose: "investment" | "career";
  budgetRange: string;
  source: "contact_form" | "contact_modal" | "landing_page" | "guide_page";
}

interface ConsultationFormData {
  name: string;
  phone: string;
  email: string;
  preferredTime: string;
}

interface SubmissionMetadata {
  ipAddress?: string;
  userAgent?: string;
  attribution?: unknown;
}

const TOUCH_FIELDS = [
  "channel",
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
  "referrer",
  "landingPage",
  "timestamp",
] as const;

// Whitelist + length-limit client-supplied attribution before storing it.
function cleanTouch(t: unknown) {
  if (!t || typeof t !== "object") return undefined;
  const out: Record<string, string> = {};
  for (const f of TOUCH_FIELDS) {
    const v = (t as Record<string, unknown>)[f];
    if (typeof v === "string" && v) out[f] = v.slice(0, 300);
  }
  return Object.keys(out).length ? out : undefined;
}

export function cleanAttribution(a: unknown) {
  if (!a || typeof a !== "object") return undefined;
  const obj = a as Record<string, unknown>;
  const firstTouch = cleanTouch(obj.firstTouch);
  const lastTouch = cleanTouch(obj.lastTouch);
  const pageUrl =
    typeof obj.pageUrl === "string" ? obj.pageUrl.slice(0, 500) : undefined;
  if (!firstTouch && !lastTouch && !pageUrl) return undefined;
  return {
    ...(firstTouch && { firstTouch }),
    ...(lastTouch && { lastTouch }),
    ...(pageUrl && { pageUrl }),
  };
}

export async function createContactSubmission(
  data: ContactFormData,
  metadata?: SubmissionMetadata,
) {
  try {
    const submission = {
      _type: "contactSubmission",
      fullName: data.fullName,
      email: data.email,
      countryCode: data.countryCode,
      phone: data.phone,
      purpose: data.purpose,
      budgetRange: data.budgetRange,
      source: data.source,
      status: "new",
      submittedAt: new Date().toISOString(),
      ...(metadata?.ipAddress && { ipAddress: metadata.ipAddress }),
      ...(metadata?.userAgent && { userAgent: metadata.userAgent }),
      ...(cleanAttribution(metadata?.attribution) && {
        attribution: cleanAttribution(metadata?.attribution),
      }),
    };

    const result = await writeClient.create(submission);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating contact submission:", error);
    return { success: false, error: "Failed to submit form" };
  }
}

export async function createConsultationSubmission(
  data: ConsultationFormData,
  metadata?: SubmissionMetadata,
) {
  try {
    const submission = {
      _type: "consultationSubmission",
      name: data.name,
      phone: data.phone,
      email: data.email,
      preferredTime: data.preferredTime,
      status: "new",
      submittedAt: new Date().toISOString(),
      ...(metadata?.ipAddress && { ipAddress: metadata.ipAddress }),
      ...(metadata?.userAgent && { userAgent: metadata.userAgent }),
    };

    const result = await writeClient.create(submission);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating consultation submission:", error);
    return { success: false, error: "Failed to submit form" };
  }
}

// Keep old function for backward compatibility
export const createOfferSubmission = createConsultationSubmission;

// Export types
export type { ContactFormData, ConsultationFormData, SubmissionMetadata };
