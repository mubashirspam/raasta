import { GuidePage, guideMetadata } from "@/app/components/GuidePage";
import { NRI } from "@/app/data/guides";

export const revalidate = 3600;
export const metadata = guideMetadata(NRI);

export default function Page() {
  return <GuidePage guide={NRI} />;
}
