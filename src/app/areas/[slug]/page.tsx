import { notFound } from "next/navigation";
import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { AREA_GUIDES } from "@/app/data/areaGuides";

export const revalidate = 3600;
export const dynamicParams = false;

const find = (slug: string) => AREA_GUIDES.find((g) => g.path === `/areas/${slug}`);

export function generateStaticParams() {
  return AREA_GUIDES.map((g) => ({ slug: g.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  return g ? guideMetadata(g) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) notFound();
  return <GuidePage guide={g} />;
}
