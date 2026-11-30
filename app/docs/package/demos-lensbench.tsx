"use client";

import * as React from "react";
import {
  LensbenchScratchRow, LensbenchHingeRow, LensbenchTiltRow, LensbenchDrawerRow, LensbenchSlotRow, LensbenchTagRow, LensbenchPolishRow, LensbenchBagRow, LensbenchCureRow, LensbenchQuoteRow, LensbenchShapeRow, LensbenchMethodRow,
} from "@goatui/react";

export const LENSBENCH_DEMOS: Record<string, () => React.ReactElement> = {
  "lensbench-scratch-row": () => <LensbenchScratchRow right={2} left={0} />,
  "lensbench-hinge-row": () => <LensbenchHingeRow angle={104} minAngle={85} maxAngle={100} />,
  "lensbench-tilt-row": () => <LensbenchTiltRow tiltMm={2} limitMm={1} />,
  "lensbench-drawer-row": () => <LensbenchDrawerRow drawers={[{ id: "a", name: "Nose pads", left: 24, lowAt: 10 }, { id: "b", name: "Arm screws", left: 6, lowAt: 10 }, { id: "c", name: "Arm tips", left: 0, lowAt: 4 }, { id: "d", name: "Hinge pins", left: 18, lowAt: 8 }]} />,
  "lensbench-slot-row": () => <LensbenchSlotRow slotMin={30} jobs={[{ id: "a", name: "Arm screw", minutes: 5 }, { id: "b", name: "Nose pads", minutes: 8 }, { id: "c", name: "Frame glue", minutes: 12 }]} />,
  "lensbench-tag-row": () => <LensbenchTagRow tag="214" bag="241" />,
  "lensbench-polish-row": () => <LensbenchPolishRow planned={4} defaultDone={2} />,
  "lensbench-bag-row": () => <LensbenchBagRow defaultPacked={["a", "c"]} items={[{ id: "a", name: "Case" }, { id: "b", name: "Cloth" }, { id: "c", name: "Spare screws" }]} />,
  "lensbench-cure-row": () => <LensbenchCureRow elapsed={12} cure={30} />,
  "lensbench-quote-row": () => <LensbenchQuoteRow lines={[{ id: "a", label: "Nose pads", qty: 1, price: 4.5 }, { id: "b", label: "Arm screw", qty: 2, price: 3 }, { id: "c", label: "Straighten", qty: 1, price: 0 }]} />,
  "lensbench-shape-row": () => <LensbenchShapeRow defaultSelected="cat" />,
  "lensbench-method-row": () => <LensbenchMethodRow materials={[{ id: "a", name: "Acetate", methods: [{ id: "a1", label: "Glue", ok: true }, { id: "a2", label: "Solder", ok: false }, { id: "a3", label: "New screw", ok: true }] }, { id: "b", name: "Titanium", methods: [{ id: "b1", label: "Glue", ok: false }, { id: "b2", label: "Solder", ok: true }, { id: "b3", label: "New screw", ok: true }] }]} />,
};
