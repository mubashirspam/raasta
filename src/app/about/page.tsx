import { Metadata } from "next";
import { getTeamMembersBySection } from "@/sanity/lib";
import AboutPageContent from "./AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — Our Story, Mission & Team",
  description:
    "Meet Raasta Realty, a RERA-licensed Dubai real estate consultancy (ORN 49429). Our story, our team and why 6% of every commission goes to charity.",
  alternates: {
    canonical: "https://www.raastarealty.com/about",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "About Raasta Realty — Our Story, Mission & Team",
    description:
      "Dubai's purpose-driven real estate consultancy. Meet our team and discover why 6% of every deal goes to charity.",
    url: "https://www.raastarealty.com/about",
  },
};

// Use a short revalidation time as fallback (5 minutes)
// Primary updates come from Sanity webhooks for instant changes
export const revalidate = 300;

export default async function AboutPage() {
  const teamMembers = await getTeamMembersBySection();

  return <AboutPageContent teamMembers={teamMembers} />;
}
