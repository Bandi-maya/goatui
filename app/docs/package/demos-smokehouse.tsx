"use client";

import * as React from "react";
import {
  SmokehouseRacksRow, SmokehouseWoodsRow, SmokehouseBrineRow, SmokehouseRunsRow, SmokehouseLarderRow, SmokehouseLabelsRow, SmokehousePacksRow, SmokehouseStallsRow, SmokehouseWeightsRow, SmokehouseVentsRow, SmokehouseTagsRow, SmokehouseChambersRow,
} from "@goatui/react";

export const SMOKEHOUSE_DEMOS: Record<string, () => React.ReactElement> = {
  "smokehouse-racks-row": () => <SmokehouseRacksRow used={5} racks={8} />,
  "smokehouse-woods-row": () => <SmokehouseWoodsRow kinds={[{ id: "a", label: "Apple", bags: 6 }, { id: "b", label: "Oak", bags: 5 }, { id: "c", label: "Alder", bags: 3 }]} />,
  "smokehouse-brine-row": () => <SmokehouseBrineRow soaked={6} set={12} />,
  "smokehouse-runs-row": () => <SmokehouseRunsRow waiting={3} smoking={2} done={4} />,
  "smokehouse-larder-row": () => <SmokehouseLarderRow products={[{ id: "a", label: "Ham", pieces: 6 }, { id: "b", label: "Trout", pieces: 5 }, { id: "c", label: "Cheese", pieces: 3 }]} />,
  "smokehouse-labels-row": () => <SmokehouseLabelsRow printed={6} packs={9} />,
  "smokehouse-packs-row": () => <SmokehousePacksRow sealed={7} packed={10} />,
  "smokehouse-stalls-row": () => <SmokehouseStallsRow stalls={[{ id: "a", label: "Fri Market", day: "6 Sep" }, { id: "b", label: "Hall Fair", day: "14 Sep" }]} />,
  "smokehouse-weights-row": () => <SmokehouseWeightsRow products={[{ id: "a", label: "Salmon", kg: 18 }, { id: "b", label: "Ham", kg: 14 }, { id: "c", label: "Cheese", kg: 10 }]} />,
  "smokehouse-vents-row": () => <SmokehouseVentsRow open={3} vents={4} />,
  "smokehouse-tags-row": () => <SmokehouseTagsRow tied={8} items={12} />,
  "smokehouse-chambers-row": () => <SmokehouseChambersRow inUse={2} chambers={3} />,
};
