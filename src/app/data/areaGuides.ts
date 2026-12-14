// Area guides (PLAN 5.2): /areas/[slug]
// Kept qualitative on prices on purpose: area prices move every quarter, and
// live listings below each guide show current numbers. Add per-area price
// ranges only from a dated source (DLD / Property Monitor) with `updated`.

import type { Guide, GuideProperty } from "./guides";

const loc = (p: GuideProperty) => `${p.title} ${p.location || ""}`;
const live = (p: GuideProperty) => p.status !== "sold";
const UPDATED = "2026-12-14";

const areaRelated = (self: string) =>
  [
    { href: "/areas/business-bay", label: "Business Bay guide" },
    { href: "/areas/jvc", label: "JVC guide" },
    { href: "/areas/dubai-hills", label: "Dubai Hills Estate guide" },
    { href: "/areas/dubai-south", label: "Dubai South guide" },
    { href: "/areas/dubai-land", label: "Dubailand guide" },
    { href: "/guides/off-plan-vs-ready", label: "Off-plan vs ready property" },
  ].filter((r) => r.href !== self);

function area(
  slug: string,
  name: string,
  g: Omit<Guide, "path" | "breadcrumb" | "updated" | "related" | "eyebrow" | "h1" | "h1Accent">,
): Guide {
  const path = `/areas/${slug}`;
  return {
    ...g,
    path,
    breadcrumb: [{ label: "Home", href: "/" }, { label: "Areas", href: "/areas" }, { label: name }],
    eyebrow: "Dubai area guide",
    h1: "Buying property in",
    h1Accent: name,
    updated: UPDATED,
    related: areaRelated(path),
  };
}

export const AREA_GUIDES: Guide[] = [
  area("business-bay", "Business Bay", {
    metaTitle: "Business Bay Property Guide: Apartments for Sale & Investing | Raasta Realty",
    metaDescription:
      "Buying in Business Bay, Dubai: who it suits, property types, rental demand, off-plan launches and costs. Live projects and advice from a RERA-licensed broker.",
    answer:
      "Business Bay is Dubai's central business district, next to Downtown Dubai and along the Dubai Water Canal. It is almost entirely apartments, from studios to penthouses, and suits investors who want strong rental demand from working professionals and short-stay visitors, plus walking access to Downtown and the Metro.",
    facts: [
      { value: "Freehold", label: "Open to all nationalities" },
      { value: "Apartments", label: "Main property type" },
      { value: "Metro", label: "Red Line station" },
      { value: "Downtown", label: "Next door" },
    ],
    sections: [
      {
        heading: "Who is Business Bay good for?",
        bullets: [
          "Investors who want tenants all year: offices, hotels and Downtown are within walking distance.",
          "Holiday-home investors: canal and Burj Khalifa views are popular with short-stay guests.",
          "Professionals who want to live close to work, with Metro and Sheikh Zayed Road access.",
        ],
      },
      {
        heading: "What can you buy in Business Bay?",
        paragraphs: [
          "Mostly apartments in high-rise towers, from studios to 3-bedroom units and penthouses, including several branded residences. Both ready buildings and new off-plan launches are available. Villas and townhouses are not typical here.",
        ],
      },
      {
        heading: "What should you check before buying?",
        bullets: [
          "Service charges, which vary a lot between towers. Ask for the latest RERA service-charge figure.",
          "View and floor: canal or Burj Khalifa views rent and resell for more.",
          "For off-plan: the developer's track record and the escrow-protected payment plan.",
        ],
      },
    ],
    propertiesHeading: "Projects in and around Business Bay",
    propertiesEmpty: "Ask us for current Business Bay launches and ready units.",
    matches: (p) => live(p) && /business bay/i.test(loc(p)),
    faqs: [
      { q: "Is Business Bay a good area to invest in?", a: "It is one of Dubai's most central areas, with steady rental demand from professionals and short-stay visitors. Returns depend on the building, view and service charges, so compare units carefully." },
      { q: "Can foreigners buy in Business Bay?", a: "Yes. Business Bay is a freehold area, so any nationality can buy and get a title deed in their own name." },
      { q: "Is there a Metro station in Business Bay?", a: "Yes, Business Bay station is on the Dubai Metro Red Line." },
    ],
    whatsappText: "Hi Raasta Realty, I'm interested in property in Business Bay.",
    defaultBudget: "1M - 2M",
  }),

  area("jvc", "JVC", {
    metaTitle: "JVC Dubai Property Guide: Apartments & Townhouses for Sale | Raasta Realty",
    metaDescription:
      "Buying in Jumeirah Village Circle (JVC): affordable apartments and townhouses, rental demand, off-plan launches and what to check. Advice from a RERA-licensed broker.",
    answer:
      "Jumeirah Village Circle (JVC) is a family-friendly, mid-priced community between Al Khail Road and Sheikh Mohammed Bin Zayed Road. It has one of Dubai's widest choices of affordable studios and 1-bedroom apartments, plus townhouses and villas, and steady rental demand, which makes it popular with first-time investors.",
    facts: [
      { value: "Freehold", label: "Open to all nationalities" },
      { value: "Studio–3BR", label: "Apartments" },
      { value: "Townhouses", label: "And villas too" },
      { value: "Mid-market", label: "Price band" },
    ],
    sections: [
      {
        heading: "Who is JVC good for?",
        bullets: [
          "First-time investors looking for a lower entry price.",
          "Families who want parks, schools and community feel at a mid-range budget.",
          "Buyers who want new off-plan launches with payment plans.",
        ],
      },
      {
        heading: "What can you buy in JVC?",
        paragraphs: [
          "Low- and mid-rise apartment buildings make up most of JVC, alongside townhouses and villas in the inner circles. Many new buildings are launched off-plan by mid-sized developers, so the choice of payment plans is wide.",
        ],
      },
      {
        heading: "What should you check before buying in JVC?",
        bullets: [
          "Supply: many new buildings are being completed, so pick well-built, well-located projects to stand out to tenants.",
          "The developer's delivery record on earlier JVC projects.",
          "Traffic and access from your building to the main roads.",
        ],
      },
    ],
    propertiesHeading: "Projects in JVC",
    propertiesEmpty: "New JVC launches come often. Ask us for the current list with payment plans.",
    matches: (p) => live(p) && /\bjvc\b|jumeirah village/i.test(loc(p)),
    faqs: [
      { q: "Is JVC a good place to buy property?", a: "JVC is one of Dubai's most popular mid-market areas, with affordable entry prices and steady rental demand. Choose the building carefully, as new supply is high." },
      { q: "What does JVC stand for?", a: "JVC stands for Jumeirah Village Circle, a master community in the Al Barsha South area of Dubai." },
      { q: "Can I get a visa by buying in JVC?", a: "A property worth AED 750,000 or more can qualify you for a 2-year residence visa, and AED 2 million or more for the 10-year Golden Visa." },
    ],
    whatsappText: "Hi Raasta Realty, I'm interested in property in JVC.",
    defaultBudget: "700K - 1M",
  }),

  area("dubai-hills", "Dubai Hills Estate", {
    metaTitle: "Dubai Hills Estate Property Guide: Villas & Apartments | Raasta Realty",
    metaDescription:
      "Buying in Dubai Hills Estate by Emaar: villas, townhouses and apartments around the golf course, Dubai Hills Mall and park. Live projects and advice.",
    answer:
      "Dubai Hills Estate is a large master community by Emaar and Meraas, built around an 18-hole championship golf course, Dubai Hills Park and Dubai Hills Mall. It offers apartments, townhouses and villas, and suits families and long-term investors who want an established, green community close to Downtown.",
    facts: [
      { value: "Emaar", label: "Master developer" },
      { value: "Golf", label: "18-hole course" },
      { value: "Mall", label: "Dubai Hills Mall" },
      { value: "All types", label: "Apartments to villas" },
    ],
    sections: [
      {
        heading: "Who is Dubai Hills Estate good for?",
        bullets: [
          "Families: schools, a hospital, parks and the mall are inside the community.",
          "End-users and investors who want an Emaar-built, established area.",
          "Buyers who want a villa or townhouse within a short drive of Downtown Dubai.",
        ],
      },
      {
        heading: "What can you buy in Dubai Hills Estate?",
        paragraphs: [
          "Apartments near the mall and park, townhouses and villas in gated neighbourhoods, and large mansions on the golf course. Emaar regularly launches new off-plan phases here.",
        ],
      },
      {
        heading: "What should you check before buying?",
        bullets: [
          "Which neighbourhood: golf-course and park-facing units carry a premium.",
          "Handover date for off-plan phases, and the payment schedule.",
          "Service charges, especially for villas with shared facilities.",
        ],
      },
    ],
    propertiesHeading: "Projects in Dubai Hills Estate",
    propertiesEmpty: "Ask us for the latest Emaar launches in Dubai Hills Estate.",
    matches: (p) => live(p) && /dubai hills/i.test(loc(p)),
    faqs: [
      { q: "Who developed Dubai Hills Estate?", a: "Dubai Hills Estate is a joint development by Emaar Properties and Meraas." },
      { q: "Is Dubai Hills Estate good for families?", a: "Yes. It has schools, a hospital, Dubai Hills Park, a golf course and Dubai Hills Mall within the community." },
      { q: "Can I buy off-plan in Dubai Hills Estate?", a: "Yes. Emaar releases new apartment and villa phases regularly, usually with payment plans spread over construction." },
    ],
    whatsappText: "Hi Raasta Realty, I'm interested in property in Dubai Hills Estate.",
    defaultBudget: "1M - 2M",
  }),

  area("dubai-south", "Dubai South", {
    metaTitle: "Dubai South Property Guide: Off-Plan near Al Maktoum Airport | Raasta Realty",
    metaDescription:
      "Buying in Dubai South and Expo City: affordable off-plan apartments and townhouses near Al Maktoum International Airport, long-term growth and what to check.",
    answer:
      "Dubai South is a master-planned city around Al Maktoum International Airport and Expo City Dubai. The government plans to expand Al Maktoum into Dubai's main airport, which is why many investors buy here for long-term growth. It offers some of Dubai's more affordable new apartments and townhouses, mostly off-plan.",
    facts: [
      { value: "DWC", label: "Al Maktoum Airport" },
      { value: "Expo City", label: "Next door" },
      { value: "Off-plan", label: "Mostly new launches" },
      { value: "Long-term", label: "Growth play" },
    ],
    sections: [
      {
        heading: "Why are investors buying in Dubai South?",
        bullets: [
          "The planned expansion of Al Maktoum International Airport, set to become Dubai's main airport over the coming years.",
          "Expo City Dubai and the logistics and business zones around it.",
          "Lower entry prices than central Dubai, with modern master planning.",
        ],
      },
      {
        heading: "What can you buy in Dubai South?",
        paragraphs: [
          "Apartments, townhouses and villas, mostly from new off-plan launches by Emaar (Emaar South), Dubai South Properties and other developers, plus residences in Expo City.",
        ],
      },
      {
        heading: "What should you check before buying?",
        bullets: [
          "Your time horizon: much of the growth depends on projects finishing over several years.",
          "Distance from your project to the Metro, Expo City and the airport.",
          "Rental demand today versus at handover.",
        ],
      },
    ],
    propertiesHeading: "Projects in Dubai South & Expo City",
    propertiesEmpty: "Ask us for current Dubai South and Expo City launches.",
    matches: (p) => live(p) && /dubai south|expo city|emaar south/i.test(loc(p)),
    faqs: [
      { q: "Is Dubai South a good investment?", a: "It suits buyers with a longer time horizon who want to benefit from the planned airport expansion and new infrastructure. Short-term rental demand is lower than in central areas." },
      { q: "Is Expo City part of Dubai South?", a: "Expo City Dubai sits within the wider Dubai South district, next to Al Maktoum International Airport." },
      { q: "Can foreigners buy in Dubai South?", a: "Yes. Dubai South has freehold areas where any nationality can buy." },
    ],
    whatsappText: "Hi Raasta Realty, I'm interested in property in Dubai South.",
    defaultBudget: "700K - 1M",
  }),

  area("dubai-land", "Dubailand", {
    metaTitle: "Dubailand Property Guide: Affordable Villas & Townhouses | Raasta Realty",
    metaDescription:
      "Buying in Dubailand: communities like Arjan, Majan, Villanova and DAMAC Hills 2, affordable townhouses and villas, off-plan launches and what to check.",
    answer:
      "Dubailand is one of Dubai's largest districts, made up of many separate communities such as Arjan, Majan, Villanova and DAMAC Hills 2. It is known for more affordable townhouses and villas and a steady flow of off-plan launches, and suits families and investors who want more space for the budget.",
    facts: [
      { value: "Large", label: "Many communities" },
      { value: "Villas", label: "And townhouses" },
      { value: "Off-plan", label: "Frequent launches" },
      { value: "Family", label: "Space for budget" },
    ],
    sections: [
      {
        heading: "Which communities are in Dubailand?",
        paragraphs: [
          "Dubailand covers a big area off Al Ain Road and Emirates Road. Well-known communities include Arjan, Majan, Living Legends, Villanova and DAMAC Hills 2, along with attractions such as Global Village.",
        ],
      },
      {
        heading: "Who is Dubailand good for?",
        bullets: [
          "Families wanting a townhouse or villa at a lower price than central Dubai.",
          "Investors looking at new master-planned communities with payment plans.",
          "Buyers happy to drive: most communities are car-dependent.",
        ],
      },
      {
        heading: "What should you check before buying?",
        bullets: [
          "Which community: quality, maturity and rental demand vary a lot across Dubailand.",
          "Completion status of schools, shops and road links near your project.",
          "The developer's delivery record and the payment plan.",
        ],
      },
    ],
    propertiesHeading: "Projects in Dubailand",
    propertiesEmpty: "Ask us for current Dubailand villa and townhouse launches.",
    matches: (p) => live(p) && /dubai ?land|arjan|majan|villanova|damac hills 2/i.test(loc(p)),
    faqs: [
      { q: "Is Dubailand a good place to live?", a: "It suits families who want more space for the money. Each community is different, so compare amenities, access and maturity before choosing." },
      { q: "Can I buy a villa in Dubailand on a payment plan?", a: "Yes. Many Dubailand villa and townhouse projects are sold off-plan with instalments during construction." },
    ],
    whatsappText: "Hi Raasta Realty, I'm interested in property in Dubailand.",
    defaultBudget: "2M - 5M",
  }),
];
