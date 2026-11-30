"use client";

import * as React from "react";
import {
  SkeinNeedRow, SkeinLotRow, SkeinGaugeRow, SkeinNeedleRow, SkeinWeightRow, SkeinFibreRow, SkeinCareRow, SkeinProgressRow, SkeinBasketRow, SkeinSwapRow, SkeinCastOnRow, SkeinDyeRow,
} from "@goatui/react";

export const SKEIN_DEMOS: Record<string, () => React.ReactElement> = {
  "skein-need-row": () => <SkeinNeedRow needMetres={640} perSkeinMetres={200} skeins={4} />,
  "skein-lot-row": () => <SkeinLotRow skeins={[{ id: "a", name: "Moss", lot: "A12" }, { id: "b", name: "Moss", lot: "A12" }, { id: "c", name: "Stone", lot: "B07" }]} />,
  "skein-gauge-row": () => <SkeinGaugeRow measured={22} listed={20} tolerance={1} />,
  "skein-needle-row": () => <SkeinNeedleRow defaultSelected="b" needles={[{ id: "a", mm: 4, left: 6 }, { id: "b", mm: 4.5, left: 2 }, { id: "c", mm: 5, left: 0 }]} />,
  "skein-weight-row": () => <SkeinWeightRow weight="Worsted" listed="DK" />,
  "skein-fibre-row": () => <SkeinFibreRow fibres={[{ id: "a", name: "Merino", percent: 80 }, { id: "b", name: "Nylon", percent: 20 }]} />,
  "skein-care-row": () => <SkeinCareRow wash="hand" tumbleDry={false} />,
  "skein-progress-row": () => <SkeinProgressRow rows={120} done={84} repeatRows={12} />,
  "skein-basket-row": () => <SkeinBasketRow price={9} discountFrom={5} discountPct={10} defaultCount={4} />,
  "skein-swap-row": () => <SkeinSwapRow listedMetres={200} offeredMetres={190} />,
  "skein-caston-row": () => <SkeinCastOnRow widthCm={50} stitchesPer10={22} multiple={4} />,
  "skein-dye-row": () => <SkeinDyeRow batches={[{ id: "a", name: "Heather", readyIn: 0 }, { id: "b", name: "Rust", readyIn: 0 }, { id: "c", name: "Teal", readyIn: 5 }]} />,
};
