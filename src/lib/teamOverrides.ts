// Per-member fixes applied on top of Sanity data (title / photo), so every page
// (/team, profile pages, About) shows the same thing. Prefer editing Sanity;
// use this when the CMS can't be updated yet.

type Override = { role?: string; photo?: string; phone?: string; whatsapp?: string };

export const TEAM_OVERRIDES: Record<string, Override> = {
  "muhammed-najeeb-nazar": {
    role: "Founder & CEO",
    photo: "/team/najeeb-nazar-card.webp",
    phone: "+971543202530",
    whatsapp: "+971543202530",
  },
};

type MemberLike = {
  slug?: { current?: string };
  role?: string;
  phone?: string;
  whatsapp?: string;
  image?: { asset?: { url?: string } };
};

export function applyTeamOverride<T extends MemberLike>(m: T): T {
  const o = m?.slug?.current ? TEAM_OVERRIDES[m.slug.current] : undefined;
  if (!o) return m;
  return {
    ...m,
    ...(o.role ? { role: o.role } : {}),
    ...(o.phone ? { phone: o.phone } : {}),
    ...(o.whatsapp ? { whatsapp: o.whatsapp } : {}),
    ...(o.photo ? { image: { ...(m.image || {}), asset: { ...(m.image?.asset || {}), url: o.photo } } } : {}),
  };
}
