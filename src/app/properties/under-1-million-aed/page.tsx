import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { UNDER_1M } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(UNDER_1M);

export default function Page() {
  return <GuidePage guide={UNDER_1M} />;
}
