"use client";

import * as React from "react";
import {
  TruestandWobbleRow, TruestandHopRow, TruestandDishRow, TruestandSpokeRow, TruestandSpreadRow, TruestandRimRow, TruestandHubRow, TruestandPassRow, TruestandTurnRow, TruestandPlayRow, TruestandTimeRow, TruestandReadyRow,
} from "@goatui/react";

export const TRUESTAND_DEMOS: Record<string, () => React.ReactElement> = {
  "truestand-wobble-row": () => <TruestandWobbleRow readings={[0.2, 0.4, 0.8, 0.3, 0.6, 0.1]} limitMm={0.5} />,
  "truestand-hop-row": () => <TruestandHopRow hopMm={0.4} limitMm={0.5} />,
  "truestand-dish-row": () => <TruestandDishRow offsetMm={1.2} limitMm={1} />,
  "truestand-spoke-row": () => <TruestandSpokeRow tensions={[100, 102, 98, 120, 80, 101]} target={100} bandPct={10} />,
  "truestand-spread-row": () => <TruestandSpreadRow avg={105} minKgf={95} maxKgf={114} limitPct={15} />,
  "truestand-rim-row": () => <TruestandRimRow defaultSelected="a" rims={[{ id: "a", name: "700c", mm: 622 }, { id: "b", name: "650b", mm: 584 }, { id: "c", name: "26 in", mm: 559 }]} />,
  "truestand-hub-row": () => <TruestandHubRow defaultSelected={110} />,
  "truestand-pass-row": () => <TruestandPassRow done={2} planned={4} />,
  "truestand-turn-row": () => <TruestandTurnRow moves={[2, 2, 1, 1, -1, -1]} />,
  "truestand-play-row": () => <TruestandPlayRow playMm={0.1} limitMm={0.2} />,
  "truestand-time-row": () => <TruestandTimeRow min={45} rate={60} />,
  "truestand-ready-row": () => <TruestandReadyRow jobs={[{ id: "a", label: "Front 700c", stage: "ready" }, { id: "b", label: "Rear 700c", stage: "stand" }, { id: "c", label: "Front 26 in", stage: "waiting" }, { id: "d", label: "Rear 26 in", stage: "waiting" }]} />,
};
