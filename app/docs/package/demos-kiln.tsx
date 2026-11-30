"use client";

import * as React from "react";
import {
  KilnClayRow, KilnFiringRow, KilnGlazeRow, KilnWheelRow, KilnDryingRow, KilnBisqueRow, KilnCountRow, KilnShelfRow, KilnPickupRow, KilnSeriesRow, KilnToolRow, KilnCreditRow,
} from "@goatui/react";

export const KILN_DEMOS: Record<string, () => React.ReactElement> = {
  "kiln-clay-row": () => <KilnClayRow defaultSelected="st" clays={[{ id: "ter", name: "Terracotta", grams: 2000, price: 7.5, note: "Low fire" }, { id: "st", name: "Stoneware", grams: 2500, price: 9, note: "Fires to cone 6" }, { id: "por", name: "Porcelain", grams: 1000, price: 8.25 }]} />,
  "kiln-firing-row": () => <KilnFiringRow defaultSelected="a" slots={[{ id: "a", kiln: "Kiln 1", day: "Fri 18 Oct", cone: "Cone 6", spaces: 8, taken: 5 }, { id: "b", kiln: "Kiln 2", day: "Sat 19 Oct", cone: "Cone 04", spaces: 6, taken: 6 }, { id: "c", kiln: "Kiln 1", day: "Tue 22 Oct", cone: "Cone 6", spaces: 8, taken: 2 }]} />,
  "kiln-glaze-row": () => <KilnGlazeRow defaultSelected="cel" glazes={[{ id: "cel", name: "Celadon", finish: "gloss", coats: 2 }, { id: "sat", name: "Oatmeal", finish: "satin", coats: 3 }, { id: "mat", name: "Iron speckle", finish: "matte", coats: 2 }]} />,
  "kiln-wheel-row": () => <KilnWheelRow when="Thu 17 Oct, 18:00" defaultSelected="4" wheels={[{ id: "1", label: "1", free: false }, { id: "2", label: "2", free: true }, { id: "3", label: "3", free: false }, { id: "4", label: "4", free: true }, { id: "5", label: "5", free: true }, { id: "6", label: "6", free: true }]} />,
  "kiln-drying-row": () => <KilnDryingRow piece="Tall mug" stages={["Wet", "Leather hard", "Bone dry"]} stageIndex={1} day={2} usualDays={4} />,
  "kiln-bisque-row": () => <KilnBisqueRow piece="Set of three bowls" state="firing" percent={62} />,
  "kiln-count-row": () => <KilnCountRow counts={{ made: 2, bisqued: 3, glazed: 2, finished: 4 }} />,
  "kiln-shelf-row": () => <KilnShelfRow shelf="Shelf B" rows={2} cols={4} mine={[2, 3]} taken={[1, 5, 6]} />,
  "kiln-pickup-row": () => <KilnPickupRow piecesReady={4} lastDay="Fri 8 Nov" defaultSelected="sat" windows={[{ id: "wed", day: "Wed 30 Oct", time: "17:00 to 19:00", open: false }, { id: "sat", day: "Sat 2 Nov", time: "10:00 to 13:00", open: true }, { id: "tue", day: "Tue 5 Nov", time: "17:00 to 19:00", open: true }]} />,
  "kiln-series-row": () => <KilnSeriesRow series="Wheel throwing, 6 weeks" sessions={[{ id: "1", label: "Centring", state: "done" }, { id: "2", label: "Pulling walls", state: "missed" }, { id: "3", label: "Trimming", state: "done" }, { id: "4", label: "Handles", state: "today" }, { id: "5", label: "Glazing", state: "next" }, { id: "6", label: "Showing", state: "next" }]} />,
  "kiln-tool-row": () => <KilnToolRow defaultBorrowed={["rib"]} tools={[{ id: "rib", name: "Rib", left: 3 }, { id: "wire", name: "Cutting wire", left: 0 }, { id: "sponge", name: "Sponge", left: 8 }]} />,
  "kiln-credit-row": () => <KilnCreditRow allowance={30} credits={[{ id: "a", piece: "Bowl cracked in the kiln", date: "Tue 8 Oct", amount: 12, state: "applied" }, { id: "b", piece: "Vase glaze ran", date: "Fri 11 Oct", amount: 8, state: "pending" }]} />,
};
