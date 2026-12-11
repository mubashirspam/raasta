import { Metadata } from "next";
import RERAInfoContent from "./RERAInfoContent";

export const metadata: Metadata = {
  title: "RERA Compliance & Registration",
  description:
    "Raasta Realty is a RERA-registered Dubai brokerage, ORN 49429. Verify our licence, learn your rights as a buyer, and see how we handle compliance.",
  alternates: {
    canonical: "https://www.raastarealty.com/rera",
  },
  openGraph: {
    images: ["/opengraph-image"],
    title: "RERA Compliance & Registration | Raasta Realty Dubai",
    description:
      "Raasta Realty is a fully RERA-registered brokerage in Dubai. Verify our credentials and learn about our compliance commitment.",
    url: "https://www.raastarealty.com/rera",
  },
};

export default function RERAInfoPage() {
  return <RERAInfoContent />;
}
