import { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";


export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Raasta Realty privacy policy: how we collect, use and protect your personal data when you use our Dubai real estate services and website.",
  alternates: {
    canonical: "https://www.raastarealty.com/privacy",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Privacy Policy | Raasta Realty Dubai",
    description:
      "Learn how Raasta Realty collects, uses, and protects your personal data.",
    url: "https://www.raastarealty.com/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
