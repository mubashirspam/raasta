// Developer hubs (PLAN 5.3): /developers/[slug]
// Facts kept to well-established, public company information. No claims of
// "official partner" status: add that only once the broker listing (PLAN 8.5)
// is confirmed.

import type { Guide, GuideProperty } from "./guides";

const text = (p: GuideProperty) => `${p.title} ${p.location || ""}`;
const live = (p: GuideProperty) => p.status !== "sold";
const UPDATED = "2026-12-14";

const devRelated = (self: string) =>
  [
    { href: "/developers/emaar", label: "Emaar projects" },
    { href: "/developers/damac", label: "DAMAC projects" },
    { href: "/developers/sobha", label: "Sobha projects" },
    { href: "/developers/danube", label: "Danube projects" },
    { href: "/guides/off-plan-vs-ready", label: "Off-plan vs ready property" },
  ].filter((r) => r.href !== self);

function developer(
  slug: string,
  name: string,
  g: Omit<Guide, "path" | "breadcrumb" | "updated" | "related" | "eyebrow" | "h1" | "h1Accent">,
): Guide {
  const path = `/developers/${slug}`;
  return {
    ...g,
    path,
    breadcrumb: [{ label: "Home", href: "/" }, { label: "Developers", href: "/developers" }, { label: name }],
    eyebrow: "Developer guide",
    h1: `${name}`,
    h1Accent: "projects in Dubai",
    updated: UPDATED,
    related: devRelated(path),
  };
}

const commonChecks = [
  "The project is registered with RERA and payments go into its escrow account.",
  "The payment plan: how much during construction, on handover and after handover.",
  "The handover date in the sale agreement (SPA), and what happens if it is late.",
  "Service charges you will pay once the building is complete.",
];

export const DEVELOPER_GUIDES: Guide[] = [
  developer("emaar", "Emaar", {
    metaTitle: "Emaar Off-Plan Projects & New Launches in Dubai | Raasta Realty",
    metaDescription:
      "Buy Emaar property in Dubai: new launches in Dubai Hills Estate, Dubai Creek Harbour, Emaar Beachfront, Expo City and more. Payment plans and advice.",
    answer:
      "Emaar Properties is Dubai's best-known developer, behind Burj Khalifa, The Dubai Mall and Downtown Dubai. Its master communities include Dubai Hills Estate, Dubai Creek Harbour, Emaar Beachfront, Arabian Ranches and The Valley. Emaar launches new off-plan phases often, usually with payment plans spread over construction.",
    facts: [
      { value: "1997", label: "Founded" },
      { value: "DFM", label: "Listed company" },
      { value: "Downtown", label: "Signature community" },
      { value: "Off-plan", label: "Frequent launches" },
    ],
    sections: [
      {
        heading: "Where does Emaar build in Dubai?",
        bullets: [
          "Downtown Dubai and Dubai Creek Harbour: city apartments.",
          "Dubai Hills Estate: apartments, townhouses and villas around a golf course.",
          "Emaar Beachfront: waterfront apartments between Dubai Marina and Palm Jumeirah.",
          "Arabian Ranches, The Valley and Emaar South: family villas and townhouses.",
        ],
      },
      {
        heading: "Why do buyers choose Emaar?",
        paragraphs: [
          "Emaar's communities are known for their master planning, finish quality and strong resale and rental demand. Launches can sell out fast, so it helps to register interest before the release.",
        ],
      },
      { heading: "What should you check before buying an Emaar project?", bullets: commonChecks },
    ],
    propertiesHeading: "Emaar projects we're selling now",
    propertiesEmpty: "Ask us to register your interest for the next Emaar launch.",
    matches: (p) => live(p) && /emaar/i.test(text(p)),
    faqs: [
      { q: "Can I buy Emaar property through Raasta Realty?", a: "Yes. Raasta Realty (RERA ORN 49429) sells Emaar off-plan and ready property and helps with booking, payment plans and paperwork." },
      { q: "Does it cost more to buy an Emaar launch through a broker?", a: "For new launches, buyers normally pay the developer's price. Ask us for the exact cost sheet of the unit you want." },
      { q: "Which Emaar communities have villas?", a: "Dubai Hills Estate, Arabian Ranches, The Valley and Emaar South all have villas or townhouses." },
    ],
    whatsappText: "Hi Raasta Realty, please send me Emaar project options.",
    defaultBudget: "1M - 2M",
  }),

  developer("damac", "DAMAC", {
    metaTitle: "DAMAC Off-Plan Projects in Dubai: DAMAC Islands, Lagoons & More | Raasta Realty",
    metaDescription:
      "Buy DAMAC property in Dubai: DAMAC Islands, DAMAC Lagoons, DAMAC Hills and branded residences. Payment plans, prices and advice from a RERA-licensed broker.",
    answer:
      "DAMAC Properties, founded in 2002 by Hussain Sajwani, is one of Dubai's largest private developers. It is known for themed villa communities such as DAMAC Hills, DAMAC Lagoons and DAMAC Islands, and for branded residences created with fashion and luxury brands. Many DAMAC projects come with long payment plans.",
    facts: [
      { value: "2002", label: "Founded" },
      { value: "Villas", label: "Themed communities" },
      { value: "Branded", label: "Residences" },
      { value: "Plans", label: "Long payment plans" },
    ],
    sections: [
      {
        heading: "Which DAMAC communities can you buy in?",
        bullets: [
          "DAMAC Hills: villas and apartments around the Trump International Golf Club.",
          "DAMAC Hills 2: more affordable townhouses and villas.",
          "DAMAC Lagoons and DAMAC Islands: water-themed villa and townhouse communities.",
          "Branded tower projects in Business Bay, Dubai Marina and other central areas.",
        ],
      },
      { heading: "What should you check before buying a DAMAC project?", bullets: commonChecks },
    ],
    propertiesHeading: "DAMAC projects we're selling now",
    propertiesEmpty: "Ask us for current DAMAC launches and payment plans.",
    matches: (p) => live(p) && /damac/i.test(text(p)),
    faqs: [
      { q: "What is DAMAC Islands?", a: "DAMAC Islands is a DAMAC villa and townhouse community in Dubailand, themed around tropical islands, sold off-plan with a payment plan." },
      { q: "Can I buy DAMAC property through Raasta Realty?", a: "Yes. We help you compare DAMAC projects, units and payment plans, and handle the booking." },
    ],
    whatsappText: "Hi Raasta Realty, please send me DAMAC project options.",
    defaultBudget: "2M - 5M",
  }),

  developer("sobha", "Sobha", {
    metaTitle: "Sobha Realty Projects in Dubai: Sobha Hartland & More | Raasta Realty",
    metaDescription:
      "Buy Sobha Realty property in Dubai: Sobha Hartland, Sobha Hartland II, Sobha One and new launches. Build quality, payment plans and advice.",
    answer:
      "Sobha Realty was founded by P.N.C. Menon and is known for building its projects in-house, from design to construction, which gives it close control over finish quality. Its main Dubai community is Sobha Hartland in Mohammed Bin Rashid City, with apartments, townhouses and villas close to Downtown Dubai.",
    facts: [
      { value: "In-house", label: "Design & construction" },
      { value: "Hartland", label: "Main community" },
      { value: "MBR City", label: "Location" },
      { value: "All types", label: "Apartments to villas" },
    ],
    sections: [
      {
        heading: "Where does Sobha build in Dubai?",
        bullets: [
          "Sobha Hartland and Sobha Hartland II in Mohammed Bin Rashid City.",
          "Sobha One and other tower projects near Ras Al Khor and Dubai Creek.",
          "New master communities launched in other parts of Dubai.",
        ],
      },
      { heading: "What should you check before buying a Sobha project?", bullets: commonChecks },
    ],
    propertiesHeading: "Sobha projects we're selling now",
    propertiesEmpty: "Ask us for the latest Sobha launches and payment plans.",
    matches: (p) => live(p) && /sobha/i.test(text(p)),
    faqs: [
      { q: "Where is Sobha Hartland?", a: "Sobha Hartland is in Mohammed Bin Rashid City, a short drive from Downtown Dubai and Business Bay." },
      { q: "Can I buy Sobha property through Raasta Realty?", a: "Yes. We help with Sobha off-plan and ready units, from choosing a unit to booking and paperwork." },
    ],
    whatsappText: "Hi Raasta Realty, please send me Sobha project options.",
    defaultBudget: "1M - 2M",
  }),

  developer("danube", "Danube", {
    metaTitle: "Danube Properties Projects in Dubai & 1% Payment Plans | Raasta Realty",
    metaDescription:
      "Buy Danube Properties projects in Dubai: affordable off-plan apartments and townhouses, 1% monthly payment plans and furnished units. Live projects and advice.",
    answer:
      "Danube Properties, part of the Danube Group founded by Rizwan Sajan, is known for affordable off-plan apartments in Dubai, often sold furnished and with a 1% monthly payment plan. Its projects are popular with first-time and overseas buyers who want small monthly instalments.",
    facts: [
      { value: "1%", label: "Monthly payment plans" },
      { value: "Furnished", label: "Many units" },
      { value: "Affordable", label: "Price band" },
      { value: "Off-plan", label: "Main focus" },
    ],
    sections: [
      {
        heading: "How does a 1% monthly payment plan work?",
        paragraphs: [
          "You pay a down payment at booking, then about 1% of the price every month during construction, and sometimes after handover too. It keeps monthly costs low, but check the total amount due at handover and plan for it.",
        ],
      },
      { heading: "What should you check before buying a Danube project?", bullets: commonChecks },
    ],
    propertiesHeading: "Danube projects we're selling now",
    propertiesEmpty: "Ask us for current Danube launches.",
    matches: (p) => live(p) && /danube/i.test(text(p)),
    faqs: [
      { q: "Is the Danube 1% payment plan really 1% a month?", a: "The monthly instalment is about 1% of the price, but there is also a down payment and usually a larger payment around handover. We give you the full schedule before booking." },
    ],
    whatsappText: "Hi Raasta Realty, please send me Danube project options.",
    defaultBudget: "700K - 1M",
  }),
];
