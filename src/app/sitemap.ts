import { MetadataRoute } from "next";
import { getProperties, getTeamProfileSlugs } from "@/sanity/lib";
import { PROFILE_PAGE_OVERRIDES } from "./team/team";
import { GUIDES } from "./data/allGuides";

const SITE_URL = "https://www.raastarealty.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/properties`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/team`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/najeeb-nazar`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/career`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/rera`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // SEO / AEO guide pages
  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${SITE_URL}${g.path}`,
    lastModified: new Date(g.updated),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Hubs + calculators
  const hubPages: MetadataRoute.Sitemap = [
    "/areas",
    "/developers",
    "/guides",
    "/tools/mortgage-calculator",
    "/tools/dld-fee-calculator",
    "/tools/rental-yield-calculator",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-14"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic property pages
  let propertyPages: MetadataRoute.Sitemap = [];
  try {
    const properties = await getProperties();
    propertyPages = properties.map(
      (property: { slug: { current: string }; _updatedAt?: string }) => ({
        url: `${SITE_URL}/properties/${property.slug.current}`,
        lastModified: property._updatedAt
          ? new Date(property._updatedAt)
          : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })
    );
  } catch (error) {
    console.error("Error fetching properties for sitemap:", error);
  }

  // Team profile pages (only members with a bio get a page)
  let teamPages: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getTeamProfileSlugs();
    teamPages = slugs.filter((t) => !PROFILE_PAGE_OVERRIDES[t.slug]).map((t) => ({
      url: `${SITE_URL}/team/${t.slug}`,
      lastModified: t._updatedAt ? new Date(t._updatedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.error("Error fetching team profiles for sitemap:", error);
  }

  return [...staticPages, ...guidePages, ...hubPages, ...propertyPages, ...teamPages];
}
