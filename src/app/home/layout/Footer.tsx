import React from "react";
import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { TrackedLink } from "@/app/components/TrackedLink";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Buy",
    links: [
      { label: "All Properties", href: "/properties" },
      { label: "Affordable Off-Plan", href: "/properties/affordable-off-plan" },
      { label: "Under AED 1 Million", href: "/properties/under-1-million-aed" },
      { label: "Golden Visa Property", href: "/golden-visa-dubai-property" },
      { label: "NRI Investors", href: "/nri-investment-dubai" },
    ],
  },
  {
    title: "Areas",
    links: [
      { label: "Business Bay", href: "/areas/business-bay" },
      { label: "JVC", href: "/areas/jvc" },
      { label: "Dubai Hills Estate", href: "/areas/dubai-hills" },
      { label: "Dubai South", href: "/areas/dubai-south" },
      { label: "Dubailand", href: "/areas/dubai-land" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Buyer Guides", href: "/guides" },
      { label: "Developers", href: "/developers" },
      { label: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
      { label: "DLD Fee Calculator", href: "/tools/dld-fee-calculator" },
      { label: "Rental Yield Calculator", href: "/tools/rental-yield-calculator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Raasta", href: "/why-raasta" },
      { label: "Meet the Team", href: "/team" },
      { label: "Careers", href: "/career" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const SOCIALS = [
  { label: "Instagram", href: SITE.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: SITE.social.linkedin, Icon: Linkedin },
  { label: "Facebook", href: SITE.social.facebook, Icon: Facebook },
  { label: "YouTube", href: SITE.social.youtube, Icon: Youtube },
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
    <path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.32 11.32 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-white to-slate-100 pt-16 font-sans">
      {/* Grid texture + soft glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "linear-gradient(to bottom, transparent, black 25%, black 85%, transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[40vw] w-[40vw] rounded-full bg-emerald-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-[40vw] w-[40vw] rounded-full bg-cyan-200/40 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        {/* ---------- CTA band ---------- */}
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-10 md:px-12 md:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
                Free consultation
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
                Find the right property in Dubai,{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  with honest advice.
                </span>
              </h2>
              <p className="mt-3 text-slate-300">
                Talk to a Raasta consultant in English, Arabic, Hindi, Urdu or Malayalam.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedLink
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                event="click_whatsapp"
                eventProps={{ location: "footer_cta" }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
              >
                <WhatsAppIcon />
                WhatsApp us
              </TrackedLink>
              <TrackedLink
                href={`tel:${SITE.phone}`}
                event="click_call"
                eventProps={{ location: "footer_cta" }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={16} />
                {SITE.phoneDisplay}
              </TrackedLink>
            </div>
          </div>
        </div>

        {/* ---------- Brand + link columns ---------- */}
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo_black.svg" alt="Raasta Realty" className="h-12 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-500">
              A RERA-licensed real estate consultancy in Dubai, helping end-users, investors and NRI
              buyers find off-plan and ready homes they can trust.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700">
                <ShieldCheck size={14} className="text-emerald-600" />
                RERA ORN {SITE.orn}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700">
                <HeartHandshake size={14} className="text-emerald-600" />
                6% of commission to charity
              </span>
            </div>

            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Raasta Realty on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2EA8FF] hover:bg-[#2EA8FF] hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8"
          >
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-500">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="transition-colors hover:text-[#2EA8FF]">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* ---------- Contact cards ---------- */}
        <div className="grid gap-4 md:grid-cols-3">
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur transition hover:border-emerald-300"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <MapPin size={18} />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Visit our office</span>
              <span className="mt-1 block leading-relaxed text-slate-500">
                Office 103, 1st Floor, Rasis Business Center, Al Barsha 1, Dubai
              </span>
              <span className="mt-2 inline-flex items-center gap-1 font-semibold text-[#2EA8FF]">
                Get directions <ArrowUpRight size={14} />
              </span>
            </span>
          </a>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Phone size={18} />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Call us</span>
              <TrackedLink
                href={`tel:${SITE.phone}`}
                event="click_call"
                eventProps={{ location: "footer_mobile" }}
                className="mt-1 block text-slate-500 hover:text-[#2EA8FF]"
              >
                Mobile / WhatsApp: <span className="whitespace-nowrap">{SITE.phoneDisplay}</span>
              </TrackedLink>
              <TrackedLink
                href={`tel:${SITE.landline}`}
                event="click_call"
                eventProps={{ location: "footer_landline" }}
                className="mt-1 block text-slate-500 hover:text-[#2EA8FF]"
              >
                Office: <span className="whitespace-nowrap">{SITE.landlineDisplay}</span>
              </TrackedLink>
            </span>
          </div>

          <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Mail size={18} />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-slate-900">Email us</span>
              <a href={`mailto:${SITE.email}`} className="mt-1 block text-slate-500 hover:text-[#2EA8FF]">
                {SITE.email}
              </a>
              <a href={`mailto:${SITE.careersEmail}`} className="mt-1 block text-slate-500 hover:text-[#2EA8FF]">
                Careers: {SITE.careersEmail}
              </a>
            </span>
          </div>
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-6 text-xs font-medium text-slate-400 md:flex-row">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {SITE.legalName} · RERA ORN {SITE.orn}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 whitespace-nowrap">
            <Link href="/privacy" className="transition-colors hover:text-[#2EA8FF]">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#2EA8FF]">Terms of Service</Link>
            <Link href="/rera" className="transition-colors hover:text-[#2EA8FF]">RERA Compliance</Link>
          </div>
        </div>
      </div>

      {/* ---------- Brand marquee ---------- */}
      <div className="relative -mb-6 overflow-hidden border-t border-slate-200/60 md:-mb-12" aria-hidden="true">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 bg-clip-text px-12 text-8xl font-bold tracking-tighter text-transparent md:text-[9rem] lg:text-[14rem]"
            >
              Raasta Realty
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
