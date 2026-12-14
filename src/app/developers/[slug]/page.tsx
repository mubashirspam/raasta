import { notFound } from "next/navigation";
import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { DEVELOPER_GUIDES } from "@/app/data/developerGuides";

export const revalidate = 3600;
export const dynamicParams = false;

const find = (slug: string) => DEVELOPER_GUIDES.find((g) => g.path === `/developers/${slug}`);

export function generateStaticParams() {
  return DEVELOPER_GUIDES.map((g) => ({ slug: g.path.split("/").pop()! }));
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
