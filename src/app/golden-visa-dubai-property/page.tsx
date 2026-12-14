import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { GOLDEN_VISA } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(GOLDEN_VISA);

export default function Page() {
  return <GuidePage guide={GOLDEN_VISA} />;
}
