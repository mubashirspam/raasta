// Content for the SEO / AEO "hub" pages (PLAN Phase 5 + Phase 6 formatting).
// Each guide opens with a short direct answer (what AI tools quote), uses
// question-style headings, and lists live Sanity properties that match.
//
// Rules and fees change: keep `updated` current and re-check the facts in
// "Golden Visa", "NRI" and "costs" sections at least every quarter.

export type GuideProperty = {
  _id: string;
  title: string;
  slug?: { current?: string };
  price?: number;
  bedrooms?: number;
  paymentPlan?: string;
  propertyType?: string;
  status?: string;
  location?: string;
  mainImage?: { asset?: { url?: string } };
};

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type Guide = {
  path: string;
  breadcrumb: { label: string; href?: string }[];
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  answer: string;
  updated: string; // ISO date, shown as "Last updated" and used in schema
  facts: { value: string; label: string }[];
  sections: GuideSection[];
  propertiesHeading: string;
  propertiesEmpty: string;
  matches: (p: GuideProperty) => boolean;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  whatsappText: string;
  defaultBudget: string;
};

const isSharjah = (p: GuideProperty) => /sharjah/i.test(p.location || "");

export const GOLDEN_VISA: Guide = {
  path: "/golden-visa-dubai-property",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Golden Visa property" }],
  metaTitle: "Golden Visa Property in Dubai: AED 2M Rules & Projects | Raasta Realty",
  metaDescription:
    "How to get the 10-year UAE Golden Visa by buying property in Dubai: the AED 2 million rule, off-plan and mortgage options, costs and qualifying projects.",
  eyebrow: "UAE Golden Visa",
  h1: "Golden Visa property",
  h1Accent: "in Dubai",
  answer:
    "You can apply for the 10-year UAE Golden Visa by owning property in Dubai worth at least AED 2 million. The value can come from one property or several, off-plan property from approved developers can qualify, and mortgaged property is accepted. The visa lets you sponsor your family and has no minimum-stay rule.",
  updated: "2026-12-14",
  facts: [
    { value: "AED 2M", label: "Minimum property value" },
    { value: "10 years", label: "Visa validity, renewable" },
    { value: "Family", label: "Spouse & children can be sponsored" },
    { value: "4%", label: "DLD transfer fee" },
  ],
  sections: [
    {
      heading: "Who qualifies for the Golden Visa through property?",
      paragraphs: [
        "Any buyer, of any nationality, whose Dubai property is worth AED 2 million or more. The value is the price on the title deed or the Oqood (the off-plan contract registered with the Dubai Land Department).",
      ],
      bullets: [
        "One property, or several properties that add up to AED 2 million.",
        "Ready or off-plan, as long as the off-plan developer is approved by the Dubai Land Department.",
        "Mortgaged property can qualify. The bank will need to issue a letter (NOC) for the application.",
        "Jointly owned property: each owner's share generally needs to meet the threshold, with some exceptions for married couples.",
      ],
    },
    {
      heading: "What is the cheaper option: the 2-year property investor visa?",
      paragraphs: [
        "If your budget is below AED 2 million, Dubai also offers a renewable 2-year residence visa for property owners. The usual minimum property value is AED 750,000. It is a good stepping stone: you can buy now and add property later to reach the Golden Visa threshold.",
      ],
    },
    {
      heading: "How does the process work, step by step?",
      bullets: [
        "Pick a qualifying property. We check the developer approval and the registered value before you pay.",
        "Pay the booking amount and sign the sale agreement (SPA).",
        "Register the sale with the Dubai Land Department and get your title deed or Oqood.",
        "Apply for the Golden Visa through the DLD / ICP channels, then complete the medical test and Emirates ID biometrics.",
        "Add your spouse and children to your visa.",
      ],
    },
    {
      heading: "What does buying a AED 2 million property cost in total?",
      table: {
        head: ["Cost", "Typical amount", "Notes"],
        rows: [
          ["DLD transfer / Oqood fee", "4% of the price", "AED 80,000 on AED 2M"],
          ["Title deed / registration admin", "Around AED 4,000–5,000", "Depends on property type"],
          ["Mortgage registration (if any)", "0.25% of the loan", "Plus bank fees"],
          ["Golden Visa application", "Government fees", "Medical and Emirates ID are extra"],
        ],
      },
      paragraphs: [
        "Fees are set by the government and change from time to time. We send you an exact cost sheet for your chosen property before you commit.",
      ],
    },
  ],
  propertiesHeading: "Dubai projects at AED 2M and above",
  propertiesEmpty:
    "Our live listings change every week. Ask us for the current Golden Visa-eligible projects.",
  matches: (p) => (p.price || 0) >= 2_000_000 && !isSharjah(p) && p.status !== "sold",
  faqs: [
    {
      q: "Can I get a Golden Visa with off-plan property in Dubai?",
      a: "Yes. Off-plan property worth AED 2 million or more can qualify if the developer is approved by the Dubai Land Department. Your registered Oqood value is what counts.",
    },
    {
      q: "Can I get a Golden Visa if my property is mortgaged?",
      a: "Yes. Mortgaged property is accepted. You will need a letter (NOC) from your bank as part of the application.",
    },
    {
      q: "Do I have to live in the UAE to keep the Golden Visa?",
      a: "No. Unlike a standard residence visa, the Golden Visa does not lapse if you stay outside the UAE for more than six months.",
    },
    {
      q: "Does property in Sharjah count for the Dubai Golden Visa?",
      a: "The Dubai Land Department route covers property in Dubai. Other emirates have their own rules, so ask us before buying outside Dubai if the visa is your goal.",
    },
    {
      q: "Can Raasta Realty help with the Golden Visa application?",
      a: "Yes. Raasta Realty (RERA ORN 49429) helps you choose a qualifying property and guides you through registration and the visa paperwork.",
    },
  ],
  related: [
    { href: "/nri-investment-dubai", label: "Buying Dubai property from India" },
    { href: "/properties/under-1-million-aed", label: "Property under AED 1 million" },
    { href: "/properties", label: "All off-plan & ready projects" },
    { href: "/rera", label: "Our RERA licence" },
  ],
  whatsappText: "Hi Raasta Realty, I'd like Golden Visa property options in Dubai.",
  defaultBudget: "2M - 5M",
};

export const NRI: Guide = {
  path: "/nri-investment-dubai",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "NRI investors" }],
  metaTitle: "Buy Property in Dubai from India: NRI Guide 2027 | Raasta Realty",
  metaDescription:
    "How Indians and NRIs buy property in Dubai: who can buy, sending money under LRS, payment plans, taxes in India and the UAE, and buying remotely.",
  eyebrow: "For Indian & NRI buyers",
  h1: "Buy Dubai property",
  h1Accent: "from India",
  answer:
    "Indian citizens can buy freehold property in Dubai, whether they live in India, the UAE or anywhere else. Resident Indians usually send money under the RBI's Liberalised Remittance Scheme (up to USD 250,000 per person per financial year), and NRIs can pay from their overseas income. The whole purchase can be done remotely, with a power of attorney if needed.",
  updated: "2026-12-14",
  facts: [
    { value: "Freehold", label: "Full ownership for Indians" },
    { value: "USD 250K", label: "LRS limit / person / year" },
    { value: "0%", label: "UAE income tax on rent" },
    { value: "Remote", label: "Buy without travelling" },
  ],
  sections: [
    {
      heading: "Can Indians buy property in Dubai?",
      paragraphs: [
        "Yes. Foreigners, including Indian passport holders, can buy freehold property in Dubai's designated freehold areas, such as Business Bay, Dubai Hills Estate, JVC, Dubai Marina and Dubai South. You get a title deed in your own name from the Dubai Land Department.",
      ],
    },
    {
      heading: "How do I send money from India to buy Dubai property?",
      bullets: [
        "Resident Indians: use the Liberalised Remittance Scheme (LRS) through your bank, up to USD 250,000 per person per financial year. Family members can each use their own limit.",
        "Tax Collected at Source (TCS) may be charged on remittances above the yearly threshold. It is not an extra tax: you can claim it back against your income tax.",
        "NRIs living abroad: pay from your overseas income or savings.",
        "Off-plan payment plans spread the price over the construction period, which makes the yearly LRS limit easier to manage.",
      ],
    },
    {
      heading: "What taxes apply in India and the UAE?",
      paragraphs: [
        "The UAE has no personal income tax on rental income and no capital gains tax for individuals. If you are tax-resident in India, you are taxed on worldwide income, so Dubai rent and sale profits must be declared in your Indian return, including the foreign assets schedule. The India–UAE tax treaty helps avoid double taxation.",
        "Speak to your chartered accountant before you buy. We are happy to share documents your CA asks for.",
      ],
    },
    {
      heading: "Can I buy without travelling to Dubai?",
      bullets: [
        "Video viewings of the project, show apartment or unit.",
        "Digital signing of the booking form and sale agreement for most developers.",
        "A power of attorney (attested in India) if someone needs to sign in person for you.",
        "Title deed or Oqood is issued in your name and sent to you digitally.",
      ],
    },
    {
      heading: "Can NRIs get a mortgage in Dubai?",
      paragraphs: [
        "Yes. UAE banks lend to non-residents, usually with a bigger down payment than for UAE residents. Indian banks generally cannot finance property abroad, so most buyers from India use an off-plan payment plan or a UAE mortgage.",
      ],
    },
  ],
  propertiesHeading: "Popular projects with our Indian buyers",
  propertiesEmpty: "Ask us for current projects that fit your budget and payment plan.",
  matches: (p) => p.status !== "sold",
  faqs: [
    {
      q: "Is buying property in Dubai legal for Indians under FEMA?",
      a: "Yes. Resident Indians can buy property abroad using the Liberalised Remittance Scheme, within the yearly limit set by the RBI. Keep your bank's remittance records and declare the property in your Indian tax return.",
    },
    {
      q: "Do I get a UAE visa if I buy property in Dubai?",
      a: "Property worth AED 750,000 or more can make you eligible for a 2-year investor visa, and AED 2 million or more for the 10-year Golden Visa.",
    },
    {
      q: "Which languages do your agents speak?",
      a: "Our team speaks English, Hindi, Urdu, Malayalam and Arabic, so you can talk to us in the language you are comfortable with.",
    },
    {
      q: "Can I rent out my Dubai property while I live in India?",
      a: "Yes. Many owners use a property management company to find tenants and collect rent. Rental income is tax-free in the UAE but taxable in India if you are an Indian tax resident.",
    },
  ],
  related: [
    { href: "/golden-visa-dubai-property", label: "Golden Visa through property" },
    { href: "/properties/under-1-million-aed", label: "Property under AED 1 million" },
    { href: "/team", label: "Meet our multilingual team" },
    { href: "/properties", label: "All projects" },
  ],
  whatsappText: "Hi Raasta Realty, I'm in India and want to buy property in Dubai.",
  defaultBudget: "700K - 1M",
};

export const UNDER_1M: Guide = {
  path: "/properties/under-1-million-aed",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "Under AED 1 million" },
  ],
  metaTitle: "Property Under AED 1 Million in Dubai & Sharjah | Raasta Realty",
  metaDescription:
    "Affordable studios and 1-bedroom apartments under AED 1 million in Dubai and Sharjah: best areas, off-plan payment plans, total buying costs and visa options.",
  eyebrow: "Affordable property",
  h1: "Property under",
  h1Accent: "AED 1 million",
  answer:
    "Under AED 1 million you can buy a studio or 1-bedroom apartment in areas such as JVC, Arjan, Dubai South, Dubailand and International City, or larger homes in Sharjah. Off-plan projects usually ask for 10–20% upfront and spread the rest over construction. A property of AED 750,000 or more can also qualify you for a 2-year UAE residence visa.",
  updated: "2026-12-14",
  facts: [
    { value: "10–20%", label: "Typical off-plan down payment" },
    { value: "AED 750K", label: "Minimum for 2-year visa" },
    { value: "4%", label: "DLD transfer fee (Dubai)" },
    { value: "Studio–1BR", label: "Typical unit size" },
  ],
  sections: [
    {
      heading: "Which areas have property under AED 1 million?",
      table: {
        head: ["Area", "What you can usually find", "Good for"],
        rows: [
          ["Jumeirah Village Circle (JVC)", "Studios, 1-bed apartments", "Rental demand, central location"],
          ["Arjan & Dubailand", "Studios, 1-bed apartments", "New off-plan launches"],
          ["Dubai South", "Studios, 1-bed apartments", "Long-term growth near Al Maktoum Airport"],
          ["International City", "Studios, 1-bed ready units", "Lowest entry prices"],
          ["Sharjah", "1–2 bed apartments", "More space for the budget"],
        ],
      },
      paragraphs: [
        "Prices depend on the project, floor and view. Tell us your budget and we will send the current options in each area.",
      ],
    },
    {
      heading: "Off-plan or ready: which is better on a small budget?",
      paragraphs: [
        "Off-plan needs less money upfront and is paid in instalments, often with post-handover plans. Ready property costs more on day one but can be rented out straight away. If you need rental income now, choose ready. If you want to spread payments, choose off-plan.",
      ],
    },
    {
      heading: "What are the extra costs on a AED 900,000 apartment?",
      table: {
        head: ["Cost", "Approx. amount"],
        rows: [
          ["DLD transfer / Oqood fee (4%)", "AED 36,000"],
          ["Registration admin fees", "Around AED 4,000–5,000"],
          ["Mortgage costs (if any)", "0.25% of loan + bank fees"],
        ],
      },
      paragraphs: ["Sharjah uses its own registration fees, which we confirm per project."],
    },
    {
      heading: "Can I get a mortgage under AED 1 million?",
      paragraphs: [
        "Yes. For a first home under AED 5 million, expat residents typically need a 20% down payment, and non-residents usually more. Off-plan properties are normally bought on the developer's payment plan instead.",
      ],
    },
  ],
  propertiesHeading: "Current projects under AED 1 million",
  propertiesEmpty:
    "New affordable launches come every month. Send us your budget and we will share what's available now.",
  matches: (p) => (p.price || 0) > 0 && (p.price || 0) <= 1_000_000 && p.status !== "sold",
  faqs: [
    {
      q: "What is the cheapest area to buy property in Dubai?",
      a: "International City, Dubailand, Arjan, Dubai South and JVC have some of the lowest entry prices in Dubai, mostly studios and 1-bedroom apartments.",
    },
    {
      q: "Can I buy a property in Dubai with a 10% down payment?",
      a: "Yes, many off-plan projects ask for 10% or less at booking, with the rest paid during construction and sometimes after handover. A mortgage on ready property usually needs at least 20%.",
    },
    {
      q: "Do I get a visa with a property under AED 1 million?",
      a: "A property worth AED 750,000 or more can make you eligible for a renewable 2-year residence visa. The 10-year Golden Visa needs AED 2 million.",
    },
  ],
  related: [
    { href: "/golden-visa-dubai-property", label: "Golden Visa property (AED 2M+)" },
    { href: "/nri-investment-dubai", label: "Buying from India" },
    { href: "/properties", label: "All projects" },
  ],
  whatsappText: "Hi Raasta Realty, I'm looking for property under AED 1 million.",
  defaultBudget: "700K - 1M",
};

export const AFFORDABLE_OFFPLAN: Guide = {
  path: "/properties/affordable-off-plan",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "Affordable off-plan" },
  ],
  metaTitle: "Affordable Off-Plan Projects in Dubai: Low Down Payment | Raasta Realty",
  metaDescription:
    "Affordable off-plan property in Dubai with 10–20% down payments, 1% monthly and post-handover plans. Where to buy, total costs and how buyers are protected.",
  eyebrow: "Affordable off-plan",
  h1: "Affordable off-plan",
  h1Accent: "projects in Dubai",
  answer:
    "Affordable off-plan projects in Dubai usually start with a 10–20% down payment, then spread the rest over construction, through monthly (often 1%) or milestone instalments, sometimes continuing after handover. Areas with the most launches at lower prices include JVC, Arjan, Dubailand and Dubai South. Your payments go into a RERA-controlled escrow account.",
  updated: "2026-12-14",
  facts: [
    { value: "10–20%", label: "Typical down payment" },
    { value: "1%/month", label: "Common instalment plan" },
    { value: "Escrow", label: "Payments protected by RERA" },
    { value: "4%", label: "Oqood (DLD) fee" },
  ],
  sections: [
    {
      heading: "Which payment plans are common?",
      table: {
        head: ["Plan", "How it works", "Good for"],
        rows: [
          ["Construction-linked (e.g. 60/40)", "Pay 60% during construction, 40% at handover", "Buyers who will have savings or a mortgage at handover"],
          ["1% monthly", "Down payment, then about 1% of the price each month", "Small, steady monthly budgets"],
          ["Post-handover (PHPP)", "Part of the price is paid after you get the keys", "Investors who want rent to help pay"],
        ],
      },
    },
    {
      heading: "How are off-plan buyers protected?",
      bullets: [
        "Every off-plan project must be registered with RERA before it is sold.",
        "Your payments go into the project's escrow account, which the developer can draw on only as construction progresses.",
        "Your purchase is registered with the Dubai Land Department (Oqood), which records you as the buyer.",
      ],
    },
    {
      heading: "What does an off-plan purchase cost on top of the price?",
      paragraphs: [
        "The main extra cost is the 4% Oqood (DLD registration) fee, plus a small admin fee. Some developers run offers that pay part of the DLD fee for you. We include all of this in the cost sheet we send you.",
      ],
    },
  ],
  propertiesHeading: "Off-plan projects with low entry prices",
  propertiesEmpty: "Send us your budget and we'll share current affordable launches.",
  matches: (p) => p.status === "offplan" && (p.price || 0) > 0 && (p.price || 0) <= 1_700_000,
  faqs: [
    {
      q: "What is the minimum down payment for off-plan property in Dubai?",
      a: "Most projects ask for 10–20% at booking. Some run promotions with lower down payments, so compare the full payment schedule, not only the first payment.",
    },
    {
      q: "What happens if the developer delays the project?",
      a: "Your money is held in a RERA escrow account, and the sale agreement sets out the expected handover date and your rights. If a project is cancelled, RERA rules govern the refund process.",
    },
    {
      q: "Can I sell my off-plan property before handover?",
      a: "Usually yes, once you have paid the share the developer requires (often 30–40%). This is called an off-plan resale or assignment.",
    },
  ],
  related: [
    { href: "/properties/under-1-million-aed", label: "Property under AED 1 million" },
    { href: "/guides/off-plan-vs-ready", label: "Off-plan vs ready property" },
    { href: "/developers/danube", label: "Danube 1% payment plans" },
    { href: "/tools/mortgage-calculator", label: "Mortgage calculator" },
  ],
  whatsappText: "Hi Raasta Realty, please send me affordable off-plan options.",
  defaultBudget: "700K - 1M",
};

export const OFFPLAN_VS_READY: Guide = {
  path: "/guides/off-plan-vs-ready",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: "Off-plan vs ready" }],
  metaTitle: "Off-Plan vs Ready Property in Dubai: Which Is Better? | Raasta Realty",
  metaDescription:
    "Off-plan or ready property in Dubai? Compare upfront cost, payment plans, rental income, risk, mortgages and visas, with a simple way to decide.",
  eyebrow: "Buyer's guide",
  h1: "Off-plan vs ready",
  h1Accent: "property in Dubai",
  answer:
    "Off-plan property costs less upfront and is paid in instalments, but you wait two to four years for the keys and earn no rent until then. Ready property needs more money on day one, usually with a mortgage, but you can live in it or rent it out immediately. Choose off-plan for flexible payments and growth, and ready for income now.",
  updated: "2026-12-14",
  facts: [
    { value: "10–20%", label: "Off-plan to book" },
    { value: "20%+", label: "Ready, mortgage deposit" },
    { value: "2–4 yrs", label: "Typical off-plan wait" },
    { value: "Day 1", label: "Ready: rent or move in" },
  ],
  sections: [
    {
      heading: "How do off-plan and ready property compare?",
      table: {
        head: ["", "Off-plan", "Ready"],
        rows: [
          ["Upfront money", "Low (10–20% + 4% DLD)", "High (20%+ deposit + 4% DLD + fees)"],
          ["How you pay", "Developer instalments", "Cash or mortgage"],
          ["Rental income", "Only after handover", "Immediately"],
          ["What you see", "Plans, show unit, renders", "The actual unit"],
          ["Main risk", "Delays, market change before handover", "Paying more upfront; older units may need upkeep"],
          ["Choice", "New launches, best units first", "Wide choice, can negotiate"],
        ],
      },
    },
    {
      heading: "When is off-plan the better choice?",
      bullets: [
        "You want to spread payments over several years.",
        "You are buying for growth and don't need rent straight away.",
        "You want a brand-new unit and first pick of layouts and views.",
      ],
    },
    {
      heading: "When is ready property the better choice?",
      bullets: [
        "You need rental income or a home now.",
        "You want to see exactly what you are buying.",
        "You are using a mortgage, which is easier on completed property.",
      ],
    },
  ],
  propertiesHeading: "Projects available now",
  propertiesEmpty: "Ask us for current off-plan and ready options.",
  matches: (p) => p.status !== "sold",
  faqs: [
    {
      q: "Is off-plan property in Dubai a good investment?",
      a: "It can be, especially with a reliable developer and a well-located project. Returns are not guaranteed: prices can move before handover, so check the developer, location and payment plan.",
    },
    {
      q: "Can I get a mortgage on off-plan property?",
      a: "Few banks lend during construction. Most buyers pay the developer's instalments and, if needed, take a mortgage for the handover payment.",
    },
    {
      q: "Does off-plan property count for the Golden Visa?",
      a: "Yes, off-plan property worth AED 2 million or more from an approved developer can qualify.",
    },
  ],
  related: [
    { href: "/properties/affordable-off-plan", label: "Affordable off-plan projects" },
    { href: "/golden-visa-dubai-property", label: "Golden Visa property" },
    { href: "/tools/dld-fee-calculator", label: "DLD fee calculator" },
    { href: "/tools/rental-yield-calculator", label: "Rental yield calculator" },
  ],
  whatsappText: "Hi Raasta Realty, I need help choosing between off-plan and ready property.",
  defaultBudget: "1M - 2M",
};

export const WHY_RAASTA: Guide = {
  path: "/why-raasta",
  breadcrumb: [{ label: "Home", href: "/" }, { label: "Why Raasta Realty" }],
  metaTitle: "Why Choose Raasta Realty? RERA-Licensed Dubai Brokerage | Raasta Realty",
  metaDescription:
    "Raasta Realty is a RERA-licensed Dubai brokerage (ORN 49429). How to verify us, how we work, the languages we speak and our 6% charity commitment.",
  eyebrow: "Why Raasta Realty",
  h1: "Why buyers choose",
  h1Accent: "Raasta Realty",
  answer:
    "Raasta Realty is a RERA-licensed real estate brokerage in Al Barsha, Dubai (ORN 49429), founded in 2025. We help end-users, investors and overseas buyers, especially from India, buy off-plan and ready property in Dubai and Sharjah. Our team speaks English, Arabic, Hindi, Urdu and Malayalam, and 6% of our commission goes to charity.",
  updated: "2026-12-14",
  facts: [
    { value: "49429", label: "RERA ORN" },
    { value: "6%", label: "Commission to charity" },
    { value: "5", label: "Languages spoken" },
    { value: "2025", label: "Founded" },
  ],
  sections: [
    {
      heading: "How can I check that Raasta Realty is licensed?",
      bullets: [
        "Search our Office Registration Number (ORN) 49429 in the Dubai Land Department's DubaiREST app or website.",
        "Ask your consultant for their Broker Registration Number (BRN) and check it the same way.",
        "Every property we market must carry a valid RERA permit, and we can show it to you.",
      ],
    },
    {
      heading: "How do we work with buyers?",
      bullets: [
        "We start with your goal (home, rental income, Golden Visa) and budget, not with a project we want to sell.",
        "You get a written cost sheet with the price, payment plan and every fee before you commit.",
        "We explain the risks as well as the benefits, including handover timing and service charges.",
        "We stay with you through registration, handover and, if you want, finding a tenant.",
      ],
    },
    {
      heading: "What is the 6% charity commitment?",
      paragraphs: [
        "Raasta Realty was founded with a promise to give back: 6% of the commission we earn on every deal goes to charitable causes. It is part of why we exist, not a marketing add-on.",
      ],
    },
  ],
  propertiesHeading: "Projects we're selling now",
  propertiesEmpty: "Ask us for current projects.",
  matches: (p) => p.status !== "sold",
  faqs: [
    {
      q: "Is Raasta Realty legit?",
      a: "Yes. Raasta Realty Real Estate Brokers L.L.C is registered with RERA and the Dubai Land Department under ORN 49429. You can verify this in the DubaiREST app.",
    },
    {
      q: "Where is Raasta Realty's office?",
      a: "Office 103, 1st Floor, Rasis Business Center, Al Barsha 1, Dubai, UAE.",
    },
    {
      q: "Do you help buyers from India and other countries?",
      a: "Yes. Many of our clients buy from abroad, and our team speaks Hindi, Urdu and Malayalam as well as English and Arabic.",
    },
  ],
  related: [
    { href: "/rera", label: "Our RERA licence" },
    { href: "/team", label: "Meet the team" },
    { href: "/about", label: "About Raasta Realty" },
    { href: "/contact", label: "Contact us" },
  ],
  whatsappText: "Hi Raasta Realty, I'd like to speak to a consultant.",
  defaultBudget: "1M - 2M",
};
