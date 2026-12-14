// Simple hub listing guide pages (/areas, /developers, /guides): internal
// links + ItemList schema so crawlers and AI engines find every guide.

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import type { Guide } from "../data/guides";
import { PageShell } from "./PageShell";

export function indexMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: `${title} | Raasta Realty` },
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { title, description, url: `${SITE_URL}${path}`, images: ["/opengraph-image"] },
  };
}

export function GuideIndex({
  path,
  title,
  intro,
  guides,
}: {
  path: string;
  title: string;
  intro: string;
  guides: Guide[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: title,
        url: `${SITE_URL}${path}`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guides.map((g, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${g.path}`,
            name: `${g.h1} ${g.h1Accent}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${path}` },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="bg-slate-50 px-6 pb-24 pt-32">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600">Home</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="font-semibold text-slate-800">{title}</span>
          </nav>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{intro}</p>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {guides.map((g) => (
              <li key={g.path}>
                <Link
                  href={g.path}
                  className="block h-full rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300"
                >
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {g.h1} {g.h1Accent}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{g.answer}</p>
                  <span className="mt-4 inline-block text-sm font-bold text-emerald-700">Read guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </PageShell>
  );
}
