// Paid-ads landing pages (PLAN 3.11): /lp/golden-visa, /lp/off-plan, /lp/nri
// - noindex (ads only; the SEO versions live at the guide URLs)
// - no navbar / footer links to leak clicks: one form + WhatsApp
// - leads are saved with source "landing_page"; UTM / gclid come from attribution

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";
import { TrackedLink } from "@/app/components/TrackedLink";
import { ContactForm } from "@/app/home/forms/ContactForm";

type LP = {
  title: string;
  h1: string;
  accent: string;
  sub: string;
  points: string[];
  faqs: { q: string; a: string }[];
  whatsappText: string;
  defaultBudget: string;
};

const PAGES: Record<string, LP> = {
  "golden-visa": {
    title: "Golden Visa Property in Dubai",
    h1: "Own Dubai property,",
    accent: "get a 10-year Golden Visa",
    sub: "Projects from AED 2 million that qualify for the UAE Golden Visa, with payment plans and full visa guidance.",
    points: [
      "Shortlist of Golden Visa-eligible projects sent to you",
      "Off-plan and mortgaged property can qualify",
      "Help from booking to visa paperwork",
    ],
    faqs: [
      { q: "What is the minimum investment?", a: "Property worth at least AED 2 million, in one unit or several." },
      { q: "Can my family get visas too?", a: "Yes, you can sponsor your spouse and children." },
    ],
    whatsappText: "Hi, I saw your ad. I'd like Golden Visa property options.",
    defaultBudget: "2M - 5M",
  },
  "off-plan": {
    title: "Off-Plan Projects in Dubai",
    h1: "New off-plan launches",
    accent: "in Dubai",
    sub: "Projects from Emaar, DAMAC, Danube and more, with 10–20% down payments and easy instalments.",
    points: [
      "Latest launches and floor plans sent to you",
      "Payment plans compared side by side",
      "Honest advice on rental yield and resale",
    ],
    faqs: [
      { q: "How much do I pay upfront?", a: "Many projects need 10–20% at booking, with the rest spread over construction." },
      { q: "Can I buy from abroad?", a: "Yes, the whole process can be done remotely with digital signing." },
    ],
    whatsappText: "Hi, I saw your ad. Please send me off-plan project options.",
    defaultBudget: "700K - 1M",
  },
  nri: {
    title: "Dubai Property for Indian Buyers",
    h1: "Buy Dubai property",
    accent: "from India",
    sub: "Freehold homes for NRIs and Indian investors, with guidance on LRS remittance, payment plans and remote buying.",
    points: [
      "Agents who speak Hindi, Malayalam, Urdu and English",
      "Remote viewings and digital signing",
      "Step-by-step help with remittance and paperwork",
    ],
    faqs: [
      { q: "Can Indians buy property in Dubai?", a: "Yes, with full freehold ownership in designated areas." },
      { q: "How do I send the money?", a: "Resident Indians usually use the RBI's Liberalised Remittance Scheme. We explain each step." },
    ],
    whatsappText: "Hi, I saw your ad. I'm in India and want to buy in Dubai.",
    defaultBudget: "700K - 1M",
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PAGES[(await params).slug];
  return {
    title: { absolute: `${p?.title ?? "Raasta Realty"} | Raasta Realty` },
    description: p?.sub,
    robots: { index: false, follow: false },
  };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PAGES[slug];
  if (!p) notFound();
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent(p.whatsappText)}`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" aria-label={SITE.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo_black.svg" alt={SITE.name} className="h-9 w-auto" />
          </Link>
          <TrackedLink
            href={`tel:${SITE.phone}`}
            event="click_call"
            eventProps={{ location: `lp_${slug}` }}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800"
          >
            {SITE.phoneDisplay}
          </TrackedLink>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
            {p.h1}{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              {p.accent}
            </span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{p.sub}</p>
          <ul className="mt-8 space-y-3">
            {p.points.map((x) => (
              <li key={x} className="flex gap-3 font-semibold text-slate-800">
                <span className="text-emerald-600" aria-hidden="true">✓</span>
                {x}
              </li>
            ))}
          </ul>
          <TrackedLink
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            event="click_whatsapp"
            eventProps={{ location: `lp_${slug}` }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold text-white hover:brightness-105"
          >
            Chat on WhatsApp
          </TrackedLink>
          <div className="mt-10 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
            <span className="rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">RERA ORN {SITE.orn}</span>
            <span className="rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">6% of commission to charity</span>
            <span className="rounded-full bg-white px-3 py-2 ring-1 ring-slate-200">Al Barsha, Dubai</span>
          </div>
          <dl className="mt-10 space-y-4">
            {p.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-bold text-slate-900">{f.q}</dt>
                <dd className="mt-1 text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-3xl bg-slate-900 p-6 md:p-8 lg:sticky lg:top-8 lg:self-start">
          <h2 className="text-2xl font-black text-white">Get the project list</h2>
          <p className="mt-2 text-sm text-slate-300">A Raasta consultant replies within one working day.</p>
          <div className="mt-6">
            <ContactForm variant="dark" source="landing_page" defaultBudget={p.defaultBudget} />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        {SITE.legalName} · RERA ORN {SITE.orn} ·{" "}
        <Link href="/privacy" className="underline">Privacy</Link>
      </footer>
    </div>
  );
}
