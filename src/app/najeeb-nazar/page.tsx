import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeaturedProperties, getTeamMemberBySlug } from "@/sanity/lib";
import { SITE_URL } from "@/lib/site";
import { TeamMember } from "../team/team";
import { MemberPortfolio, PortfolioProperty, SocialProfile } from "../team/MemberPortfolio";

// Standalone personal page for Najeeb Nazar (founding team).
// Content comes from the Sanity "Team Member" entry (bio, photo, languages…).

const CMS_SLUG = "muhammed-najeeb-nazar";
const PATH = "/najeeb-nazar";
const DISPLAY_NAME = "Najeeb Nazar";
const FIRST_NAME = "Najeeb";
const PHOTO = "/team/najeeb-nazar.webp"; // transparent cut-out
const SHARE_IMAGE = "/team/najeeb-nazar-share.jpg"; // 1200x630 link preview

export const revalidate = 300;

// Najeeb's personal profiles (tracking parameters removed).
const PROFILES: SocialProfile[] = [
  { name: "Instagram", handle: "@the_real_mallu_realtor", url: "https://www.instagram.com/the_real_mallu_realtor/" },
  { name: "LinkedIn", handle: "muhammed-najeeb-nazar", url: "https://www.linkedin.com/in/muhammed-najeeb-nazar" },
  { name: "Facebook", handle: "muhammednajeeb06", url: "https://www.facebook.com/muhammednajeeb06" },
];

async function getNajeeb() {
  return (await getTeamMemberBySlug(CMS_SLUG)) as TeamMember | null;
}

export async function generateMetadata(): Promise<Metadata> {
  const m = await getNajeeb();
  if (!m) return { title: DISPLAY_NAME, robots: { index: false } };
  const role = m.role || "Team Leader";
  const title = `${DISPLAY_NAME}, ${role} at Raasta Realty Dubai`;
  const description = `${DISPLAY_NAME} is a ${role} in Raasta Realty's founding team. Off-plan, ready homes and Golden Visa property in Dubai. WhatsApp ${FIRST_NAME}.`;
  const img = `${SITE_URL}${SHARE_IMAGE}`;
  return {
    title: { absolute: title },
    description: description.slice(0, 160),
    alternates: { canonical: `${SITE_URL}${PATH}` },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `${SITE_URL}${PATH}`,
      images: img ? [{ url: img, alt: `${DISPLAY_NAME}, ${role} at Raasta Realty` }] : ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function NajeebPage() {
  const [m, featured] = await Promise.all([getNajeeb(), getFeaturedProperties()]);
  if (!m) notFound();
  return (
    <MemberPortfolio
      member={m}
      displayName={DISPLAY_NAME}
      firstName={FIRST_NAME}
      path={PATH}
      socials={PROFILES}
      properties={(featured || []) as PortfolioProperty[]}
      photo={PHOTO}
      shareImage={SHARE_IMAGE}
    />
  );
}
