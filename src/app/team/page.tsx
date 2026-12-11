import { Metadata } from "next";
import Link from "next/link";
import { getTeamMembersBySection } from "@/sanity/lib";
import { SITE, SITE_URL } from "@/lib/site";
import { PageShell } from "../components/PageShell";
import { TrackedLink } from "../components/TrackedLink";
import {
  FOUNDERS_SECTION_SLUGS,
  TEAM_SECTIONS,
  TeamBySection,
  TeamMember,
  hasProfile,
  imageOf,
  isPlaceholderName,
  personJsonLd,
  profileUrl,
} from "./team";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Our Team: RERA-Licensed Dubai Property Consultants",
  description:
    "Meet the Raasta Realty team: founders, managers and RERA-licensed property consultants helping buyers, investors and NRIs find the right home in Dubai.",
  alternates: { canonical: `${SITE_URL}/team` },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Meet the Raasta Realty Team",
    description:
      "Founders, managers and RERA-licensed property consultants at Raasta Realty, Dubai.",
    url: `${SITE_URL}/team`,
  },
};

// Soft backdrops behind the cut-out portraits (cycled per card)
const BACKDROPS = [
  { bg: "from-emerald-200 via-emerald-100 to-teal-50", glow: "bg-emerald-300/60" },
  { bg: "from-sky-200 via-cyan-100 to-sky-50", glow: "bg-sky-300/60" },
  { bg: "from-violet-200 via-purple-100 to-fuchsia-50", glow: "bg-violet-300/60" },
  { bg: "from-amber-200 via-orange-100 to-amber-50", glow: "bg-amber-300/60" },
  { bg: "from-rose-200 via-pink-100 to-rose-50", glow: "bg-rose-300/60" },
];

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.32 11.32 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Portrait card: cut-out photo standing on a soft gradient backdrop   */
/* ------------------------------------------------------------------ */
function PortraitCard({
  m,
  index,
  size = "md",
}: {
  m: TeamMember;
  index: number;
  size?: "md" | "lg";
}) {
  const img = imageOf(m, size === "lg" ? 800 : 500);
  const profile = hasProfile(m);
  const b = BACKDROPS[index % BACKDROPS.length];
  const name = m.name.trim();

  return (
    <article className="group relative flex flex-col rounded-[1.75rem] bg-white p-2 ring-1 ring-slate-900/[0.07] transition-all duration-500 hover:-translate-y-1.5 hover:ring-emerald-300">
      {/* Photo stage */}
      <div
        className={`relative overflow-hidden rounded-[1.4rem] bg-gradient-to-b ${b.bg} ${size === "lg" ? "aspect-[4/5]" : "aspect-[4/5]"}`}
      >
        {/* glow + arch behind the person */}
        <div className={`absolute left-1/2 top-[18%] h-[70%] w-[80%] -translate-x-1/2 rounded-full blur-2xl ${b.glow}`} />
        <div className="absolute inset-x-[12%] bottom-0 top-[14%] rounded-t-full border border-white/70 bg-white/25" />
        {/* subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: "radial-gradient(rgba(15,23,42,0.18) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          }}
        />
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={`${name}${m.role ? `, ${m.role}` : ""} at Raasta Realty`}
            loading="lazy"
            decoding="async"
            className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-full object-contain object-bottom mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl font-black text-white/80">
            {name.charAt(0)}
          </div>
        )}

        {m.reraBrn && (
          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold tracking-wide text-emerald-700 backdrop-blur">
            BRN {m.reraBrn}
          </span>
        )}

        {/* Hover action (desktop) */}
        {m.socialLink && (
          <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block">
            <TrackedLink
              href={m.socialLink}
              target="_blank"
              rel="nofollow noopener noreferrer"
              event="click_agent_connect"
              eventProps={{ agent: name, location: "team_page" }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-white backdrop-blur hover:bg-slate-900"
            >
              Connect with {name.split(" ")[0]}
              <span aria-hidden="true">→</span>
            </TrackedLink>
          </div>
        )}
      </div>

      {/* Info */}
      <div className={`flex flex-1 flex-col px-3 ${size === "lg" ? "pb-4 pt-4" : "pb-3 pt-3"}`}>
        <h3
          className={`font-extrabold leading-tight tracking-tight text-slate-900 ${size === "lg" ? "text-xl" : "text-[15px]"}`}
        >
          {profile ? (
            <Link href={profileUrl(m)} className="after:absolute after:inset-0 hover:text-emerald-700">
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>
        {m.role && (
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
            {m.role}
          </p>
        )}
        {m.languages?.length ? (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {m.languages.slice(0, 3).map((l) => (
              <span key={l} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                {l}
              </span>
            ))}
          </div>
        ) : null}

        {/* Mobile action */}
        {m.socialLink && (
          <TrackedLink
            href={m.socialLink}
            target="_blank"
            rel="nofollow noopener noreferrer"
            event="click_agent_connect"
            eventProps={{ agent: name, location: "team_page" }}
            className="relative z-10 mt-3 inline-flex w-fit items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-bold text-slate-700 md:hidden"
          >
            Connect →
          </TrackedLink>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Section header                                                      */
/* ------------------------------------------------------------------ */
function SectionHeader({
  id,
  title,
  intro,
  count,
}: {
  id: string;
  title: string;
  intro: string;
  count: number;
}) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {count} {count === 1 ? "member" : "members"}
      </span>
      <h2 id={id} className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
        {words.join(" ")}{" "}
        <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
          {last}
        </span>
      </h2>
      <p className="mt-4 text-base text-slate-600 md:text-lg">{intro}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default async function TeamPage() {
  const bySection = ((await getTeamMembersBySection()) || {}) as TeamBySection;

  // Founders entries in the CMS are group photos ("OWNERS", "FOUNDER")
  const founderPhotos = (bySection.founders || []).filter((m) => imageOf(m));
  const isFeatured = (m: TeamMember) =>
    FOUNDERS_SECTION_SLUGS.includes(m.slug?.current || "");
  const featuredFounders = FOUNDERS_SECTION_SLUGS.map((slug) =>
    Object.values(bySection)
      .flat()
      .find((m) => m?.slug?.current === slug)
  ).filter(Boolean) as TeamMember[];
  const namedFounders = (bySection.founders || []).filter(
    (m) => !isPlaceholderName(m.name) && !isFeatured(m)
  );

  const sections = TEAM_SECTIONS.filter((s) => s.key !== "founders")
    .map((s) => ({ ...s, members: (bySection[s.key] || []).filter((m) => !isFeatured(m)) }))
    .filter((s) => s.members.length > 0);

  const people = [...featuredFounders, ...namedFounders, ...sections.flatMap((s) => s.members)];
  const total = people.length;
  const faces = people.filter((m) => imageOf(m)).slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/team#page`,
        url: `${SITE_URL}/team`,
        name: "Raasta Realty team",
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: total,
          itemListElement: people.map((m, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: personJsonLd(m),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
        ],
      },
    ],
  };

  const stats = [
    { value: `${total}+`, label: "Team members" },
    { value: `${SITE.languages.length}`, label: "Languages spoken" },
    { value: "6%", label: "Of commission to charity" },
    { value: SITE.orn, label: "RERA ORN" },
  ];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white pb-24 pt-36 text-slate-900 md:pb-28 md:pt-44">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-300/40 blur-[120px]" />
        <div className="absolute -right-40 top-20 h-[460px] w-[460px] rounded-full bg-cyan-300/35 blur-[120px]" />
        <div className="absolute bottom-10 left-1/2 h-[260px] w-[600px] max-w-full -translate-x-1/2 rounded-full bg-violet-200/40 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.08) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          {/* face pile */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
            <div className="flex -space-x-3">
              {faces.map((m, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={m._id}
                  src={imageOf(m, 120)}
                  alt=""
                  aria-hidden="true"
                  className={`h-10 w-10 rounded-full border-2 border-white bg-gradient-to-b object-cover object-top shadow-sm md:h-11 md:w-11 ${BACKDROPS[i % BACKDROPS.length].bg}`}
                />
              ))}
            </div>
            <span className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-emerald-700 shadow-sm backdrop-blur">
              RERA-licensed · ORN {SITE.orn}
            </span>
          </div>

          <h1 className="text-[2.6rem] font-black leading-[1.04] tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
            The people behind
            <br />
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Raasta Realty
            </span>
          </h1>

          {/* Direct answer paragraph (AEO) */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            {total}+ property consultants, business developers, managers and creatives helping
            end-users, investors and overseas buyers find off-plan and ready homes across Dubai
            and Sharjah, in {SITE.languages.join(", ")}.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              event="click_whatsapp"
              eventProps={{ location: "team_hero" }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(16,185,129,0.7)] transition hover:brightness-110"
            >
              <WhatsAppIcon />
              Talk to a consultant
            </TrackedLink>
            <Link
              href="/career"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-emerald-500"
            >
              Join the team <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* stats */}
        <div className="relative mx-6 mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:mx-auto md:max-w-4xl md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white/90 px-4 py-6 text-center backdrop-blur">
              <div className="text-2xl font-black text-slate-900 md:text-3xl">{s.value}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:text-[11px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================= SECTION NAV ========================== */}
      <nav aria-label="Team sections" className="relative z-10 -mt-10 px-4">
        <ul className="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-slate-200 bg-white/90 p-1.5 shadow-lg shadow-slate-900/5 backdrop-blur">
          {[
            ...(founderPhotos.length || featuredFounders.length
              ? [{ key: "founders", title: "Founders" }]
              : []),
            ...sections.map((s) => ({ key: s.key, title: s.title })),
          ].map((s) => (
            <li key={s.key} className="shrink-0">
              <a
                href={`#${s.key}`}
                className="block whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="bg-gradient-to-b from-slate-50 via-white to-slate-50">
        {/* ========================= FOUNDERS ========================= */}
        {(founderPhotos.length > 0 || featuredFounders.length > 0) && (
          <section id="founders" aria-labelledby="founders-title" className="scroll-mt-28 px-6 pt-24">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/60 via-teal-100/40 to-cyan-200/60 blur-2xl" />
                <div className={`relative grid gap-4 ${founderPhotos.length > 1 ? "grid-cols-5" : ""}`}>
                  {founderPhotos.slice(0, 2).map((m, i) => (
                    <div
                      key={m._id}
                      className={`overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-900/20 ring-4 ring-white ${
                        founderPhotos.length > 1
                          ? i === 0
                            ? "col-span-3 aspect-[4/5]"
                            : "col-span-2 mt-16 aspect-[3/5]"
                          : "aspect-[4/3]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageOf(m, 900)}
                        alt="Raasta Realty founders"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Founders
                </span>
                <h2 id="founders-title" className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
                  Built on a{" "}
                  <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                    purpose
                  </span>
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                  Raasta Realty was founded in {SITE.foundingDate} with a simple promise: honest
                  advice for every buyer, and 6% of every commission given to people who need it
                  most. That promise still shapes how every member of the team works.
                </p>
                {namedFounders.length > 0 && (
                  <ul className="mt-6 space-y-2">
                    {namedFounders.map((m) => (
                      <li key={m._id} className="font-semibold text-slate-800">
                        {m.name}
                        {m.role && <span className="font-normal text-slate-500"> · {m.role}</span>}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    { k: "RERA", v: "Licensed" },
                    { k: "6%", v: "To charity" },
                    { k: SITE.foundingDate, v: "Founded" },
                  ].map((x) => (
                    <div key={x.v} className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                      <div className="text-xl font-black text-slate-900">{x.k}</div>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{x.v}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 font-bold text-emerald-700 hover:gap-3 transition-all"
                >
                  Read our story <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {featuredFounders.length > 0 && (
              <div className="mx-auto mt-16 flex max-w-7xl flex-wrap justify-center gap-4 md:gap-6">
                {featuredFounders.map((m, i) => (
                  <div key={m._id} className="w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] lg:w-[340px]">
                    <PortraitCard m={m} index={i} size="lg" />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ======================= TEAM SECTIONS ====================== */}
        {sections.map((s) => {
          const lg = s.key === "management";
          return (
            <section
              key={s.key}
              id={s.key}
              aria-labelledby={`${s.key}-title`}
              className="scroll-mt-28 px-6 pt-28"
            >
              <div className="mx-auto max-w-7xl">
                <SectionHeader id={`${s.key}-title`} title={s.title} intro={s.intro} count={s.members.length} />
                {/* flex-wrap + justify-center keeps short rows centred */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-6">
                  {s.members.map((m, i) => (
                    <div
                      key={m._id}
                      className={
                        lg
                          ? "w-[calc(50%-8px)] sm:w-[calc(50%-12px)] lg:w-[340px]"
                          : "w-[calc(50%-8px)] sm:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] xl:w-[calc(20%-19.2px)]"
                      }
                    >
                      <PortraitCard m={m} index={i} size={lg ? "lg" : "md"} />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* ========================= CTA BAND ========================= */}
        <section className="px-6 py-28">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-10 text-white lg:col-span-3 md:p-14">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
              <h2 className="relative text-3xl font-black leading-tight tracking-tight md:text-4xl">
                Talk to a consultant who
                <br />
                speaks your language
              </h2>
              <p className="relative mt-4 max-w-md text-white/85">
                {SITE.languages.join(" · ")}. Tell us your budget and goals, and we&apos;ll match
                you with the right person.
              </p>
              <TrackedLink
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                event="click_whatsapp"
                eventProps={{ location: "team_cta" }}
                className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-xl transition hover:bg-slate-100"
              >
                <WhatsAppIcon />
                WhatsApp {SITE.phoneDisplay}
              </TrackedLink>
            </div>

            <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white p-10 lg:col-span-2">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">
                  How do I check a Raasta Realty agent is licensed?
                </h2>
                <p className="mt-4 leading-relaxed text-slate-600">
                  Every consultant works under our RERA office licence (ORN {SITE.orn}). Verify
                  any agent&apos;s Broker Registration Number (BRN) in the Dubai Land
                  Department&apos;s DubaiREST app.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/rera"
                  className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-700"
                >
                  RERA compliance
                </Link>
                <Link
                  href="/career"
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-800 hover:border-emerald-500"
                >
                  Careers at Raasta
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
