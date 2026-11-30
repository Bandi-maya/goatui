"use client";

import * as React from "react";
import {
  WheelwrightTimberRow, WheelwrightSeasoningRow, WheelwrightHoopsRow, WheelwrightAxlesRow, WheelwrightCartsRow, WheelwrightJobsRow, WheelwrightPatternsRow, WheelwrightDiametersRow, WheelwrightBenchesRow, WheelwrightQuotesRow, WheelwrightPairsRow, WheelwrightPotsRow,
} from "@goatui/react";

export const WHEELWRIGHT_DEMOS: Record<string, () => React.ReactElement> = {
  "wheelwright-timber-row": () => <WheelwrightTimberRow species={[{ id: "a", label: "Ash", boards: 18 }, { id: "b", label: "Elm", boards: 14 }, { id: "c", label: "Oak", boards: 8 }]} />,
  "wheelwright-seasoning-row": () => <WheelwrightSeasoningRow seasoned={14} needed={24} />,
  "wheelwright-hoops-row": () => <WheelwrightHoopsRow diameters={[{ id: "a", cm: 60, hoops: 6 }, { id: "b", cm: 90, hoops: 5 }, { id: "c", cm: 120, hoops: 3 }]} />,
  "wheelwright-axles-row": () => <WheelwrightAxlesRow lengths={[{ id: "a", cm: 100, axles: 5 }, { id: "b", cm: 150, axles: 4 }, { id: "c", cm: 200, axles: 2 }]} />,
  "wheelwright-carts-row": () => <WheelwrightCartsRow types={[{ id: "a", label: "Hay", carts: 4 }, { id: "b", label: "Dray", carts: 3 }, { id: "c", label: "Trap", carts: 2 }]} />,
  "wheelwright-jobs-row": () => <WheelwrightJobsRow waiting={4} working={2} done={5} />,
  "wheelwright-patterns-row": () => <WheelwrightPatternsRow kinds={[{ id: "a", label: "Cart", patterns: 6 }, { id: "b", label: "Barrow", patterns: 4 }, { id: "c", label: "Trap", patterns: 2 }]} />,
  "wheelwright-diameters-row": () => <WheelwrightDiametersRow bands={[{ id: "a", label: "Small", wheels: 5 }, { id: "b", label: "Medium", wheels: 8 }, { id: "c", label: "Large", wheels: 4 }]} />,
  "wheelwright-benches-row": () => <WheelwrightBenchesRow inUse={3} benches={5} />,
  "wheelwright-quotes-row": () => <WheelwrightQuotesRow sent={4} requested={6} />,
  "wheelwright-pairs-row": () => <WheelwrightPairsRow pairs={7} odd={3} />,
  "wheelwright-pots-row": () => <WheelwrightPotsRow filled={4} pots={6} />,
};
