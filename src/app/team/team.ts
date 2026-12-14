import { SITE, SITE_URL } from "@/lib/site";

export type TeamMember = {
  _id: string;
  name: string;
  slug?: { current?: string };
  role?: string;
  section: string;
  bio?: string;
  phone?: string;
  email?: string;
  whatsapp?: string;
  linkedinUrl?: string;
  socialLink?: string;
  languages?: string[];
  specializations?: string[];
  reraBrn?: string;
  yearsExperience?: number;
  areasServed?: string[];
  image?: { asset?: { url?: string } };
};

export type TeamBySection = Record<string, TeamMember[]>;

// Display order + copy for each section on /team
export const TEAM_SECTIONS: { key: string; title: string; intro: string }[] = [
  {
    key: "founders",
    title: "Founders",
    intro: "The people who started Raasta Realty with a simple idea: real estate with purpose.",
  },
  {
    key: "management",
    title: "Management Team",
    intro: "Running operations, compliance and client experience across the brokerage.",
  },
  {
    key: "business_development_managers",
    title: "Business Development Managers",
    intro: "Building relationships with developers, partners and investors.",
  },
  {
    key: "elite_agents",
    title: "Elite Agents",
    intro: "Our most experienced property consultants for off-plan and luxury deals.",
  },
  {
    key: "sales",
    title: "Property Consultants",
    intro: "Consultants helping buyers, investors and NRIs across Dubai.",
  },
  {
    key: "media",
    title: "Media Team",
    intro: "The creative team behind our project tours, photos and market content.",
  },
];

/** Members shown in the Founders section of /team (moved out of their CMS section). */
export const FOUNDERS_SECTION_SLUGS = [
  "muhammed-najeeb-nazar",
  "geetansh-suri",
  "muhammed-navas-nazar",
];

/** CMS entries like "OWNERS" / "FOUNDER" are group photos, not people. */
export const isPlaceholderName = (name?: string) =>
  !name || /^(owners?|founders?|co-?founders?|team|management|ceo)$/i.test(name.trim());

/** Every real person gets a profile page. */
export const hasProfile = (m: TeamMember) =>
  Boolean(!isPlaceholderName(m.name) && m.slug?.current);

/** Only profiles with a bio are indexed / in the sitemap (avoids thin pages). */
export const isIndexableProfile = (m: TeamMember) =>
  hasProfile(m) && Boolean(m.bio && m.bio.trim().length > 0);

/** "najeeeb" -> "najeb": lower-case, letters only, repeated letters collapsed. */
export const fuzzKey = (s: string) =>
  s.toLowerCase().replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");

/**
 * Members with their own standalone page instead of /team/<slug>.
 * CMS slug -> page path. /team/<slug> 301-redirects to it.
 */
export const PROFILE_PAGE_OVERRIDES: Record<string, string> = {
  "muhammed-najeeb-nazar": "/najeeb-nazar",
};

/** Extra short aliases under /team that should go to an override page. */
export const PROFILE_ALIASES: Record<string, string> = {
  najeeb: "muhammed-najeeb-nazar",
};

export const profileUrl = (m: TeamMember) => {
  const slug = m.slug?.current || "";
  return PROFILE_PAGE_OVERRIDES[slug] || `/team/${slug}`;
};

const absUrl = (u: string) => (u.startsWith("/") ? `${SITE_URL}${u}` : u);

export const imageOf = (m: TeamMember, w = 600) =>
  m.image?.asset?.url ? `${m.image.asset.url}?w=${w}&fit=max&auto=format` : undefined;

const cleanPhone = (p?: string) => (p ? p.replace(/[^\d+]/g, "") : undefined);

export function whatsappLink(m: TeamMember) {
  const raw = cleanPhone(m.whatsapp || m.phone);
  if (!raw) return SITE.whatsapp;
  return `https://wa.me/${raw.replace(/^\+/, "")}`;
}

/** schema.org Person for a team member, linked to the organisation entity. */
export function personJsonLd(m: TeamMember) {
  const url = hasProfile(m) ? `${SITE_URL}${profileUrl(m)}` : `${SITE_URL}/team`;
  const sameAs = [m.linkedinUrl, m.socialLink].filter(
    (u, i, a): u is string => Boolean(u) && a.indexOf(u) === i && !String(u).includes("raastarealty.homes")
  );
  return {
    "@type": "Person",
    "@id": `${url}#person`,
    name: m.name,
    ...(m.role ? { jobTitle: m.role } : {}),
    url,
    ...(imageOf(m) ? { image: absUrl(imageOf(m)!) } : {}),
    worksFor: { "@id": `${SITE_URL}/#organization` },
    ...(m.bio ? { description: m.bio.slice(0, 500) } : {}),
    ...(m.languages?.length ? { knowsLanguage: m.languages } : {}),
    ...(m.specializations?.length || m.areasServed?.length
      ? { knowsAbout: [...(m.specializations || []), ...(m.areasServed || [])] }
      : {}),
    ...(m.reraBrn
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "RERA BRN",
            value: m.reraBrn,
          },
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "license",
            name: "RERA Broker Registration",
            recognizedBy: { "@type": "GovernmentOrganization", name: "Dubai Land Department (RERA)" },
          },
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
