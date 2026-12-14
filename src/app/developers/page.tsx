import { GuideIndex, indexMetadata } from "@/app/components/GuideIndex";
import { DEVELOPER_GUIDES } from "@/app/data/developerGuides";

const T = "Dubai developers";
const D = "Buy off-plan and ready property from Emaar, DAMAC, Sobha and Danube: their communities, payment plans and what to check before booking.";
export const metadata = indexMetadata("/developers", T, D);

export default function Page() {
  return <GuideIndex path="/developers" title={T} intro={D} guides={DEVELOPER_GUIDES} />;
}
