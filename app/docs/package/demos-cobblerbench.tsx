"use client";

import * as React from "react";
import {
  CobblerbenchWeltsRow, CobblerbenchEyeletsRow, CobblerbenchShanksRow, CobblerbenchVampsRow, CobblerbenchCollarsRow, CobblerbenchRandsRow, CobblerbenchInsolesRow, CobblerbenchBucklesRow, CobblerbenchRivetsRow, CobblerbenchDubbinsRow, CobblerbenchMidsolesRow, CobblerbenchMendsRow,
} from "@goatui/react";

export const COBBLERBENCH_DEMOS: Record<string, () => React.ReactElement> = {
  "cobblerbench-welts-row": () => <CobblerbenchWeltsRow sewn={2} welts={5} />,
  "cobblerbench-eyelets-row": () => <CobblerbenchEyeletsRow set={6} eyelets={8} />,
  "cobblerbench-shanks-row": () => <CobblerbenchShanksRow fitted={1} shanks={3} />,
  "cobblerbench-vamps-row": () => <CobblerbenchVampsRow patched={3} vamps={6} />,
  "cobblerbench-collars-row": () => <CobblerbenchCollarsRow padded={2} collars={4} />,
  "cobblerbench-rands-row": () => <CobblerbenchRandsRow glued={4} rands={7} />,
  "cobblerbench-insoles-row": () => <CobblerbenchInsolesRow insoles={[{ id: "a", eu: 40, stock: 4 }, { id: "b", eu: 42, stock: 3 }, { id: "c", eu: 44, stock: 3 }, { id: "d", eu: 46, stock: 1 }]} />,
  "cobblerbench-buckles-row": () => <CobblerbenchBucklesRow buckles={[{ id: "a", mm: 15, stock: 6 }, { id: "b", mm: 20, stock: 5 }, { id: "c", mm: 25, stock: 3 }]} />,
  "cobblerbench-rivets-row": () => <CobblerbenchRivetsRow rivets={[{ id: "a", label: "Brass", stock: 30 }, { id: "b", label: "Steel", stock: 20 }, { id: "c", label: "Nickel", stock: 8 }]} />,
  "cobblerbench-dubbins-row": () => <CobblerbenchDubbinsRow dubbins={[{ id: "a", label: "Neutral", tins: 5 }, { id: "b", label: "Brown", tins: 3 }, { id: "c", label: "Black", tins: 1 }]} />,
  "cobblerbench-midsoles-row": () => <CobblerbenchMidsolesRow midsoles={[{ id: "a", label: "Leather", sheets: 5 }, { id: "b", label: "Rubber", sheets: 3 }, { id: "c", label: "Cork", sheets: 2 }]} />,
  "cobblerbench-mends-row": () => <CobblerbenchMendsRow kinds={[{ id: "a", label: "Resole", mends: 6 }, { id: "b", label: "Reheel", mends: 4 }, { id: "c", label: "Stretch", mends: 3 }, { id: "d", label: "Stitch", mends: 2 }]} />,
};
