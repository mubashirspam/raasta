import { Metadata } from "next";
import CareerPageContent from "./CareerPageContent";
import { getJobPositions, getCareerGallery } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Careers — Join Dubai's Purpose-Driven Real Estate Team",
  description:
    "Real estate jobs in Dubai at Raasta Realty. Open roles for property consultants, managers and creatives, with training and mentorship. Apply today.",
  alternates: {
    canonical: "https://www.raastarealty.com/career",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Careers at Raasta Realty — Join Our Team in Dubai",
    description:
      "Build a meaningful career in Dubai real estate. Open positions for agents, managers & creatives at Raasta Realty.",
    url: "https://www.raastarealty.com/career",
  },
};

export const revalidate = 60; // Revalidate every 60 seconds

export default async function CareerPage() {
  const [jobPositions, careerGallery] = await Promise.all([
    getJobPositions(),
    getCareerGallery(),
  ]);

  return (
    <CareerPageContent
      jobPositions={jobPositions}
      careerGallery={careerGallery}
    />
  );
}
