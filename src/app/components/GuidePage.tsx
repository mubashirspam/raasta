// Server-rendered template for the SEO / AEO hub pages in data/guides.ts.
// Direct answer first, question headings, tables, live listings, FAQ,
// enquiry form, and Article + FAQPage + BreadcrumbList schema.

import type { Metadata } from "next";
import Link from "next/link";
import { getProperties } from "@/sanity/lib";
import { SITE, SITE_URL } from "@/lib/site";
import type { Guide, GuideProperty } from "../data/guides";
import { PageShell } from "./PageShell";
import { TrackedLink } from "./TrackedLink";
import { ContactForm } from "../home/forms/ContactForm";

const accent = "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent";

export function guideMetadata(g: Guide): Metadata {
  const url = `${SITE_URL}${g.path}`;
  return {
    title: { absolute: g.metaTitle },
    description: g.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: g.metaTitle, description: g.metaDescription },
  };
}

const aed = (n?: number) => (n ? `AED ${n.toLocaleString("en-US")}` : "Price on request");
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export async function GuidePage({ guide: g }: { guide: Guide }) {
  const all = ((await getProperties()) || []) as GuideProperty[];
  const properties = all.filter((p) => p.slug?.current && g.matches(p)).slice(0, 6);
  const url = `${SITE_URL}${g.path}`;
  const wa = `${SITE.whatsapp}?text=${encodeURIComponent(g.whatsappText)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: g.metaTitle,
        dateModified: g.updated,
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".guide-answer", "h1"] },
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: `${g.h1} ${g.h1Accent}`,
        description: g.metaDescription,
        url,
        dateModified: g.updated,
        inLanguage: "en",
        author: { "@type": "Organization", name: SITE.name, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.logo } },
        mainEntityOfPage: url,
        abstract: g.answer,
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: g.breadcrumb.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.label,
          item: b.href ? `${SITE_URL}${b.href === "/" ? "" : b.href}` : url,
        })),
      },
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* HERO + direct answer */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white px-6 pb-16 pt-28 md:pt-32">
        <div className="absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-emerald-300/30 blur-[120px]" />
        <div className="relative mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-slate-500">
              {g.breadcrumb.map((b, i) => (
                <li key={b.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {b.href ? (
                    <Link href={b.href} className="hover:text-emerald-600">{b.label}</Link>
                  ) : (
                    <span aria-current="page" className="font-semibold text-slate-800">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
            {g.eyebrow}
          </span>
          <h1 className="mt-5 text-5xl font-black leading-[1] tracking-tight text-slate-900 md:text-7xl">
            {g.h1} <span className={accent}>{g.h1Accent}</span>
          </h1>

          <div className="mt-8 rounded-3xl border border-emerald-200 bg-white p-6 md:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">Quick answer</p>
            <p className="guide-answer mt-2 text-lg leading-relaxed text-slate-700">{g.answer}</p>
            <p className="mt-4 text-xs text-slate-500">
              Last updated {fmtDate(g.updated)} · By {SITE.name}, RERA ORN {SITE.orn}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <TrackedLink
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              event="click_whatsapp"
              eventProps={{ location: `guide${g.path}` }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-4 text-sm font-bold text-white hover:brightness-110"
            >
              WhatsApp us
            </TrackedLink>
            <a href="#enquire" className="inline-flex items-center rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-800 hover:border-emerald-500">
              Get options by email ↓
            </a>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <div className="border-y border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-slate-200 md:grid-cols-4">
          {g.facts.map((f) => (
            <div key={f.label} className="flex flex-col px-4 py-6 text-center">
              <dt className="order-2 mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{f.label}</dt>
              <dd className="text-xl font-black text-slate-900 md:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <main className="bg-slate-50">
        {/* Body sections */}
        <article className="mx-auto max-w-3xl space-y-14 px-6 py-20">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl font-black tracking-tight text-slate-900">{s.heading}</h2>
              {s.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>{s.table.head.map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600">
                      {s.table.rows.map((r) => (
                        <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`px-4 py-3 ${i === 0 ? "font-semibold text-slate-900" : ""}`}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-slate-600">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-lg leading-relaxed text-slate-600">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="rounded-2xl bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            This guide is general information, not legal, tax or immigration advice. Government rules and fees change,
            so we confirm the current requirements for your property before you buy.
          </p>
        </article>

        {/* Live listings */}
        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{g.propertiesHeading}</h2>
            {properties.length ? (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((p) => (
                  <Link
                    key={p._id}
                    href={`/properties/${p.slug!.current}`}
                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-emerald-300"
                  >
                    {p.mainImage?.asset?.url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`${p.mainImage.asset.url}?w=800&auto=format`}
                        alt={`${p.title}, ${p.location || "Dubai"}`}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    )}
                    <div className="p-5">
                      <h3 className="text-lg font-extrabold text-slate-900">{p.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{p.location}</p>
                      <p className="mt-3 font-bold text-emerald-700">From {aed(p.price)}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {[p.bedrooms === 0 ? "Studio" : p.bedrooms ? `${p.bedrooms} bed` : null, p.propertyType, p.paymentPlan && `Plan ${p.paymentPlan}`]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-lg text-slate-600">{g.propertiesEmpty}</p>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {g.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5" open>
                <summary className="cursor-pointer list-none font-bold text-slate-900">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>

          <h2 className="mt-16 text-2xl font-black text-slate-900">Related guides</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {g.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="block rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-800 hover:border-emerald-400">
                  {r.label} →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Enquiry */}
        <section id="enquire" className="scroll-mt-24 bg-slate-900 px-6 py-20">
          <div className="mx-auto max-w-xl">
            <h2 className="text-center text-3xl font-black text-white">Get options that fit your budget</h2>
            <p className="mt-3 text-center text-slate-300">A Raasta consultant replies within one working day.</p>
            <div className="mt-8">
              <ContactForm variant="dark" source="guide_page" defaultBudget={g.defaultBudget} />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
