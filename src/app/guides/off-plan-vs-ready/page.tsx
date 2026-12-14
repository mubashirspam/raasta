import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { OFFPLAN_VS_READY } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(OFFPLAN_VS_READY);

export default function Page() {
  return <GuidePage guide={OFFPLAN_VS_READY} />;
}
