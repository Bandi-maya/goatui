"use client";

import * as React from "react";
import {
  PharmacyhatchFormsRow, PharmacyhatchVialsRow, PharmacyhatchGlovesRow, PharmacyhatchMortarsRow, PharmacyhatchReturnsRow, PharmacyhatchRushRow, PharmacyhatchShelvesRow, PharmacyhatchScalesRow, PharmacyhatchBatchesRow, PharmacyhatchTalliesRow, PharmacyhatchSealsRow, PharmacyhatchShiftsRow,
} from "@goatui/react";

export const PHARMACYHATCH_DEMOS: Record<string, () => React.ReactElement> = {
  "pharmacyhatch-forms-row": () => <PharmacyhatchFormsRow forms={[{ id: "a", label: "Tablets", packs: 24 }, { id: "b", label: "Syrups", packs: 10 }, { id: "c", label: "Creams", packs: 6 }]} />,
  "pharmacyhatch-vials-row": () => <PharmacyhatchVialsRow sizes={[{ id: "a", ml: 10, vials: 12 }, { id: "b", ml: 30, vials: 8 }, { id: "c", ml: 50, vials: 4 }]} />,
  "pharmacyhatch-gloves-row": () => <PharmacyhatchGlovesRow sizes={[{ id: "a", label: "S", boxes: 2 }, { id: "b", label: "M", boxes: 5 }, { id: "c", label: "L", boxes: 3 }]} />,
  "pharmacyhatch-mortars-row": () => <PharmacyhatchMortarsRow methods={[{ id: "a", label: "Pestle", preps: 3 }, { id: "b", label: "Slab", preps: 2 }]} />,
  "pharmacyhatch-returns-row": () => <PharmacyhatchReturnsRow bins={[{ id: "a", label: "Tablets", items: 9 }, { id: "b", label: "Liquids", items: 6 }, { id: "c", label: "Sharps", items: 3 }]} />,
  "pharmacyhatch-rush-row": () => <PharmacyhatchRushRow hours={[{ id: "a", label: "9:00", scripts: 12 }, { id: "b", label: "10:00", scripts: 20 }, { id: "c", label: "11:00", scripts: 31 }, { id: "d", label: "12:00", scripts: 18 }]} />,
  "pharmacyhatch-shelves-row": () => <PharmacyhatchShelvesRow filled={5} bays={8} />,
  "pharmacyhatch-scales-row": () => <PharmacyhatchScalesRow weighed={12} target={15} />,
  "pharmacyhatch-batches-row": () => <PharmacyhatchBatchesRow checked={3} received={5} />,
  "pharmacyhatch-tallies-row": () => <PharmacyhatchTalliesRow counted={24} items={30} />,
  "pharmacyhatch-seals-row": () => <PharmacyhatchSealsRow used={14} roll={50} />,
  "pharmacyhatch-shifts-row": () => <PharmacyhatchShiftsRow covered={6} blocks={8} />,
};
