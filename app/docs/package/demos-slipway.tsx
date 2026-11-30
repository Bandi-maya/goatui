"use client";

import * as React from "react";
import {
  SlipwayHullsRow, SlipwayCradlesRow, SlipwayWinchRow, SlipwayRegisterRow, SlipwayWeightsRow, SlipwayLevelsRow, SlipwayLiftsRow, SlipwayShedsRow, SlipwayLaunchedRow, SlipwayCoversRow, SlipwayRopesRow, SlipwayNoticesRow,
} from "@goatui/react";

export const SLIPWAY_DEMOS: Record<string, () => React.ReactElement> = {
  "slipway-hulls-row": () => <SlipwayHullsRow lengthM={7.2} limitM={8} />,
  "slipway-cradles-row": () => <SlipwayCradlesRow cradles={[{ id: "a", label: "C1", occupied: true }, { id: "b", label: "C2", occupied: true }, { id: "c", label: "C3", occupied: false }, { id: "d", label: "C4", occupied: true }, { id: "e", label: "C5", occupied: false }]} />,
  "slipway-winch-row": () => <SlipwayWinchRow paidOut={18} cableM={30} />,
  "slipway-register-row": () => <SlipwayRegisterRow boats={[{ id: "a", label: "Wren", sail: "142", state: "ashore" }, { id: "b", label: "Tern", sail: "207", state: "afloat" }, { id: "c", label: "Skua", sail: "311", state: "ashore" }]} />,
  "slipway-weights-row": () => <SlipwayWeightsRow kg={1350} ratedKg={1500} />,
  "slipway-levels-row": () => <SlipwayLevelsRow level={2.4} low={1.8} high={3} />,
  "slipway-lifts-row": () => <SlipwayLiftsRow hours={[{ id: "a", label: "09:00", count: 2 }, { id: "b", label: "10:00", count: 4 }, { id: "c", label: "11:00", count: 3 }]} />,
  "slipway-sheds-row": () => <SlipwayShedsRow sheds={[{ id: "a", label: "A1", state: "used" }, { id: "b", label: "A2", state: "used" }, { id: "c", label: "A3", state: "free" }, { id: "d", label: "B1", state: "closed" }, { id: "e", label: "B2", state: "used" }]} />,
  "slipway-launched-row": () => <SlipwayLaunchedRow launches={[{ id: "a", label: "Tern", time: "10:05" }, { id: "b", label: "Skua", time: "10:40" }, { id: "c", label: "Wren", time: "11:20" }]} />,
  "slipway-covers-row": () => <SlipwayCoversRow covers={[{ id: "a", label: "Wren", on: true }, { id: "b", label: "Tern", on: false }, { id: "c", label: "Skua", on: true }, { id: "d", label: "Gull", on: false }]} />,
  "slipway-ropes-row": () => <SlipwayRopesRow ropes={[{ id: "a", label: "Bow", metres: 6 }, { id: "b", label: "Stern", metres: 4 }, { id: "c", label: "Spring", metres: 8 }]} />,
  "slipway-notices-row": () => <SlipwayNoticesRow notices={[{ id: "a", label: "Closed", count: 1 }, { id: "b", label: "Info", count: 2 }, { id: "c", label: "Hazard", count: 0 }]} />,
};
