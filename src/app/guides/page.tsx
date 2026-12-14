import { GuideIndex, indexMetadata } from "@/app/components/GuideIndex";
import { GOLDEN_VISA, NRI, UNDER_1M, AFFORDABLE_OFFPLAN, OFFPLAN_VS_READY } from "@/app/data/guides";

const T = "Dubai property buyer's guides";
const D = "Plain-English guides to buying property in Dubai: Golden Visa, buying from India, budgets, off-plan payment plans and costs.";
export const metadata = indexMetadata("/guides", T, D);

export default function Page() {
  return (
    <GuideIndex
      path="/guides"
      title={T}
      intro={D}
      guides={[OFFPLAN_VS_READY, GOLDEN_VISA, NRI, UNDER_1M, AFFORDABLE_OFFPLAN]}
    />
  );
}
