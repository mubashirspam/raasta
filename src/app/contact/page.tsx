import { Metadata } from "next";
import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — Get Expert Property Advice",
  description:
    "Contact Raasta Realty for a free Dubai property consultation. Call or WhatsApp +971 52 936 8338, or visit Office 103, Rasis Business Center, Al Barsha 1.",
  alternates: {
    canonical: "https://www.raastarealty.com/contact",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Contact Raasta Realty — Get Expert Property Advice",
    description:
      "Contact us for property inquiries, investment advice, or a free consultation. Call +971 52 936 8338.",
    url: "https://www.raastarealty.com/contact",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
