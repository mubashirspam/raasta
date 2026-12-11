import Home from "./home/Home";
import {
  getTestimonials,
  getFeaturedProperties,
  getDevelopers,
  getGalleryVideos,
} from "@/sanity/lib";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Raasta Realty | Dubai Real Estate & Off-Plan Consultancy",
  },
  description:
    "RERA-licensed Dubai real estate consultancy (ORN 49429). Buy off-plan & ready homes, villas and Golden Visa property with expert advice. 6% goes to charity.",
  alternates: {
    canonical: "https://www.raastarealty.com",
    languages: {
      "en-AE": "https://www.raastarealty.com",
      "x-default": "https://www.raastarealty.com",
    },
  },
  openGraph: {
    title: "Raasta Realty | Dubai Real Estate & Off-Plan Consultancy",
    description:
      "RERA-licensed Dubai real estate consultancy. Off-plan & ready homes, villas and Golden Visa property, with 6% of our commission going to charity.",
    url: "https://www.raastarealty.com",
  },
};

// Use a short revalidation time as fallback (5 minutes)
// Primary updates come from Sanity webhooks for instant changes
// This ensures data stays fresh even without webhooks
export const revalidate = 300;

export default async function Page() {
  const [testimonials, properties, developers, galleryVideos] =
    await Promise.all([
      getTestimonials(),
      getFeaturedProperties(),
      getDevelopers(),
      getGalleryVideos(),
    ]);

  return (
    <Home
      sanityTestimonials={testimonials}
      sanityProperties={properties}
      sanityDevelopers={developers}
      sanityGalleryVideos={galleryVideos}
    />
  );
}
