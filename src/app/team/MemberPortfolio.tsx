// Personal portfolio layout for founding-team members: photo first, short
// intro, a few projects, enquiry form, then the Raasta footer. Server component.

import Link from "next/link";
import { SITE, SITE_URL } from "@/lib/site";
import { TrackedLink } from "../components/TrackedLink";
import { ContactForm } from "../home/forms/ContactForm";
import { Footer } from "../home/layout/Footer";
import { TeamMember, imageOf, personJsonLd, whatsappLink } from "./team";

export type SocialProfile = { name: "Instagram" | "LinkedIn" | "Facebook" | "Website"; url: string; handle?: string };

export type PortfolioProperty = {
  _id: string;
  title: string;
  slug?: { current?: string };
  price?: number;
  location?: string;
  mainImage?: { asset?: { url?: string } };
};

const HELPS_WITH = ["Off-plan investments", "Ready homes", "Golden Visa property", "NRI & overseas buyers"];

/** "Muhammed Navas Nazar" -> "Navas Nazar"; other names unchanged. */
export const shortName = (name: string) => {
  const n = name.trim().replace(/\s+/g, " ");
  const rest = n.replace(/^muh?ammed\s+/i, "");
  return rest.split(" ").length >= 2 ? rest : n;
};

/** Social links from the CMS entry (skips the old raastarealty.homes links). */
export function socialsFromCms(m: TeamMember): SocialProfile[] {
  const urls = [m.linkedinUrl, m.socialLink].filter(
    (u, i, a): u is string => Boolean(u) && a.indexOf(u) === i && !String(u).includes("raastarealty.homes")
  );
  return urls.map((url) => ({
    url,
    name: /instagram\.com/i.test(url)
      ? "Instagram"
      : /linkedin\.com/i.test(url)
        ? "LinkedIn"
        : /facebook\.com|fb\.com/i.test(url)
          ? "Facebook"
          : "Website",
  }));
}

function SocialIcon({ name }: { name: SocialProfile["name"] }) {
  if (name === "Instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "LinkedIn")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" />
      </svg>
    );
  if (name === "Facebook")
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
    </svg>
  );
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
    <path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.32 11.32 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export function MemberPortfolio({
  member: m,
  displayName,
  firstName,
  path,
  socials,
  properties,
  photo,
  shareImage,
}: {
  member: TeamMember;
  displayName: string;
  firstName: string;
  path: string;
  socials: SocialProfile[];
  properties: PortfolioProperty[];
  /** Local transparent cut-out (e.g. /team/x.webp) to use instead of the CMS photo. */
  photo?: string;
  /** Image for link previews and schema (defaults to the photo). */
  shareImage?: string;
}) {
  const role = m.role || "Team Leader";
  const img = photo || imageOf(m, 1200);
  const url = `${SITE_URL}${path}`;
  const isFounder = /founder|ceo/i.test(role);
  const bio = m.bio
    ? m.bio.split(/\n\s*\n/)[0]
    : isFounder
      ? `${displayName} is the ${role} of ${SITE.name}, based in Al Barsha, Dubai. ${firstName} leads the team that helps end-users, investors and overseas buyers find off-plan and ready property across Dubai and Sharjah.`
      : `${displayName} is a ${role} and part of the founding team at ${SITE.name} in Al Barsha, Dubai, helping end-users, investors and overseas buyers find off-plan and ready property across Dubai and Sharjah.`;
  const tags = m.specializations?.length ? m.specializations : HELPS_WITH;
  const facts = [
    ...(m.languages?.length ? [{ label: "Languages", value: m.languages.join(", ") }] : []),
    ...(m.areasServed?.length ? [{ label: "Areas", value: m.areasServed.join(", ") }] : []),
    ...(m.reraBrn ? [{ label: "RERA BRN", value: m.reraBrn }] : []),
    ...(m.yearsExperience ? [{ label: "Experience", value: `${m.yearsExperience}+ years` }] : []),
  ];
  const cards = properties.filter((p) => p.slug?.current && p.mainImage?.asset?.url).slice(0, 3);
  // Big background word: shrink for longer first names so it always fits.
  const bgWord = firstName.toUpperCase();
  const bgSize = `${Math.min(21, 125 / Math.max(bgWord.length, 1)).toFixed(1)}vw`;

  const base = personJsonLd(m);
  const person = {
    ...base,
    ...(displayName !== m.name.trim() ? { alternateName: displayName } : {}),
    url,
    "@id": `${url}#person`,
    ...(shareImage || photo ? { image: `${SITE_URL}${shareImage || photo}` } : {}),
    ...(socials.length || base.sameAs
      ? { sameAs: [...new Set([...(base.sameAs ?? []), ...socials.map((s) => s.url)])] }
      : {}),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${url}#page`, url, name: `${displayName}, ${role}`, mainEntity: person },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
          { "@type": "ListItem", position: 3, name: displayName, item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Top bar */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <span className="text-sm font-black uppercase tracking-[0.2em] text-slate-900">{displayName}</span>
          <Link href="/" aria-label="Raasta Realty home" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="hidden sm:inline">with</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo_black.svg" alt="Raasta Realty" className="h-8 w-auto" />
          </Link>
        </div>
      </header>

      <main>
        {/* Photo */}
        <section className="relative flex min-h-[min(88svh,860px)] items-end justify-center overflow-hidden bg-gradient-to-b from-emerald-50 via-[#f4faf8] to-white pt-24">
          <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200/60 blur-[100px]" />
          <div
            aria-hidden="true"
            style={{ fontSize: bgSize }}
            className="pointer-events-none absolute inset-x-0 top-[18%] select-none whitespace-nowrap text-center font-black uppercase leading-none tracking-tighter text-slate-900/[0.06] md:top-[14%]"
          >
            {bgWord}
          </div>
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={img}
              alt={`${displayName}, ${role} at Raasta Realty, Dubai`}
              fetchPriority="high"
              className="relative z-10 h-[min(64svh,560px)] w-auto object-contain object-bottom drop-shadow-[0_30px_40px_rgba(15,23,42,0.18)] md:h-[min(74svh,680px)]"
            />
          ) : (
            <div className="relative z-10 mb-20 flex h-48 w-48 items-center justify-center rounded-full bg-emerald-500 text-7xl font-black text-white">
              {firstName.charAt(0)}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* Intro */}
        <section className="relative z-20 -mt-6 px-5 pb-16 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">
              {role} · {SITE.name}
            </p>
            <h1 className="mt-3 text-5xl font-black tracking-tight text-slate-900 md:text-6xl">{displayName}</h1>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate-600">{bio}</p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <TrackedLink
                href={whatsappLink(m)}
                target="_blank"
                rel="noopener noreferrer"
                event="click_whatsapp"
                eventProps={{ location: "profile_hero", agent: displayName }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-600"
              >
                <WhatsAppIcon />
                WhatsApp {firstName}
              </TrackedLink>
              <TrackedLink
                href={`tel:${(m.phone || SITE.phone).replace(/[^\d+]/g, "")}`}
                event="click_call"
                eventProps={{ location: "profile_hero", agent: displayName }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-emerald-500"
              >
                <PhoneIcon />
                Call
              </TrackedLink>
            </div>

            {socials.length > 0 && (
              <div className="mt-6 flex justify-center gap-2">
                {socials.map((s) => (
                  <TrackedLink
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    event="click_agent_social"
                    eventProps={{ agent: displayName, network: s.name.toLowerCase() }}
                    aria-label={`${displayName} on ${s.name}`}
                    title={s.handle ? `${s.name}: ${s.handle}` : s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    <SocialIcon name={s.name} />
                  </TrackedLink>
                ))}
              </div>
            )}
          </div>

          <div className="mx-auto mt-12 max-w-3xl border-t border-slate-200 pt-8">
            <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">I help with</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {tags.map((t) => (
                <span key={t} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                  {t}
                </span>
              ))}
            </div>
            {facts.length > 0 && (
              <dl className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4 text-center">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">{f.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-800">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* Projects */}
        {cards.length > 0 && (
          <section className="bg-slate-50 px-5 py-16 md:px-8">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8 flex items-end justify-between gap-4">
                <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">Ask me about</h2>
                <Link href="/properties" className="text-sm font-bold text-emerald-700 hover:underline">
                  All properties →
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-3">
                {cards.map((p) => (
                  <Link
                    key={p._id}
                    href={`/properties/${p.slug!.current}`}
                    className="group overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200 transition hover:ring-emerald-400"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${p.mainImage!.asset!.url}?w=700&auto=format`}
                        alt={`${p.title}, ${p.location || "Dubai"}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-extrabold text-slate-900">{p.title}</h3>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {p.location}
                        {p.price ? ` · From AED ${p.price.toLocaleString("en-US")}` : ""}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="enquire" className="scroll-mt-8 px-5 py-16 md:px-8">
          <div className="mx-auto max-w-xl">
            <h2 className="text-center text-2xl font-black tracking-tight text-slate-900 md:text-3xl">Let&apos;s talk</h2>
            <p className="mt-2 text-center text-slate-600">
              Tell me what you&apos;re looking for and your budget. I&apos;ll get back to you with options that fit.
            </p>
            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-8">
              <ContactForm variant="light" />
            </div>
            <p className="mt-8 text-center text-sm">
              <Link href="/team" className="font-semibold text-slate-500 hover:text-emerald-700">
                ← Meet the Raasta team
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
