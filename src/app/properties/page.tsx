import { getProperties } from "@/sanity/lib";
import PropertiesClient from "./PropertiesClient";
import { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

type ListedProperty = {
  title: string;
  slug?: { current?: string };
  location?: string;
  propertyType?: string;
  price?: number;
  status?: string;
};

export const metadata: Metadata = {
  title: "Dubai Properties for Sale & Investment",
  description:
    "Browse off-plan and ready properties for sale in Dubai and Sharjah: apartments, villas and townhouses with payment plans. Get expert advice from Raasta Realty.",
  alternates: {
    canonical: "https://www.raastarealty.com/properties",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Dubai Properties for Sale & Investment | Raasta Realty",
    description:
      "Browse premium Dubai properties — apartments, villas, penthouses & off-plan projects. Verified listings with expert guidance.",
    url: "https://www.raastarealty.com/properties",
  },
};

// Use a short revalidation time as fallback (5 minutes)
// Primary updates come from Sanity webhooks for instant changes
export const revalidate = 300;

export default async function PropertiesPage() {
  const properties = await getProperties();
  const listed = ((properties || []) as ListedProperty[]).filter(
    (p) => p.slug?.current,
  );

  // ItemList schema + a plain-link project index: every listing is reachable
  // by crawlers and AI bots even though the grid paginates with "Show More".
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Properties for sale in Dubai and Sharjah",
    numberOfItems: listed.length,
    itemListElement: listed.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/properties/${p.slug!.current}`,
      name: p.title,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemList).replace(/</g, "\\u003c"),
        }}
      />
      <PropertiesClient sanityProperties={properties}>
        {listed.length > 0 && (
          <nav
            aria-labelledby="all-projects"
            className="max-w-7xl mx-auto px-6 md:px-12 pb-16"
          >
            <h2
              id="all-projects"
              className="text-xl font-bold text-slate-900 mb-4"
            >
              All projects
            </h2>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
              {listed.map((p) => (
                <li key={p.slug!.current}>
                  <Link
                    href={`/properties/${p.slug!.current}`}
                    className="text-slate-600 hover:text-emerald-600 hover:underline"
                  >
                    {p.title}
                    {p.location ? `, ${p.location}` : ""}
                    {p.price ? ` (from AED ${p.price.toLocaleString("en-US")})` : ""}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </PropertiesClient>
    </>
  );
}
