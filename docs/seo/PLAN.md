# Raasta Realty — SEO + AEO + GEO + Ads Master Plan

Goal: rank on Google **and** get recommended by AI assistants (ChatGPT, Claude,
Gemini, Perplexity, Meta AI, Google AI Overviews) when people ask things like
_"most trusted real estate agency in Dubai"_ or _"cheap 1-bed off-plan in
Dubai"_. Then convert that traffic, and feed Google Ads / Meta Ads with clean
conversion data.

**Legend:** ✅ done · 🟡 in progress · ⬜ not started · 🔒 needs you (decision, account access or content)

Related files:
- [`KEYWORDS.md`](./KEYWORDS.md): 100 keywords and AI prompts, each mapped to the page that should win it
- `src/lib/site.ts`: the single source of truth for name / address / phone / socials

---

## How the three disciplines fit together

| Discipline | What it targets | What wins it |
|---|---|---|
| **SEO** (Search Engine Optimisation) | Google / Bing blue links, Maps | Crawlable fast pages, keywords, backlinks, Google Business Profile |
| **AEO** (Answer Engine Optimisation) | Featured snippets, AI Overviews, voice answers, "People also ask" | Direct 40–60 word answers, FAQ blocks, FAQ/HowTo schema, clear headings phrased as questions |
| **GEO** (Generative Engine Optimisation) | ChatGPT, Claude, Gemini, Perplexity, Meta AI recommendations | Consistent entity facts across the web, being *cited* by trusted third parties (press, portals, Reddit, directories), original data, `llms.txt`, AI crawler access, comparison and "best of" content |

AI assistants mostly recommend brands that **other sites talk about**. On-site
work is necessary, but the GEO wins come mainly from Phases 7–8 (off-site).

---

## Phase 0 — Decisions only you can make 🔒

| # | Task | Status |
|---|---|---|
| 0.1 | Confirm the real office: **Al Barsha 1 (Rasis Business Center)** (used in code now) or Prism Tower, Business Bay | 🔒 |
| 0.2 | Give the exact map coordinates of the office (for schema `geo` + Maps pin) | 🔒 |
| 0.3 | Give the office opening hours | 🔒 |
| 0.4 | Confirm the official social URLs (Instagram `raasta_realty` vs `raastarealty`, LinkedIn `raasta-realty`, TikTok, X) | 🔒 |
| 0.5 | Reconcile the "AED 2.5B+ sold" / "500+ clients" / "98%" claims, or explain what they include | 🔒 |
| 0.6 | Approve a new keyword-rich homepage H1 (e.g. "Purpose-Driven Real Estate Consultancy in Dubai") | 🔒 |
| 0.7 | Provide founder bios + each agent's RERA BRN, languages, areas | 🔒 |
| 0.8 | The Google Maps embed on home + /contact pins **Business Bay** (25.187, 55.261). Send the correct embed link for the real office | 🔒 |

## Phase 1 — Technical foundation (code)

| # | Task | Status |
|---|---|---|
| 1.1 | Central NAP/brand config `src/lib/site.ts` | ✅ |
| 1.2 | 301 non-www → www (`next.config.js`) | ✅ |
| 1.3 | 301 legacy WordPress URLs (`/about-us`, `/contact-us`, `/our-team`, `/blog`, …) | ✅ |
| 1.4 | Security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) | ✅ |
| 1.5 | Remove `meta keywords` from all pages | ✅ |
| 1.6 | Remove duplicate `googlebot` meta + fake meta tags (`OAI-SearchSite`, `ai-agent-optimized`) | ✅ |
| 1.7 | Remove wrong `geo.position` (pointed to Downtown) until 0.2 is confirmed | ✅ |
| 1.8 | Search engine verification tags via env (Google, Bing, Yandex, Meta domain verification, Pinterest) | ✅ |
| 1.9 | robots.txt: allow all major AI crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot, Applebot-Extended, Meta-ExternalAgent, Bytespider…) | ✅ |
| 1.10 | `llms.txt` for AI engines | ✅ |
| 1.11 | Remove "Top" / "most trusted" from manifest and meta | ✅ |
| 1.12 | Sitemap already dynamic from Sanity — confirm the deployed version is live and resubmit | 🔒 |
| 1.13 | Custom `not-found.tsx` 404 page with links | ✅ |
| 1.14 | Branded 1200×630 `opengraph-image` (default for all static pages; property pages use their own photo) | ✅ |
| 1.15 | Listings crawlable: server-rendered "All projects" link index + `ItemList` schema on /properties | ✅ |
| 1.16 | Hero background image 1.2 MB PNG → 115 KB JPG, low fetch priority; map iframes lazy + titled; logo `sizes` fixed (was 100vw) | ✅ |
| 1.17 | Junk gallery captions ("123", "fffff") hidden in code + Sanity validation (min 8 chars). **Rename those gallery items in Studio** | 🟡 🔒 |
| 1.18 | Duplicate DOM blocks: logo marquee copy now `aria-hidden` with empty alt; check /about read-more copies | 🟡 |
| 1.19 | IndexNow ping on Sanity publish (Bing/Yandex instant indexing) | ✅ `src/lib/indexnow.ts`, pinged from `/api/revalidate`; `scripts/indexnow-submit-all.mjs` for a full resubmit |
| 1.20 | `noindex` on raastarealty.homes CRM, or move lead forms on-site | 🔒 |
| 1.21 | Run PageSpeed Insights on home + property page; fix LCP/CLS | ⬜ |

## Phase 2 — Structured data (schema)

| # | Task | Status |
|---|---|---|
| 2.1 | Site-wide `RealEstateAgent` + `Organization` (single entity: ORN identifier, address, phone, sameAs, areaServed, languages) | ✅ |
| 2.2 | `WebSite` schema | ✅ |
| 2.3 | `RealEstateListing` + `Offer` on every property page | ✅ |
| 2.4 | `BreadcrumbList` on property pages | ✅ |
| 2.5 | `FAQPage` schema on property pages (generated from data) | ✅ |
| 2.6 | `Person` schema for all 40 team members on /team + `ProfilePage` on each profile (BRN, languages, areas added when filled in Studio) | ✅ |
| 2.7 | `VideoObject` for YouTube tours / gallery videos | ⬜ blocked: gallery videos need real titles + thumbnails first (1.17) |
| 2.8 | `Review` / `AggregateRating` — only from verifiable Google reviews | ⬜ |
| 2.9 | `Article` + author schema on blog / guides | ✅ on guide pages (`GuidePage.tsx`); blog pending |
| 2.10 | Validate everything in Rich Results Test + Schema.org validator | ⬜ |

## Phase 3 — Tracking, Google Ads & Meta Ads support

| # | Task | Status |
|---|---|---|
| 3.1 | GA4 (already wired, env `NEXT_PUBLIC_GA_ID`) | ✅ |
| 3.2 | Google Tag Manager container (env `NEXT_PUBLIC_GTM_ID`) | ✅ |
| 3.3 | Google Ads tag + conversion events (env `NEXT_PUBLIC_GOOGLE_ADS_ID` + labels) | ✅ |
| 3.4 | Meta Pixel (env `NEXT_PUBLIC_META_PIXEL_ID`) with PageView + Lead / Contact events | ✅ |
| 3.5 | TikTok Pixel (env `NEXT_PUBLIC_TIKTOK_PIXEL_ID`) | ✅ |
| 3.6 | One `trackEvent()` call → GA4 + PostHog + Google Ads + Meta + TikTok | ✅ |
| 3.7 | Capture UTM / gclid / gbraid / fbclid / ttclid / msclkid + referrer + channel (incl. AI assistants) — first & last touch, saved on every contact lead in Sanity | ✅ |
| 3.8 | Meta Conversions API (server-side) for leads — better match rate after iOS privacy | ✅ code (`src/lib/metaCapi.ts`) · 🔒 set `META_CAPI_TOKEN` in Vercel |
| 3.9 | Google Ads Enhanced Conversions (`user_data` set on lead). Turn on "Enhanced conversions" in Google Ads too | ✅ |
| 3.10 | Consent banner + Google Consent Mode v2 (denied by default in EEA/UK/CH) — also controls Meta, TikTok, PostHog | ✅ |
| 3.11 | Dedicated ad landing pages (`/lp/golden-visa`, `/lp/off-plan`, `/lp/nri`) — noindex, fast, single CTA | ✅ `/lp/[slug]`, leads saved with source `landing_page` |
| 3.12 | Create accounts + IDs and put them in Vercel env vars | 🔒 |

## Phase 4 — On-page

| # | Task | Status |
|---|---|---|
| 4.1 | One H1 per page (homepage About section → H2) | ✅ |
| 4.2 | Meta descriptions 140–160 chars, honest claims, with a CTA | ✅ |
| 4.3 | Contact page meta address fixed (was Business Bay) | ✅ |
| 4.4 | Footer `#` links → real routes; brand string "Raasta Realty" | ✅ |
| 4.5 | Property `og:type` fixed (was "article") | ✅ |
| 4.6 | Descriptive alt text on property thumbnails | ✅ |
| 4.7 | Developer logo alt text = "{name} logo" (numeric CMS names get a generic alt). **Fix numeric developer names in Studio** | ✅ |
| 4.8 | Heading order fixes (H2 → H3 → H4) across sections | ✅ principles section h2→h4 skip fixed |
| 4.9 | Fix typos ("simpleReal estate", "It'sOur", "you should aware") | ✅ |
| 4.10 | Keyword-rich homepage H1 | 🔒 (0.6) |
| 4.11 | Internal links: property → area page → developer page → 3 similar projects | ✅ property → area / developer / budget guides |
| 4.12 | Visible breadcrumbs on property pages | ✅ |

## Phase 5 — Content architecture (SEO + AEO)

Each page: one primary keyword from `KEYWORDS.md`, a 40–60 word direct answer at
the top (AEO), a comparison table, FAQ block with schema, author + "last
updated" date, and internal links.

| # | Section | Example URLs | Status |
|---|---|---|---|
| 5.1 | Sanity schemas for `area`, `developerPage`, `post`, `faq` | — | ⬜ |
| 5.2 | Area guides | `/areas/business-bay`, `/areas/jvc`, `/areas/dubai-hills`, `/areas/dubai-south`, `/areas/dubai-land` | ✅ `/areas` + 5 guides (`data/areaGuides.ts`) |
| 5.3 | Developer hubs | `/developers/emaar`, `/developers/damac`, `/developers/sobha` | ✅ `/developers` + Emaar, DAMAC, Sobha, Danube |
| 5.4 | Expand the 6 project pages to 800+ words (payment plan, handover, unit mix, floor plans) | `/properties/*` | 🔒 content |
| 5.5 | Golden Visa hub | `/golden-visa-dubai-property` | ✅ |
| 5.6 | NRI investor hub (+ Hindi/Malayalam later) | `/nri-investment-dubai` | ✅ (English; Hindi/Malayalam pending) |
| 5.7 | Budget pages ("cheap" → affordable intent) | `/properties/under-1-million-aed`, `/properties/affordable-off-plan` | ✅ |
| 5.8 | Luxury pages ("rich" intent) | `/properties/luxury-villas`, `/properties/branded-residences` | ⬜ |
| 5.9 | Calculators (link magnets) | `/tools/mortgage-calculator`, `/tools/dld-fee-calculator`, `/tools/rental-yield-calculator` | ✅ `/tools/*` |
| 5.10 | Comparison pages | `/guides/off-plan-vs-ready`, `/guides/jvc-vs-dubai-south` | 🟡 `/guides/off-plan-vs-ready` done; `jvc-vs-dubai-south` pending |
| 5.11 | Blog / insights (2 per week) | `/insights/*` | ⬜ |
| 5.12 | Quarterly market report from DLD data | `/market-reports/q1-2027` | ⬜ |
| 5.13 | Team page + individual profiles (profiles go live once a bio is added in Studio) | `/team`, `/team/[slug]` | ✅ page · 🔒 bios/BRNs |
| 5.14 | "Why Raasta" proof page: ORN, licence, charity impact report, verified reviews | `/why-raasta` | ✅ (no reviews yet: add once real Google reviews exist) |

## Phase 6 — AEO (answer engines, AI Overviews, voice)

| # | Task | Status |
|---|---|---|
| 6.1 | Every content page opens with a direct 40–60 word answer to its main question | 🟡 done on all guide pages; home/properties pending |
| 6.2 | H2/H3 phrased as real questions ("How much is the DLD fee?") | 🟡 done on guide pages |
| 6.3 | FAQ block + `FAQPage` schema on property, area, Golden Visa, NRI and contact pages | 🟡 (property pages done) |
| 6.4 | Tables for prices, yields, payment plans (AI engines extract tables well) | 🟡 done on guide pages |
| 6.5 | "People Also Ask" mining for each target keyword → answer on page | ⬜ |
| 6.6 | `speakable` schema on key answer blocks | ✅ `speakable` on guide answer blocks |
| 6.7 | Keep facts dated ("As of Dec 2026…") so engines trust freshness | ✅ "Last updated" on guide pages |

## Phase 7 — GEO (ChatGPT / Claude / Gemini / Perplexity / Meta AI)

| # | Task | Status |
|---|---|---|
| 7.1 | AI crawlers allowed in robots.txt | ✅ |
| 7.2 | `llms.txt` with entity facts, services, key URLs | ✅ |
| 7.3 | Identical entity facts everywhere (name, ORN, address, founding year, founders) — site, GBP, LinkedIn, Crunchbase, portals | 🔒 |
| 7.4 | Get listed on sources AI engines cite: Property Finder, Bayut, dubizzle, Google Business Profile, Bing Places, Apple Business Connect, Yelp, Clutch-style directories | 🔒 |
| 7.5 | Earn mentions in "best real estate agencies in Dubai" listicles (outreach to the sites that rank for those queries) | ⬜ |
| 7.6 | Press coverage (Khaleej Times, Gulf News, Arabian Business, Entrepreneur ME) around the 6% charity model | ⬜ |
| 7.7 | Reddit (r/dubai, r/DubaiRealEstate) + Quora genuine answers by a named agent | ⬜ |
| 7.8 | Original data (market report, charity impact numbers) — LLMs cite unique stats | ⬜ |
| 7.9 | Wikidata entry for Raasta Realty (once there is press coverage to cite) | ⬜ |
| 7.10 | YouTube project tours with transcripts (Gemini and Google AI lean heavily on YouTube) | ⬜ |
| 7.11 | Monthly AI visibility check: run the 100 prompts in `KEYWORDS.md` on ChatGPT, Claude, Gemini, Perplexity, Meta AI; log if Raasta is mentioned | ⬜ |
| 7.12 | Bing Webmaster Tools (ChatGPT search and Copilot use the Bing index) | 🔒 |

## Phase 8 — Local SEO & off-site authority

| # | Task | Status |
|---|---|---|
| 8.1 | Create / verify Google Business Profile at the single address | 🔒 |
| 8.2 | Weekly GBP posts + seed Q&A + review drive (target 30+ reviews) | 🔒 |
| 8.3 | Update 2GIS listing to the confirmed address | 🔒 |
| 8.4 | Citations: Yellow Pages UAE, Connect.ae, Bing Places, Apple Business Connect, LinkedIn | 🔒 |
| 8.5 | Developer authorised-broker listings (Emaar, Damac, Sobha) with link | 🔒 |
| 8.6 | Charity partner pages linking back | 🔒 |
| 8.7 | NRI / diaspora media (Gulf Madhyamam, Manorama Gulf) | ⬜ |

## Phase 9 — Multilingual

| # | Task | Status |
|---|---|---|
| 9.1 | i18n routing `/ar`, `/hi`, `/ml` with `hreflang` (en-AE, ar-AE, hi-IN, ml-IN, x-default) | ⬜ |
| 9.2 | Arabic versions of home, properties, contact, Golden Visa | ⬜ |
| 9.3 | Hindi / Malayalam NRI hub | ⬜ |

## Phase 10 — Measurement

| # | Task | Status |
|---|---|---|
| 10.1 | Google Search Console + submit sitemap | 🔒 |
| 10.2 | Bing Webmaster Tools + submit sitemap | 🔒 |
| 10.3 | Connect Ahrefs or Semrush; baseline DR, referring domains, keyword positions | 🔒 |
| 10.4 | GA4 events: `generate_lead`, `click_whatsapp`, `click_call`, `click_book_call`, `view_property` (mark them as key events in GA4) | ✅ |
| 10.5 | Track AI referrals in GA4 (chatgpt.com, perplexity.ai, gemini.google.com, claude.ai, copilot) | ✅ `ai_referral` event (mark as key event in GA4) |
| 10.6 | Monthly report: rankings, AI mentions (7.11), leads by source | ⬜ |

---

## Timeline

- **Weeks 1–2:** Phase 0 decisions, finish Phase 1–4 code, set up accounts (3.12, 10.1, 10.2, 8.1)
- **Weeks 3–6:** Phase 5 content engine (schemas + first area guides, Golden Visa, NRI, calculators), AEO formatting
- **Weeks 7–12:** Phase 7–8 off-site / GEO push, multilingual, ad landing pages, monthly AI visibility tracking

## Changelog

- **2026-12-11 (3):** `/team` page (6 sections, 40 members, Person schema), `/team/[slug]` profiles gated on bio, new Studio fields (RERA BRN, years of experience, areas covered), nav/footer/sitemap/llms.txt links, `click_agent_connect` conversion.
- **2026-12-11 (2):** Integration round: lead attribution, Enhanced Conversions, Consent Mode v2, `view_property` event, crawlable project index + ItemList, branded OG image, hero image compression, logo/gallery alt fixes.
- **2026-12-11:** Plan created. Phase 1 core, Phase 2 core schema, Phase 3 pixel support and Phase 4 quick wins implemented.
