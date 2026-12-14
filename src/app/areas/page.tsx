import { GuideIndex, indexMetadata } from "@/app/components/GuideIndex";
import { AREA_GUIDES } from "@/app/data/areaGuides";

const T = "Dubai area guides";
const D = "Where to buy property in Dubai: guides to Business Bay, JVC, Dubai Hills Estate, Dubai South and Dubailand, with live projects.";
export const metadata = indexMetadata("/areas", T, D);

export default function Page() {
  return <GuideIndex path="/areas" title={T} intro={D} guides={AREA_GUIDES} />;
}
