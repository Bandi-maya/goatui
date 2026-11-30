"use client";

import * as React from "react";
import {
  PottingbenchSizeRow, PottingbenchMixRow, PottingbenchFillRow, PottingbenchBenchRow, PottingbenchTrayRow, PottingbenchSowRow, PottingbenchLightRow, PottingbenchDampRow, PottingbenchHardenRow, PottingbenchTagRow, PottingbenchBatchRow, PottingbenchRootRow,
} from "@goatui/react";

export const POTTINGBENCH_DEMOS: Record<string, () => React.ReactElement> = {
  "pottingbench-size-row": () => <PottingbenchSizeRow fromCm={12} toCm={15} />,
  "pottingbench-mix-row": () => <PottingbenchMixRow parts={[{ id: "a", label: "Bark", parts: 2 }, { id: "b", label: "Grit", parts: 1 }, { id: "c", label: "Peat", parts: 1 }]} />,
  "pottingbench-fill-row": () => <PottingbenchFillRow usedL={18} bagL={40} />,
  "pottingbench-bench-row": () => <PottingbenchBenchRow pots={14} listed={20} />,
  "pottingbench-tray-row": () => <PottingbenchTrayRow rows={4} cols={6} sown={18} />,
  "pottingbench-sow-row": () => <PottingbenchSowRow days={6} windowDays={10} />,
  "pottingbench-light-row": () => <PottingbenchLightRow value={6} low={4} high={8} />,
  "pottingbench-damp-row": () => <PottingbenchDampRow value={42} low={35} high={55} />,
  "pottingbench-harden-row": () => <PottingbenchHardenRow day={3} days={7} />,
  "pottingbench-tag-row": () => <PottingbenchTagRow plant="Lavender" potLitres={3} price={8.5} />,
  "pottingbench-batch-row": () => <PottingbenchBatchRow batches={[{ id: "a", label: "Lavender", ready: true }, { id: "b", label: "Rosemary", ready: false }, { id: "c", label: "Thyme", ready: true }]} />,
  "pottingbench-root-row": () => <PottingbenchRootRow rooted={9} cuttings={12} />,
};
