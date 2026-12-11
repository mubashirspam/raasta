// Single source of truth for business identity (NAP), used by metadata,
// JSON-LD schema, llms.txt and the footer. Change details HERE only, so the
// name / address / phone stay identical everywhere (critical for local SEO
// and for AI engines that cross-check entity facts).

export const SITE_URL = "https://www.raastarealty.com";

export const SITE = {
  name: "Raasta Realty",
  legalName: "Raasta Realty Real Estate Brokers L.L.C",
  url: SITE_URL,
  orn: "49429", // RERA Office Registration Number
  foundingDate: "2025",
  email: "connect@raastarealty.com",
  careersEmail: "hr@raastarealty.com",
  phone: "+971529368338", // E.164, primary (mobile / WhatsApp)
  phoneDisplay: "+971 52 936 8338",
  landline: "+97145760345",
  landlineDisplay: "+971 4 576 0345",
  whatsapp: "https://wa.me/971529368338",
  logo: `${SITE_URL}/logo_black.svg`,
  defaultOgImage:
    "https://cdn.sanity.io/images/8dj8qon7/production/fdc26806bce495156a6b1908fdb1f3b47041361b-1280x802.jpg",
  tagline: "Purpose-driven real estate consultancy in Dubai",
  description:
    "RERA-licensed Dubai real estate consultancy (ORN 49429) helping buyers, investors and NRIs buy off-plan and ready property. 6% of our commission goes to charity.",
  address: {
    streetAddress: "Office 103, 1st Floor, Rasis Business Center",
    addressLocality: "Al Barsha 1",
    addressRegion: "Dubai",
    addressCountry: "AE",
    display: "Office 103, 1st Floor, Rasis Business Center, Al Barsha 1, Dubai, UAE",
  },
  // TODO(confirm): exact map pin of the office. Leave null until verified —
  // wrong coordinates are worse than none.
  geo: null as null | { latitude: number; longitude: number },
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Raasta+Realty+Office+No+103+Al+Barsha+1+Al+Barsha+First+Dubai+UAE",
  // TODO(confirm): real office hours. Empty = omitted from schema.
  openingHours: [] as string[],
  languages: ["English", "Arabic", "Hindi", "Urdu", "Malayalam"],
  areaServed: [
    "Dubai",
    "Business Bay",
    "Downtown Dubai",
    "Dubai Marina",
    "Palm Jumeirah",
    "Jumeirah Village Circle",
    "Dubai Hills Estate",
    "DAMAC Hills",
    "Dubai Land",
    "Dubai South",
    "Dubai Creek Harbour",
    "Sharjah",
  ],
  social: {
    instagram: "https://www.instagram.com/raasta_realty",
    linkedin: "https://www.linkedin.com/company/raasta-realty/",
    facebook: "https://www.facebook.com/people/Raasta-Realty/61582162074282/",
    youtube: "https://www.youtube.com/@raastarealty",
    tiktok: "https://www.tiktok.com/@raastarealty",
    x: "https://x.com/raastarealty",
  },
} as const;

export const SAME_AS = Object.values(SITE.social);
