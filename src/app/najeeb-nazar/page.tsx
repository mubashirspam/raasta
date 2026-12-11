import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFeaturedProperties, getTeamMemberBySlug } from "@/sanity/lib";
import { SITE, SITE_URL } from "@/lib/site";
import { PageShell } from "../components/PageShell";
import { TrackedLink } from "../components/TrackedLink";
import { ContactForm } from "../home/forms/ContactForm";
import { TeamMember, imageOf, personJsonLd, whatsappLink } from "../team/team";

// Standalone personal page for Najeeb Nazar (founding team).
// Content comes from the Sanity "Team Member" entry: fill in Bio, WhatsApp,
// RERA BRN, Languages, Areas Covered, Specializations, Years of Experience
// and every section below fills in automatically.

const CMS_SLUG = "muhammed-najeeb-nazar";
const PATH = "/najeeb-nazar";
const DISPLAY_NAME = "Najeeb Nazar";
const FIRST_NAME = "Najeeb";

export const revalidate = 300;

async function getNajeeb() {
  return (await getTeamMemberBySlug(CMS_SLUG)) as TeamMember | null;
}

type FeaturedProperty = {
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

function intro(m: TeamMember) {
  const role = m.role || "Team Leader";
  return `${DISPLAY_NAME} is a ${role} and part of the founding team at ${SITE.name}, a RERA-licensed real estate brokerage in Dubai (ORN ${SITE.orn}). ${FIRST_NAME} leads a team that helps end-users, investors and overseas buyers find off-plan and ready property across Dubai and Sharjah.`;
}

// Second paragraph used in "Meet Najeeb" until a bio is added in Sanity
function about(m: TeamMember) {
  const role = m.role || "Team Leader";
  return `As a ${role} in the team that started ${SITE.name}, ${FIRST_NAME} works to the brokerage's founding promise: clear, honest advice for every buyer, and 6% of every commission given to charity.\n\nWhether you are buying your first home, investing off-plan or looking for Golden Visa property, ${FIRST_NAME}'s team walks you through options, payment plans and paperwork from the first call to handover.`;
}

function faqs(m: TeamMember) {
  const role = m.role || "Team Leader";
  const list = [
    {
      q: `Who is ${DISPLAY_NAME}?`,
      a: `${m.name.trim()} (${DISPLAY_NAME}) is a ${role} in the founding team of ${SITE.name}, a RERA-licensed real estate brokerage based in Al Barsha, Dubai (ORN ${SITE.orn}).`,
    },
    {
      q: `How can I contact ${DISPLAY_NAME}?`,
      a: `You can message ${FIRST_NAME} on WhatsApp from this page, use the enquiry form below, or call ${SITE.name} on ${SITE.phoneDisplay}. You can also email ${SITE.email}.`,
    },
    {
      q: `Is ${DISPLAY_NAME} part of a licensed brokerage?`,
      a: `Yes. ${FIRST_NAME} works at ${SITE.name}, which is registered with RERA and the Dubai Land Department under ORN ${SITE.orn}.${m.reraBrn ? ` ${FIRST_NAME}'s Broker Registration Number (BRN) is ${m.reraBrn}, which you can verify in the DubaiREST app.` : ""}`,
    },
    {
      q: `What can ${FIRST_NAME}'s team help me with?`,
      a: `Buying off-plan and ready apartments, villas and townhouses in Dubai and Sharjah, comparing payment plans, property for the UAE Golden Visa, and support for NRI and overseas buyers from enquiry to handover.`,
    },
  ];
  if (m.areasServed?.length)
    list.push({
      q: `Which areas does ${FIRST_NAME} cover?`,
      a: `${FIRST_NAME} mainly works with buyers in ${m.areasServed.join(", ")}.`,
    });
  if (m.languages?.length)
    list.push({
      q: `Which languages does ${FIRST_NAME} speak?`,
      a: `${FIRST_NAME} speaks ${m.languages.join(", ")}.`,
    });
  return list;
}

export async function generateMetadata(): Promise<Metadata> {
  const m = await getNajeeb();
  if (!m) return { title: DISPLAY_NAME, robots: { index: false } };
  const role = m.role || "Team Leader";
  const title = `${DISPLAY_NAME}, ${role} at Raasta Realty Dubai`;
  const description = `${DISPLAY_NAME} is a ${role} in Raasta Realty's founding team (RERA ORN ${SITE.orn}). Off-plan, ready homes and Golden Visa property in Dubai. WhatsApp ${FIRST_NAME}.`;
  const img = imageOf(m, 1200);
  return {
    title: { absolute: title },
    description: description.slice(0, 160),
    alternates: { canonical: `${SITE_URL}${PATH}` },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `${SITE_URL}${PATH}`,
      images: img ? [{ url: img, alt: `${DISPLAY_NAME}, ${role} at Raasta Realty` }] : ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const SERVICES = [
  {
    title: "Off-plan investments",
    text: "New launches from Dubai's top developers, with payment plans explained clearly before you commit.",
    icon: "M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1M9 13h1m4 0h1M9 17h1m4 0h1",
  },
  {
    title: "Ready homes",
    text: "Apartments, villas and townhouses you can move into or rent out straight away.",
    icon: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V11z",
  },
  {
    title: "Golden Visa property",
    text: "Property options that meet the UAE Golden Visa investment threshold, and what the process involves.",
    icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z",
  },
  {
    title: "NRI & overseas buyers",
    text: "Remote viewings, documentation and step-by-step support for buyers in India and abroad.",
    icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20",
  },
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
    <path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.32 11.32 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
  </svg>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
    {children}
  </span>
);

export default async function NajeebPage() {
  const [m, featured] = await Promise.all([getNajeeb(), getFeaturedProperties()]);
  if (!m) notFound();

  const role = m.role || "Team Leader";
  const img = imageOf(m, 1000);
  const url = `${SITE_URL}${PATH}`;
  const properties = ((featured || []) as FeaturedProperty[])
    .filter((p) => p.slug?.current && p.mainImage?.asset?.url)
    .slice(0, 3);
  const faqList = faqs(m);
  const waLabel = m.whatsapp || m.phone ? `WhatsApp ${FIRST_NAME}` : `WhatsApp ${FIRST_NAME}'s team`;

  const highlights = [
    { value: "Founding", label: "Team member" },
    { value: role, label: "At Raasta Realty" },
    ...(m.yearsExperience ? [{ value: `${m.yearsExperience}+ yrs`, label: "In real estate" }] : []),
    { value: SITE.orn, label: "RERA ORN" },
  ].slice(0, 4);

  const person = {
    ...personJsonLd(m),
    alternateName: DISPLAY_NAME,
    url,
    "@id": `${url}#person`,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${url}#page`, url, name: `${DISPLAY_NAME}, ${role}`, mainEntity: person },
      {
        "@type": "FAQPage",
        mainEntity: faqList.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
          { "@type": "ListItem", position: 3, name: DISPLAY_NAME, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white pt-28 md:pt-32">
        <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-emerald-300/40 blur-[120px]" />
        <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-cyan-300/35 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-6 lg:grid-cols-2 lg:gap-6">
          {/* Text */}
          <div className="pb-10 lg:pb-24">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm">
              <ol className="flex flex-wrap items-center gap-2 text-slate-500">
                <li><Link href="/" className="hover:text-emerald-600">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/team" className="hover:text-emerald-600">Team</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-slate-800">{DISPLAY_NAME}</li>
              </ol>
            </nav>

            <Eyebrow>Founding team · {SITE.name}</Eyebrow>
            <h1 className="mt-5 text-6xl font-black leading-[0.95] tracking-tight text-slate-900 md:text-8xl">
              Najeeb
              <br />
              <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Nazar
              </span>
            </h1>
            <p className="mt-5 text-lg font-semibold text-slate-700">
              {role} · {SITE.name}, Dubai
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              {m.bio ? m.bio.split(/\n\s*\n/)[0] : intro(m)}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <TrackedLink
                href={whatsappLink(m)}
                target="_blank"
                rel="noopener noreferrer"
                event="click_whatsapp"
                eventProps={{ location: "najeeb_hero", agent: DISPLAY_NAME }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-4 text-sm font-bold text-white transition hover:brightness-110"
              >
                <WhatsAppIcon />
                {waLabel}
              </TrackedLink>
              <a
                href="#enquire"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-bold text-slate-800 transition hover:border-emerald-500"
              >
                Send an enquiry <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-x-6 bottom-0 top-16 rounded-t-[12rem] bg-gradient-to-b from-emerald-200 via-teal-100 to-transparent" />
            <div className="absolute inset-x-6 bottom-0 top-16 rounded-t-[12rem] border border-white/80" />
            <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-300/50 blur-3xl" />
            {img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={img}
                alt={`${DISPLAY_NAME}, ${role} at Raasta Realty, Dubai`}
                className="relative mx-auto h-[460px] w-auto object-contain object-bottom mix-blend-multiply md:h-[600px]"
              />
            )}
            {/* floating chips */}
            <div className="absolute left-0 top-1/3 hidden rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:block">
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Brokerage</div>
              <div className="text-sm font-black text-slate-900">RERA ORN {SITE.orn}</div>
            </div>
            <div className="absolute bottom-16 right-0 hidden rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:block">
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Giving back</div>
              <div className="text-sm font-black text-slate-900">6% to charity</div>
            </div>
          </div>
        </div>

        {/* highlights strip */}
        <div className="relative border-y border-slate-200 bg-white">
          <div
            className={`mx-auto grid max-w-7xl divide-x divide-slate-200 ${
              highlights.length === 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3"
            }`}
          >
            {highlights.map((h) => (
              <div key={h.label} className="px-6 py-7 text-center">
                <div className="text-xl font-black text-slate-900 md:text-2xl">{h.value}</div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  {h.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="bg-slate-50">
        {/* ============================== ABOUT ============================== */}
        <section className="px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <Eyebrow>About</Eyebrow>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                Meet{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  {FIRST_NAME}
                </span>
              </h2>
            </div>
            <div>
              <div className="space-y-5 whitespace-pre-line text-lg leading-relaxed text-slate-600">
                {m.bio || about(m)}
              </div>
              <dl className="mt-10 grid gap-3 sm:grid-cols-2">
                {[
                  { label: "Full name", value: m.name.trim() },
                  { label: "Role", value: role },
                  { label: "Team", value: "Founding team" },
                  ...(m.reraBrn ? [{ label: "RERA BRN", value: m.reraBrn }] : []),
                  ...(m.languages?.length ? [{ label: "Languages", value: m.languages.join(", ") }] : []),
                  ...(m.areasServed?.length ? [{ label: "Areas covered", value: m.areasServed.join(", ") }] : []),
                  { label: "Brokerage", value: `${SITE.name} · ORN ${SITE.orn}` },
                ].map((f) => (
                  <div key={f.label} className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{f.label}</dt>
                    <dd className="mt-1 font-semibold text-slate-900">{f.value}</dd>
                  </div>
                ))}
              </dl>
              {m.specializations?.length ? (
                <div className="mt-6 flex flex-wrap gap-2">
                  {m.specializations.map((x) => (
                    <span key={x} className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800">
                      {x}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* ============================= SERVICES ============================ */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Eyebrow>How {FIRST_NAME} can help</Eyebrow>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                From first call to{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  handover
                </span>
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s, i) => (
                <div
                  key={s.title}
                  className="group rounded-[1.75rem] border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-emerald-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-cyan-100 text-emerald-700">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={s.icon} />
                    </svg>
                  </div>
                  <div className="mt-6 text-xs font-bold text-slate-400">0{i + 1}</div>
                  <h3 className="mt-1 text-lg font-extrabold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ PROPERTIES =========================== */}
        {properties.length > 0 && (
          <section className="bg-white px-6 py-24">
            <div className="mx-auto max-w-7xl">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <Eyebrow>Featured projects</Eyebrow>
                  <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                    Ask {FIRST_NAME} about{" "}
                    <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                      these
                    </span>
                  </h2>
                </div>
                <Link href="/properties" className="font-bold text-emerald-700 hover:underline">
                  All properties →
                </Link>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {properties.map((p) => (
                  <Link
                    key={p._id}
                    href={`/properties/${p.slug!.current}`}
                    className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-emerald-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      {p.mainImage?.asset?.url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${p.mainImage.asset.url}?w=800&auto=format`}
                          alt={`${p.title}, ${p.location || "Dubai"}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      {p.status && (
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-800 backdrop-blur">
                          {p.status === "offplan" ? "Off-plan" : p.status === "sale" ? "For sale" : p.status}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-extrabold text-slate-900">{p.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{p.location}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                        {p.price ? (
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                            From AED {p.price.toLocaleString("en-US")}
                          </span>
                        ) : null}
                        {p.bedrooms ? <span className="rounded-full bg-slate-100 px-3 py-1">{p.bedrooms} bed</span> : null}
                        {p.paymentPlan ? <span className="rounded-full bg-slate-100 px-3 py-1">{p.paymentPlan} plan</span> : null}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================= PURPOSE ============================= */}
        <section className="px-6 py-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 px-8 py-16 text-center text-white md:px-16">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
            <p className="relative text-sm font-bold uppercase tracking-[0.2em] text-white/80">Real estate with purpose</p>
            <h2 className="relative mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight md:text-5xl">
              6% of every commission at Raasta Realty goes to charity.
            </h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-white/85">
              When you buy with {FIRST_NAME} and the Raasta team, part of every deal helps people who need it most.
            </p>
            <Link
              href="/about"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
            >
              Our story <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* =============================== FAQ =============================== */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                Questions about working with {FIRST_NAME}
              </h2>
            </div>
            <div className="space-y-3">
              {faqList.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 open:border-emerald-300"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <h3 className="font-bold text-slate-900">{f.q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-500 transition group-open:rotate-45 group-open:bg-emerald-100 group-open:text-emerald-700">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================= ENQUIRE ============================= */}
        <section id="enquire" className="scroll-mt-24 bg-white px-6 py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow>Get in touch</Eyebrow>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                Talk to{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  {FIRST_NAME}
                </span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Tell us what you&apos;re looking for, your budget and timeline. {FIRST_NAME}&apos;s team will get back to you
                with options that fit.
              </p>
              <div className="mt-8 space-y-3">
                <TrackedLink
                  href={whatsappLink(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="click_whatsapp"
                  eventProps={{ location: "najeeb_enquire", agent: DISPLAY_NAME }}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-emerald-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">WhatsApp</span>
                    <span className="font-bold text-slate-900">{waLabel}</span>
                  </span>
                </TrackedLink>
                <TrackedLink
                  href={`tel:${SITE.phone}`}
                  event="click_call"
                  eventProps={{ location: "najeeb_enquire" }}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-emerald-300"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Call the office</span>
                    <span className="font-bold text-slate-900">{SITE.phoneDisplay}</span>
                  </span>
                </TrackedLink>
                {m.socialLink && (
                  <TrackedLink
                    href={m.socialLink}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    event="click_agent_connect"
                    eventProps={{ agent: DISPLAY_NAME, location: "najeeb_enquire" }}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-emerald-300"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 font-black text-white">
                      N
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">Request a callback</span>
                      <span className="font-bold text-slate-900">Connect with {FIRST_NAME} →</span>
                    </span>
                  </TrackedLink>
                )}
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 md:p-8">
              <ContactForm variant="light" />
            </div>
          </div>
        </section>

        <div className="pb-20 text-center">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-emerald-500"
          >
            <span aria-hidden="true">←</span> Meet the rest of the team
          </Link>
        </div>
      </main>
    </PageShell>
  );
}
