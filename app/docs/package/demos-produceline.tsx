"use client";

import * as React from "react";
import {
  ProducelineWeighRow, ProducelineRipeRow, ProducelineCrateRow, ProducelineBunchRow, ProducelineDealRow, ProducelineChangeRow, ProducelineOriginRow, ProducelineMixRow, ProducelineCullRow, ProducelineRoundRow, ProducelineTareRow, ProducelineTrayRow,
} from "@goatui/react";

export const PRODUCELINE_DEMOS: Record<string, () => React.ReactElement> = {
  "produceline-weigh-row": () => <ProducelineWeighRow kg={1.35} pricePerKg={3.2} />,
  "produceline-ripe-row": () => <ProducelineRipeRow item="Pears" stage={2} />,
  "produceline-crate-row": () => <ProducelineCrateRow left={3} total={12} lowAt={4} />,
  "produceline-bunch-row": () => <ProducelineBunchRow bunches={4} perBunch={6} price={2.5} />,
  "produceline-deal-row": () => <ProducelineDealRow bought={3} dealQty={3} dealPrice={5} unit={2} />,
  "produceline-change-row": () => <ProducelineChangeRow due={13.4} tendered={20} />,
  "produceline-origin-row": () => <ProducelineOriginRow farm="Hill Farm" daysOld={2} limitDays={4} />,
  "produceline-mix-row": () => <ProducelineMixRow parts={[{ id: "a", label: "Apples", kg: 1, rate: 3 }, { id: "b", label: "Pears", kg: 0.5, rate: 3 }]} />,
  "produceline-cull-row": () => <ProducelineCullRow sold={18} culled={2} />,
  "produceline-round-row": () => <ProducelineRoundRow total={4.37} step={0.05} />,
  "produceline-tare-row": () => <ProducelineTareRow grossKg={1.8} tareKg={0.3} />,
  "produceline-tray-row": () => <ProducelineTrayRow pieces={14} capacity={20} />,
};
