import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { AFFORDABLE_OFFPLAN } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(AFFORDABLE_OFFPLAN);

export default function Page() {
  return <GuidePage guide={AFFORDABLE_OFFPLAN} />;
}
