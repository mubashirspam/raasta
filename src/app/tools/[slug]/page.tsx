// Calculator pages (PLAN 5.9): /tools/mortgage-calculator, /tools/dld-fee-calculator,
// /tools/rental-yield-calculator. Server-rendered explanation + FAQ around a
// client calculator, with WebApplication + FAQPage schema.

import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, SITE_URL } from "@/lib/site";
import { PageShell } from "@/app/components/PageShell";
import { DldFeeCalculator, MortgageCalculator, RentalYieldCalculator } from "../Calculators";

type Tool = {
  name: string;
  title: string;
  description: string;
  answer: string;
  Calc: ComponentType;
  faqs: { q: string; a: string }[];
};

const TOOLS: Record<string, Tool> = {
  "mortgage-calculator": {
    name: "Dubai mortgage calculator",
    title: "Dubai Mortgage Calculator: Monthly Payment | Raasta Realty",
    description: "Work out your monthly mortgage payment in Dubai from the price, down payment, interest rate and term.",
    answer:
      "Enter the property price, your down payment, an interest rate and the loan term to see the monthly payment and total interest. Expat residents usually need at least 20% down on a first home under AED 5 million; non-residents usually need more.",
    Calc: MortgageCalculator,
    faqs: [
      { q: "What is the minimum down payment for a mortgage in Dubai?", a: "For expat residents buying a first home under AED 5 million it is typically 20%, and more for higher-value homes, second homes and non-residents." },
      { q: "What is the maximum mortgage term in the UAE?", a: "Usually up to 25 years, and the loan normally has to end before you reach the bank's age limit." },
      { q: "Is the interest rate in this calculator a real offer?", a: "No. It is an example. Ask a bank or mortgage adviser for a current rate based on your profile." },
    ],
  },
  "dld-fee-calculator": {
    name: "Dubai property buying costs (DLD fee) calculator",
    title: "DLD Fee Calculator: Dubai Property Transfer Costs | Raasta Realty",
    description: "Estimate the Dubai Land Department 4% transfer fee and the other costs of buying property in Dubai.",
    answer:
      "The main cost of buying property in Dubai is the Dubai Land Department transfer fee of 4% of the price. On top of that come the title deed fee, the trustee office fee (plus VAT), mortgage registration if you borrow, and an agency fee on resale purchases.",
    Calc: DldFeeCalculator,
    faqs: [
      { q: "How much is the DLD fee in Dubai?", a: "The DLD transfer fee is 4% of the purchase price. For off-plan property, the same 4% is paid as the Oqood registration fee." },
      { q: "Who pays the DLD fee, buyer or seller?", a: "By market practice the buyer pays the 4% fee, unless the sale agreement says otherwise. Some developers pay part of it as a promotion." },
      { q: "Is there VAT on residential property in Dubai?", a: "Residential property sales are generally exempt from VAT (first sale of new homes is zero-rated), but VAT applies to service fees such as the trustee office and agency fees." },
    ],
  },
  "rental-yield-calculator": {
    name: "Dubai rental yield calculator",
    title: "Dubai Rental Yield Calculator: Gross & Net ROI | Raasta Realty",
    description: "Calculate the gross and net rental yield of a Dubai property after service charges, costs and buying fees.",
    answer:
      "Gross yield is the annual rent divided by the price. Net yield is more useful: it takes off service charges, maintenance, management and vacancy, and adds the buying costs to the price. Compare properties on net yield.",
    Calc: RentalYieldCalculator,
    faqs: [
      { q: "What is a good rental yield in Dubai?", a: "It depends on the area and property type. Compare net yields of similar units in the same area, and check service charges, which vary a lot between buildings." },
      { q: "Is rental income taxed in Dubai?", a: "The UAE has no personal income tax on rental income. If you are tax-resident in another country, such as India, you may have to declare it there." },
    ],
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(TOOLS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const t = TOOLS[slug];
  if (!t) return {};
  const url = `${SITE_URL}/tools/${slug}`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: t.title, description: t.description, url, images: ["/opengraph-image"] },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = TOOLS[slug];
  if (!t) notFound();
  const url = `${SITE_URL}/tools/${slug}`;
  const { Calc } = t;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: t.name,
        url,
        description: t.description,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
        provider: { "@type": "Organization", name: SITE.name, url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: t.name, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main className="bg-slate-50 px-6 pb-24 pt-32">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600">Home</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="font-semibold text-slate-800">{t.name}</span>
          </nav>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-6xl">{t.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{t.answer}</p>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
            <Calc />
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Estimates only, based on commonly quoted Dubai fees as of December 2026. Confirm exact figures with the
            Dubai Land Department, your bank or a {SITE.name} consultant.
          </p>

          <section className="mt-16 max-w-3xl">
            <h2 className="text-3xl font-black tracking-tight text-slate-900">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {t.faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5" open>
                  <summary className="cursor-pointer list-none font-bold text-slate-900">{f.q}</summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="text-2xl font-black text-slate-900">Other calculators and guides</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {[
                ...Object.entries(TOOLS)
                  .filter(([s]) => s !== slug)
                  .map(([s, x]) => ({ href: `/tools/${s}`, label: x.name })),
                { href: "/guides/off-plan-vs-ready", label: "Off-plan vs ready property" },
                { href: "/golden-visa-dubai-property", label: "Golden Visa property" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-emerald-500">
                    {l.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </PageShell>
  );
}
