"use client";

import * as React from "react";
import {
  IcerinkSharpenRow, IcerinkScoreRow, IcerinkPenaltyRow, IcerinkFlowRow, IcerinkZonesRow, IcerinkMusicRow, IcerinkSticksRow, IcerinkCafeRow, IcerinkClassRow, IcerinkFramesRow, IcerinkBenchRow, IcerinkWarmRow,
} from "@goatui/react";

export const ICERINK_DEMOS: Record<string, () => React.ReactElement> = {
  "icerink-sharpen-row": () => <IcerinkSharpenRow tickets={[{ id: "a", label: "Ava", state: "ready" }, { id: "b", label: "Ben", state: "cutting" }, { id: "c", label: "Cy", state: "waiting" }]} />,
  "icerink-score-row": () => <IcerinkScoreRow periods={[{ id: "a", label: "P1", homeGoals: 1, awayGoals: 0 }, { id: "b", label: "P2", homeGoals: 1, awayGoals: 2 }, { id: "c", label: "P3", homeGoals: 1, awayGoals: 0 }]} />,
  "icerink-penalty-row": () => <IcerinkPenaltyRow penalties={[{ id: "a", label: "No. 7", minutes: 2 }, { id: "b", label: "No. 12", minutes: 2 }]} />,
  "icerink-flow-row": () => <IcerinkFlowRow direction="clockwise" />,
  "icerink-zones-row": () => <IcerinkZonesRow zones={[{ id: "a", label: "North", count: 12 }, { id: "b", label: "Centre", count: 20 }, { id: "c", label: "South", count: 8 }]} />,
  "icerink-music-row": () => <IcerinkMusicRow tracks={[{ id: "a", label: "Opening" }, { id: "b", label: "Waltz" }, { id: "c", label: "Reel" }, { id: "d", label: "Closing" }]} current={1} />,
  "icerink-sticks-row": () => <IcerinkSticksRow sticks={[{ id: "a", label: "1", present: true }, { id: "b", label: "2", present: true }, { id: "c", label: "3", present: false }, { id: "d", label: "4", present: true }, { id: "e", label: "5", present: true }, { id: "f", label: "6", present: false }, { id: "g", label: "7", present: true }]} />,
  "icerink-cafe-row": () => <IcerinkCafeRow orders={[{ id: "a", label: "Order 41", ready: true }, { id: "b", label: "Order 42", ready: true }, { id: "c", label: "Order 43", ready: false }, { id: "d", label: "Order 44", ready: false }]} />,
  "icerink-class-row": () => <IcerinkClassRow levels={[{ id: "a", label: "Level 1", count: 8 }, { id: "b", label: "Level 2", count: 6 }, { id: "c", label: "Level 3", count: 4 }]} />,
  "icerink-frames-row": () => <IcerinkFramesRow lent={3} fleet={8} />,
  "icerink-bench-row": () => <IcerinkBenchRow players={[{ id: "a", label: "7", onIce: true }, { id: "b", label: "9", onIce: true }, { id: "c", label: "12", onIce: false }, { id: "d", label: "14", onIce: true }, { id: "e", label: "17", onIce: false }, { id: "f", label: "21", onIce: false }]} />,
  "icerink-warm-row": () => <IcerinkWarmRow taken={14} seats={20} />,
};
