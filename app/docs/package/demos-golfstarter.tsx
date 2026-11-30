"use client";

import * as React from "react";
import {
  GolfstarterTeeRow, GolfstarterSheetRow, GolfstarterFourRow, GolfstarterHolesRow, GolfstarterRoundRow, GolfstarterCartsRow, GolfstarterFeeRow, GolfstarterGapRow, GolfstarterWaitRow, GolfstarterCardsRow, GolfstarterOpenRow, GolfstarterBackRow,
} from "@goatui/react";

export const GOLFSTARTER_DEMOS: Record<string, () => React.ReactElement> = {
  "golfstarter-tee-row": () => <GolfstarterTeeRow teeMin={552} nowMin={540} />,
  "golfstarter-sheet-row": () => <GolfstarterSheetRow taken={42} slots={56} />,
  "golfstarter-four-row": () => <GolfstarterFourRow players={3} />,
  "golfstarter-holes-row": () => <GolfstarterHolesRow played={12} />,
  "golfstarter-round-row": () => <GolfstarterRoundRow elapsed={120} targetMin={240} />,
  "golfstarter-carts-row": () => <GolfstarterCartsRow out={15} fleet={24} />,
  "golfstarter-fee-row": () => <GolfstarterFeeRow fee={30} players={4} extras={[{ id: "a", label: "Buggy", price: 12, qty: 2 }]} />,
  "golfstarter-gap-row": () => <GolfstarterGapRow gapMin={9} targetMin={10} />,
  "golfstarter-wait-row": () => <GolfstarterWaitRow waiting={3} minEach={8} />,
  "golfstarter-cards-row": () => <GolfstarterCardsRow items={[{ id: "a", label: "Scorecard", given: true }, { id: "b", label: "Pencil", given: true }, { id: "c", label: "Course map", given: false }]} />,
  "golfstarter-open-row": () => <GolfstarterOpenRow open={16} />,
  "golfstarter-back-row": () => <GolfstarterBackRow back={5} wentOut={8} />,
};
