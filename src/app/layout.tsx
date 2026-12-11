import "./globals.css";
import { ThemeContextProvider } from "../../context/ThemeContext";
import { Metadata, Viewport } from "next";
import { SITE, SITE_URL, SAME_AS } from "@/lib/site";
import { MarketingPixels, GtmNoScript } from "./components/MarketingPixels";
import { ConsentBanner } from "./components/ConsentBanner";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import { PostHogProvider } from "./providers";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const DEFAULT_TITLE = "Raasta Realty | Dubai Real Estate & Off-Plan Consultancy";
const DEFAULT_DESCRIPTION =
  "RERA-licensed Dubai real estate consultancy (ORN 49429). Buy off-plan & ready homes, villas and Golden Visa property with expert advice. 6% goes to charity.";

// Verification codes come from env so they can be added in Vercel without code changes.
const verificationOther: Record<string, string> = {};
if (process.env.NEXT_PUBLIC_BING_VERIFICATION)
  verificationOther["msvalidate.01"] = process.env.NEXT_PUBLIC_BING_VERIFICATION;
if (process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION)
  verificationOther["facebook-domain-verification"] =
    process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION;
if (process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION)
  verificationOther["p:domain_verify"] = process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION;

export const viewport: Viewport = {
  themeColor: "#10b981",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Raasta Realty",
  },
  description: DEFAULT_DESCRIPTION,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  referrer: "origin-when-cross-origin",
  category: "Real Estate",
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_URL,
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: SITE.defaultOgImage,
        width: 1280,
        height: 802,
        alt: "Raasta Realty, Dubai real estate consultancy",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SITE.defaultOgImage],
    site: "@raastarealty",
  },
  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: verificationOther,
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
    "apple-mobile-web-app-title": SITE.name,
  },
};

// One entity (Organization + RealEstateAgent) referenced by every other schema
// block on the site via @id. Facts come from src/lib/site.ts only.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["RealEstateAgent", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: SITE.logo },
      image: SITE.defaultOgImage,
      description: SITE.description,
      slogan: SITE.tagline,
      foundingDate: SITE.foundingDate,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "RERA ORN",
        value: SITE.orn,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.streetAddress,
        addressLocality: SITE.address.addressLocality,
        addressRegion: SITE.address.addressRegion,
        addressCountry: SITE.address.addressCountry,
      },
      ...(SITE.geo
        ? { geo: { "@type": "GeoCoordinates", ...SITE.geo } }
        : {}),
      ...(SITE.openingHours.length ? { openingHours: SITE.openingHours } : {}),
      hasMap: SITE.mapsUrl,
      telephone: SITE.phone,
      email: SITE.email,
      priceRange: "AED 500K - AED 50M+",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: SITE.phone,
          contactType: "sales",
          email: SITE.email,
          areaServed: ["AE", "IN", "GB", "SA", "PK"],
          availableLanguage: SITE.languages,
        },
        {
          "@type": "ContactPoint",
          telephone: SITE.landline,
          contactType: "customer service",
          areaServed: "AE",
        },
      ],
      knowsLanguage: SITE.languages,
      areaServed: SITE.areaServed.map((name) => ({ "@type": "Place", name })),
      knowsAbout: [
        "Dubai off-plan property",
        "Dubai real estate investment",
        "UAE Golden Visa through property",
        "NRI property investment in Dubai",
        "Dubai property payment plans",
        "Dubai rental yields",
      ],
      sameAs: SAME_AS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      inLanguage: "en-AE",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/properties?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

// Google Consent Mode v2 defaults. Must run before any Google tag.
// EEA / UK / Switzerland start "denied" (legal requirement there); everywhere
// else starts "granted". A stored choice from the banner overrides both.
const CONSENT_REGIONS = [
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE",
  "IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE",
  "GB","CH",
];
const consentDefaults = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;
var d={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500};
gtag('consent','default',Object.assign({region:${JSON.stringify(CONSENT_REGIONS)}},d));
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
try{var c=localStorage.getItem('rr_consent');if(c==='granted'||c==='denied'){gtag('consent','update',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c});}}catch(e){}
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',true);`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <Script id="consent-defaults" strategy="beforeInteractive">
          {consentDefaults}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800;900&family=Arsenal+SC:ital,wght@0,400;0,700;1,400;1,700&family=Amarna:ital,wght@0,100..700;1,100..700&family=Sacramento&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <GtmNoScript />
        <PostHogProvider>
          <ThemeContextProvider>{children}</ThemeContextProvider>
        </PostHogProvider>
        <MarketingPixels />
        <ConsentBanner />
      </body>
      {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
    </html>
  );
}
