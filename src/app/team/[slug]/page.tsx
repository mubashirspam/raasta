import { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getTeamMemberBySlug,
  getTeamMemberSlugIndex,
  getTeamProfileSlugs,
} from "@/sanity/lib";
import { SITE, SITE_URL } from "@/lib/site";
import { PageShell } from "../../components/PageShell";
import { TrackedLink } from "../../components/TrackedLink";
import {
  FOUNDERS_SECTION_SLUGS,
  TEAM_SECTIONS,
  TeamMember,
  fuzzKey,
  hasProfile,
  imageOf,
  isIndexableProfile,
  isPlaceholderName,
  PROFILE_ALIASES,
  PROFILE_PAGE_OVERRIDES,
  personJsonLd,
  whatsappLink,
} from "../team";

export const revalidate = 300;

// Pre-build profiles that have a bio; the rest render on first request.
export async function generateStaticParams() {
  const slugs = await getTeamProfileSlugs();
  return slugs
    .filter((s) => !PROFILE_PAGE_OVERRIDES[s.slug])
    .map((s) => ({ slug: s.slug }));
}

/** Resolve short / misspelled URLs (e.g. /team/najeeeb) to one unique member. */
async function resolveAlias(slug: string): Promise<string | null> {
  const key = fuzzKey(slug);
  if (key.length < 3) return null;
  const index = await getTeamMemberSlugIndex();
  const matches = index.filter((m) => {
    if (isPlaceholderName(m.name)) return false;
    const tokens = [m.slug, ...m.name.split(/\s+/)].map(fuzzKey);
    return tokens.includes(key) || fuzzKey(m.name) === key;
  });
  return matches.length === 1 ? matches[0].slug : null;
}

async function load(slug: string): Promise<TeamMember | null> {
  if (PROFILE_PAGE_OVERRIDES[slug]) return null; // has its own page
  const m = (await getTeamMemberBySlug(slug)) as TeamMember | null;
  return m && hasProfile(m) ? m : null;
}

function clip(text: string, max = 158) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

function introFor(m: TeamMember) {
  const role = m.role || "Property Consultant";
  return `${m.name.trim()} is a ${role} at ${SITE.name}, a RERA-licensed real estate brokerage in Dubai (ORN ${SITE.orn}), helping buyers, investors and overseas clients with off-plan and ready property across Dubai and Sharjah.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = await load(slug);
  if (!m) return { title: "Team member not found", robots: { index: false, follow: true } };

  const name = m.name.trim();
  const role = m.role || "Property Consultant";
  const title = `${name}, ${role} in Dubai`;
  const description = clip(m.bio ? `${name}, ${role} at Raasta Realty. ${m.bio}` : introFor(m));
  const url = `${SITE_URL}/team/${slug}`;
  const img = imageOf(m, 1200);

  return {
    title,
    description,
    alternates: { canonical: url },
    // Thin profiles (no bio yet) stay out of Google until a bio is added
    robots: isIndexableProfile(m) ? undefined : { index: false, follow: true },
    openGraph: {
      type: "profile",
      title,
      description,
      url,
      images: img ? [{ url: img, alt: `${name}, ${role} at Raasta Realty` }] : ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function TeamProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Members with a standalone page (e.g. /najeeb-nazar)
  const target = PROFILE_PAGE_OVERRIDES[PROFILE_ALIASES[slug] || slug];
  if (target) permanentRedirect(target);
  const m = await load(slug);
  if (!m) {
    const real = await resolveAlias(slug);
    if (real && PROFILE_PAGE_OVERRIDES[real]) permanentRedirect(PROFILE_PAGE_OVERRIDES[real]);
    if (real && real !== slug) permanentRedirect(`/team/${real}`);
    notFound();
  }

  const name = m.name.trim();
  const firstName = name.split(" ").find((w) => w.length > 2 && !/^muh?ammed$/i.test(w)) || name.split(" ")[0];
  const role = m.role || "Property Consultant";
  const sectionTitle = FOUNDERS_SECTION_SLUGS.includes(slug)
    ? "Founders"
    : TEAM_SECTIONS.find((s) => s.key === m.section)?.title || "Team";
  const img = imageOf(m, 900);
  const url = `${SITE_URL}/team/${slug}`;
  const hasOwnWhatsapp = Boolean(m.whatsapp || m.phone);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: `${name}, ${role}`,
        mainEntity: personJsonLd(m),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Team", item: `${SITE_URL}/team` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };

  const facts: { label: string; value: string }[] = [
    { label: "Role", value: role },
    { label: "Team", value: sectionTitle },
    ...(m.reraBrn ? [{ label: "RERA BRN", value: m.reraBrn }] : []),
    ...(m.yearsExperience ? [{ label: "Experience", value: `${m.yearsExperience}+ years` }] : []),
    ...(m.languages?.length ? [{ label: "Languages", value: m.languages.join(", ") }] : []),
    ...(m.areasServed?.length ? [{ label: "Areas covered", value: m.areasServed.join(", ") }] : []),
    { label: "Brokerage", value: `${SITE.name} · ORN ${SITE.orn}` },
  ];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <main className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-slate-50">
        <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-emerald-300/40 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-[460px] w-[460px] rounded-full bg-cyan-300/30 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-32 md:pt-36">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-slate-500">
              <li><Link href="/" className="hover:text-emerald-600">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/team" className="hover:text-emerald-600">Team</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-slate-800">{name}</li>
            </ol>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            {/* Portrait */}
            <div className="mx-auto w-full max-w-md lg:sticky lg:top-28">
              <div className="rounded-[2rem] bg-white p-2.5 ring-1 ring-slate-900/[0.07]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-emerald-200 via-emerald-100 to-teal-50">
                  <div className="absolute left-1/2 top-[16%] h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-emerald-300/60 blur-2xl" />
                  <div className="absolute inset-x-[12%] bottom-0 top-[12%] rounded-t-full border border-white/70 bg-white/25" />
                  <div
                    className="absolute inset-0 opacity-25"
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
                      alt={`${name}, ${role} at Raasta Realty, Dubai`}
                      className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-full object-contain object-bottom mix-blend-multiply"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-8xl font-black text-white/80">
                      {name.charAt(0)}
                    </div>
                  )}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-bold text-emerald-700 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    RERA-licensed brokerage
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {sectionTitle}
              </span>
              <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-slate-900 md:text-6xl">
                {name}
              </h1>
              <p className="mt-3 text-lg font-semibold">
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  {role}
                </span>
                <span className="text-slate-400"> · {SITE.name}</span>
              </p>

              <div className="mt-8 space-y-4 whitespace-pre-line text-lg leading-relaxed text-slate-600">
                {m.bio || introFor(m)}
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <TrackedLink
                  href={whatsappLink(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="click_whatsapp"
                  eventProps={{ location: "team_profile", agent: name }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.32 11.32 0 0 0 12.05.72C5.79.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
                  </svg>
                  {hasOwnWhatsapp ? `WhatsApp ${firstName}` : "WhatsApp the team"}
                </TrackedLink>
                {m.socialLink && (
                  <TrackedLink
                    href={m.socialLink}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    event="click_agent_connect"
                    eventProps={{ agent: name, location: "team_profile" }}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-800 transition hover:border-emerald-500"
                  >
                    Connect with {firstName} <span aria-hidden="true">→</span>
                  </TrackedLink>
                )}
                {m.linkedinUrl && (
                  <a
                    href={m.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-sky-500"
                  >
                    LinkedIn
                  </a>
                )}
              </div>

              {/* Facts */}
              <dl className="mt-10 grid gap-3 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">{f.label}</dt>
                    <dd className="mt-1 font-semibold text-slate-900">{f.value}</dd>
                  </div>
                ))}
              </dl>

              {m.specializations?.length ? (
                <div className="mt-8">
                  <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500">Specialises in</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.specializations.map((x) => (
                      <span key={x} className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700">
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Trust note */}
              <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-bold text-slate-900">Verified brokerage</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {firstName} works under Raasta Realty&apos;s RERA office licence (ORN {SITE.orn}).
                  {m.reraBrn
                    ? ` You can verify BRN ${m.reraBrn} in the Dubai Land Department's DubaiREST app.`
                    : " You can verify any agent's Broker Registration Number (BRN) in the Dubai Land Department's DubaiREST app."}{" "}
                  <Link href="/rera" className="font-semibold text-emerald-700 hover:underline">
                    Our RERA compliance
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:border-emerald-500"
            >
              <span aria-hidden="true">←</span> Meet the rest of the team
            </Link>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
