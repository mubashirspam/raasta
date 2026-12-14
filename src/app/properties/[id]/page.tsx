import { getPropertyBySlug } from "@/sanity/lib";
import PropertyDetailsClient from "./PropertyDetailsClient";
import { Metadata } from "next";
import { SITE, SITE_URL } from "@/lib/site";
import Link from "next/link";
import { GUIDES } from "@/app/data/allGuides";
import type { GuideProperty } from "@/app/data/guides";

type Property = {
  title: string;
  slug?: { current: string };
  price?: number;
  pricePerSqft?: number;
  bedrooms?: number;
  paymentPlan?: string;
  area?: number;
  propertyType?: string;
  status?: string;
  location?: string;
  address?: string;
  coordinates?: { lat: number; lng: number };
  description?: string;
  publishedAt?: string;
  mainImage?: { asset?: { url?: string } };
  images?: { asset?: { url?: string } }[];
};

const FALLBACK_IMAGE = SITE.defaultOgImage;

const cap = (s?: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
const aed = (n?: number) => (n ? `AED ${n.toLocaleString("en-US")}` : "");

function typeLabel(p: Property) {
  return cap(p.propertyType) || "Property";
}

function statusLabel(p: Property) {
  if (p.status === "offplan") return "off-plan";
  if (p.status === "rent") return "for rent";
  if (p.status === "sold") return "sold";
  return "for sale";
}

function region(location: string) {
  return /sharjah/i.test(location) ? "Sharjah" : "Dubai";
}

function imageUrls(p: Property) {
  const urls = [
    p.mainImage?.asset?.url,
    ...(p.images || []).map((i) => i.asset?.url),
  ].filter(Boolean) as string[];
  return urls.length ? urls : [FALLBACK_IMAGE];
}

function clip(text: string, max = 158) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property: Property | null = await getPropertyBySlug(id);

  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested property could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const location = property.location || "Dubai";
  const title = `${property.title}: ${typeLabel(property)} ${statusLabel(property)} in ${location}`;
  const parts = [
    `${property.title}, ${property.bedrooms ? `${property.bedrooms}-bed ` : ""}${typeLabel(property).toLowerCase()} ${statusLabel(property)} in ${location}`,
    property.price ? `from ${aed(property.price)}` : "",
    property.paymentPlan ? `${property.paymentPlan} payment plan` : "",
  ].filter(Boolean);
  const description = clip(
    `${parts.join(", ")}. Floor plans, prices and viewings with Raasta Realty.`
  );
  const url = `${SITE_URL}/properties/${id}`;
  const image = imageUrls(property)[0];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: image, alt: `${property.title}, ${location}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

function propertyJsonLd(p: Property, id: string) {
  const url = `${SITE_URL}/properties/${id}`;
  const location = p.location || "Dubai";
  const images = imageUrls(p);

  const listing = {
    "@type": "RealEstateListing",
    "@id": `${url}#listing`,
    url,
    name: p.title,
    description: p.description
      ? clip(p.description, 500)
      : `${p.title}: ${typeLabel(p).toLowerCase()} ${statusLabel(p)} in ${location}.`,
    image: images,
    ...(p.publishedAt ? { datePosted: p.publishedAt } : {}),
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      ...(p.price ? { price: p.price } : {}),
      priceCurrency: "AED",
      availability:
        p.status === "sold"
          ? "https://schema.org/SoldOut"
          : p.status === "offplan"
            ? "https://schema.org/PreOrder"
            : "https://schema.org/InStock",
      seller: { "@id": `${SITE_URL}/#organization` },
    },
    about: {
      "@type": p.propertyType === "villa" || p.propertyType === "townhouse"
        ? "SingleFamilyResidence"
        : "Apartment",
      name: p.title,
      ...(p.bedrooms !== undefined ? { numberOfRooms: p.bedrooms, numberOfBedrooms: p.bedrooms } : {}),
      ...(p.area
        ? { floorSize: { "@type": "QuantitativeValue", value: p.area, unitCode: "FTK" } }
        : {}),
      address: {
        "@type": "PostalAddress",
        ...(p.address ? { streetAddress: p.address } : {}),
        addressLocality: location,
        addressRegion: region(location),
        addressCountry: "AE",
      },
      ...(p.coordinates?.lat
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: p.coordinates.lat,
              longitude: p.coordinates.lng,
            },
          }
        : {}),
    },
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
      { "@type": "ListItem", position: 3, name: p.title, item: url },
    ],
  };

  const faqPage = {
    "@type": "FAQPage",
    mainEntity: buildFaqs(p).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [listing, breadcrumbs, faqPage],
  };
}

// FAQ answers are generated only from real listing data (AEO). Rendered
// visibly on the page AND as FAQPage schema, so the two always match.
function buildFaqs(p: Property) {
  const location = p.location || "Dubai";
  const faqs: { q: string; a: string }[] = [];
  if (p.price)
    faqs.push({
      q: `What is the starting price of ${p.title}?`,
      a: `${p.title} starts from ${aed(p.price)}${p.pricePerSqft ? ` (about AED ${p.pricePerSqft.toLocaleString("en-US")} per sq ft)` : ""}. Contact Raasta Realty for current availability and the latest price list.`,
    });
  if (p.paymentPlan)
    faqs.push({
      q: `What is the payment plan for ${p.title}?`,
      a: `${p.title} has a ${p.paymentPlan} payment plan: the first figure is the percentage paid during construction, and the second is paid on or after handover.`,
    });
  faqs.push({
    q: `Where is ${p.title} located?`,
    a: `${p.title} is in ${location}${p.address ? ` (${p.address})` : ""}${/uae/i.test(location) ? "" : `, ${region(location)}, UAE`}.`,
  });
  if (p.bedrooms !== undefined || p.area)
    faqs.push({
      q: `What unit sizes are available at ${p.title}?`,
      a: `${p.title} offers ${p.bedrooms ? `${p.bedrooms}-bedroom ` : ""}${typeLabel(p).toLowerCase()} units${p.area ? ` of around ${p.area.toLocaleString("en-US")} sq ft` : ""}. Ask Raasta Realty for floor plans of every unit type.`,
    });
  faqs.push({
    q: `How do I book a viewing of ${p.title}?`,
    a: `Call or WhatsApp Raasta Realty on ${SITE.phoneDisplay}, or email ${SITE.email}. Raasta Realty is a RERA-licensed brokerage (ORN ${SITE.orn}).`,
  });
  return faqs;
}

// Internal links (PLAN 4.11): property -> its area / developer / budget guides
function RelatedGuides({ property }: { property: Property }) {
  const p = { _id: "", ...property } as unknown as GuideProperty;
  const links = GUIDES.filter(
    (g) =>
      /^\/(areas|developers)\//.test(g.path) ||
      ["/golden-visa-dubai-property", "/properties/under-1-million-aed", "/properties/affordable-off-plan"].includes(g.path),
  )
    .filter((g) => g.matches(p))
    .slice(0, 5);
  if (!links.length) return null;
  return (
    <section className="max-w-4xl mx-auto px-6 pb-12" aria-labelledby="related-guides">
      <h2 id="related-guides" className="text-2xl font-bold text-slate-900 mb-4">
        Guides related to {property.title}
      </h2>
      <ul className="flex flex-wrap gap-3">
        {links.map((g) => (
          <li key={g.path}>
            <Link
              href={g.path}
              className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-[#2EA8FF]"
            >
              {g.h1} {g.h1Accent} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PropertyFaq({ property }: { property: Property }) {
  const faqs = buildFaqs(property);
  return (
    <section className="max-w-4xl mx-auto px-6 pb-20" aria-labelledby="property-faq">
      <h2 id="property-faq" className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
        {property.title}: frequently asked questions
      </h2>
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {faqs.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-semibold text-slate-800">
              <h3 className="text-base md:text-lg">{f.q}</h3>
              <span className="text-slate-400 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sanityProperty = await getPropertyBySlug(id);
  const property = sanityProperty as Property | null;

  return (
    <>
      {property && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(propertyJsonLd(property, id)).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <PropertyDetailsClient property={sanityProperty}>
        {property && <RelatedGuides property={property} />}
        {property && <PropertyFaq property={property} />}
      </PropertyDetailsClient>
    </>
  );
}
