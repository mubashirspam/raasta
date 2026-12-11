import { Metadata } from "next";
import TermsOfServiceContent from "./TermsOfServiceContent";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Raasta Realty terms of service: your rights and responsibilities when using our Dubai real estate services, property listings and website.",
  alternates: {
    canonical: "https://www.raastarealty.com/terms",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Terms of Service | Raasta Realty Dubai",
    description:
      "Understand your rights and responsibilities when using Raasta Realty's services.",
    url: "https://www.raastarealty.com/terms",
  },
};

export default function TermsOfServicePage() {
  return <TermsOfServiceContent />;
}
