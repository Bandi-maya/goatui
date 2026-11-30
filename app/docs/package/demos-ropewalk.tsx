"use client";

import * as React from "react";
import {
  RopewalkStrandsRow, RopewalkTravellerRow, RopewalkHanksRow, RopewalkCoilsRow, RopewalkHeadsRow, RopewalkLayingRow, RopewalkTarringRow, RopewalkDryingRow, RopewalkSplicesRow, RopewalkWhippingRow, RopewalkCutlistRow, RopewalkProofsRow,
} from "@goatui/react";

export const ROPEWALK_DEMOS: Record<string, () => React.ReactElement> = {
  "ropewalk-strands-row": () => <RopewalkStrandsRow twisted={6} planned={9} />,
  "ropewalk-traveller-row": () => <RopewalkTravellerRow position={48} length={120} />,
  "ropewalk-hanks-row": () => <RopewalkHanksRow origins={[{ id: "a", label: "Italian", hanks: 18 }, { id: "b", label: "Baltic", hanks: 14 }, { id: "c", label: "Local", hanks: 8 }]} />,
  "ropewalk-coils-row": () => <RopewalkCoilsRow lengths={[{ id: "a", label: "25 m", coils: 6 }, { id: "b", label: "50 m", coils: 3 }, { id: "c", label: "100 m", coils: 0 }]} />,
  "ropewalk-heads-row": () => <RopewalkHeadsRow heads={[{ id: "a", label: "Head 1", running: true }, { id: "b", label: "Head 2", running: true }, { id: "c", label: "Head 3", running: false }, { id: "d", label: "Head 4", running: true }]} />,
  "ropewalk-laying-row": () => <RopewalkLayingRow spun={7} laid={4} closed={2} />,
  "ropewalk-tarring-row": () => <RopewalkTarringRow vats={[{ id: "a", label: "Vat 1", litres: 90, capacity: 120 }, { id: "b", label: "Vat 2", litres: 60, capacity: 120 }]} />,
  "ropewalk-drying-row": () => <RopewalkDryingRow batches={[{ id: "a", label: "Batch 4", day: 3, days: 6 }, { id: "b", label: "Batch 5", day: 6, days: 6 }]} />,
  "ropewalk-splices-row": () => <RopewalkSplicesRow made={7} ordered={10} />,
  "ropewalk-whipping-row": () => <RopewalkWhippingRow whipped={5} cut={8} />,
  "ropewalk-cutlist-row": () => <RopewalkCutlistRow orders={[{ id: "a", label: "12 m x 3", state: "waiting" }, { id: "b", label: "30 m x 1", state: "cut" }, { id: "c", label: "8 m x 6", state: "shipped" }]} />,
  "ropewalk-proofs-row": () => <RopewalkProofsRow samples={[{ id: "a", label: "Sample A", value: 22 }, { id: "b", label: "Sample B", value: 27 }, { id: "c", label: "Sample C", value: 24 }]} />,
};
