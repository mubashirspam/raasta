// Every guide page, for the sitemap and llms.txt-style listings.
import { GOLDEN_VISA, NRI, UNDER_1M, AFFORDABLE_OFFPLAN, OFFPLAN_VS_READY, WHY_RAASTA } from "./guides";
import { AREA_GUIDES } from "./areaGuides";
import { DEVELOPER_GUIDES } from "./developerGuides";

export const GUIDES = [
  GOLDEN_VISA,
  NRI,
  UNDER_1M,
  AFFORDABLE_OFFPLAN,
  OFFPLAN_VS_READY,
  WHY_RAASTA,
  ...AREA_GUIDES,
  ...DEVELOPER_GUIDES,
];
