"use client";

import * as React from "react";
import {
  HatshopBlocksRow, HatshopBrimsRow, HatshopFeltsRow, HatshopTrimsRow, HatshopCommissionsRow, HatshopDepositRow, HatshopHireRow, HatshopHeadsRow, HatshopLeadRow, HatshopRangesRow, HatshopRepairsRow, HatshopReturnsRow,
} from "@goatui/react";

export const HATSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "hatshop-blocks-row": () => <HatshopBlocksRow inUse={6} total={12} />,
  "hatshop-brims-row": () => <HatshopBrimsRow widths={[{ id: "a", cm: 5 }, { id: "b", cm: 6 }, { id: "c", cm: 8 }, { id: "d", cm: 9 }]} />,
  "hatshop-felts-row": () => <HatshopFeltsRow felts={[{ id: "a", label: "Wool felt", metres: 6.5 }, { id: "b", label: "Fur felt", metres: 4 }, { id: "c", label: "Velour", metres: 2 }]} />,
  "hatshop-trims-row": () => <HatshopTrimsRow trims={[{ id: "a", label: "Feathers", count: 12 }, { id: "b", label: "Flowers", count: 9 }, { id: "c", label: "Pins", count: 6 }]} />,
  "hatshop-commissions-row": () => <HatshopCommissionsRow orders={[{ id: "a", label: "Mrs Rao", state: "blocking" }, { id: "b", label: "Mr Lee", state: "blocking" }, { id: "c", label: "Ms Dutt", state: "trimming" }, { id: "d", label: "Joe", state: "trimming" }, { id: "e", label: "Isha", state: "ready" }]} />,
  "hatshop-deposit-row": () => <HatshopDepositRow paid={40} price={120} />,
  "hatshop-hire-row": () => <HatshopHireRow out={6} back={2} />,
  "hatshop-heads-row": () => <HatshopHeadsRow dressed={7} heads={10} />,
  "hatshop-lead-row": () => <HatshopLeadRow done={2} weeks={6} />,
  "hatshop-ranges-row": () => <HatshopRangesRow ranges={[{ id: "a", label: "Spring", count: 12 }, { id: "b", label: "Summer", count: 9 }]} />,
  "hatshop-repairs-row": () => <HatshopRepairsRow repairs={[{ id: "a", label: "Reshape", count: 2 }, { id: "b", label: "Reline", count: 1 }, { id: "c", label: "Retrim", count: 1 }]} />,
  "hatshop-returns-row": () => <HatshopReturnsRow reasons={[{ id: "a", label: "Size", count: 2 }, { id: "b", label: "Mind", count: 2 }, { id: "c", label: "Fault", count: 1 }]} />,
};
