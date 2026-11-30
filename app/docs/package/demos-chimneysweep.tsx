"use client";

import * as React from "react";
import {
  ChimneysweepFluesRow, ChimneysweepCallsRow, ChimneysweepSacksRow, ChimneysweepRodsRow, ChimneysweepSheetsRow, ChimneysweepKitRow, ChimneysweepBrushesRow, ChimneysweepFuelsRow, ChimneysweepCowlsRow, ChimneysweepLinersRow, ChimneysweepDaysRow, ChimneysweepAreasRow,
} from "@goatui/react";

export const CHIMNEYSWEEP_DEMOS: Record<string, () => React.ReactElement> = {
  "chimneysweep-flues-row": () => <ChimneysweepFluesRow swept={4} booked={6} />,
  "chimneysweep-calls-row": () => <ChimneysweepCallsRow done={4} calls={7} />,
  "chimneysweep-sacks-row": () => <ChimneysweepSacksRow full={3} sacks={5} />,
  "chimneysweep-rods-row": () => <ChimneysweepRodsRow joined={4} rods={6} />,
  "chimneysweep-sheets-row": () => <ChimneysweepSheetsRow laid={3} sheets={4} />,
  "chimneysweep-kit-row": () => <ChimneysweepKitRow packed={5} items={8} />,
  "chimneysweep-brushes-row": () => <ChimneysweepBrushesRow heads={[{ id: "a", mm: 150, heads: 4 }, { id: "b", mm: 200, heads: 3 }, { id: "c", mm: 300, heads: 2 }]} />,
  "chimneysweep-fuels-row": () => <ChimneysweepFuelsRow fuels={[{ id: "a", label: "Wood", calls: 7 }, { id: "b", label: "Coal", calls: 4 }, { id: "c", label: "Oil", calls: 3 }]} />,
  "chimneysweep-cowls-row": () => <ChimneysweepCowlsRow types={[{ id: "a", label: "Round", cowls: 5 }, { id: "b", label: "Flat", cowls: 4 }, { id: "c", label: "Hood", cowls: 2 }]} />,
  "chimneysweep-liners-row": () => <ChimneysweepLinersRow diameters={[{ id: "a", mm: 125, liners: 3 }, { id: "b", mm: 150, liners: 3 }, { id: "c", mm: 200, liners: 2 }]} />,
  "chimneysweep-days-row": () => <ChimneysweepDaysRow days={[{ id: "a", label: "Mon", calls: 4 }, { id: "b", label: "Tue", calls: 6 }, { id: "c", label: "Wed", calls: 3 }, { id: "d", label: "Thu", calls: 9 }]} />,
  "chimneysweep-areas-row": () => <ChimneysweepAreasRow areas={[{ id: "a", label: "Mill Lane", calls: 5 }, { id: "b", label: "The Green", calls: 4 }, { id: "c", label: "Hill End", calls: 3 }]} />,
};
