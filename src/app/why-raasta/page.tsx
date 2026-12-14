import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { WHY_RAASTA } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(WHY_RAASTA);

export default function Page() {
  return <GuidePage guide={WHY_RAASTA} />;
}
