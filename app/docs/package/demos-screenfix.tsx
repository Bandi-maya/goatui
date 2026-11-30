"use client";

import * as React from "react";
import {
  ScreenfixHealthRow, ScreenfixCyclesRow, ScreenfixPartRow, ScreenfixQueueRow, ScreenfixSpaceRow, ScreenfixTestRow, ScreenfixImeiRow, ScreenfixLiquidRow, ScreenfixCoverRow, ScreenfixFitRow, ScreenfixZoneRow, ScreenfixTradeRow,
} from "@goatui/react";

export const SCREENFIX_DEMOS: Record<string, () => React.ReactElement> = {
  "screenfix-health-row": () => <ScreenfixHealthRow healthPct={78} markPct={80} />,
  "screenfix-cycles-row": () => <ScreenfixCyclesRow cycles={612} rated={500} />,
  "screenfix-part-row": () => <ScreenfixPartRow defaultSelected="b" parts={[{ id: "a", name: "Original screen", price: 129, left: 3 }, { id: "b", name: "Aftermarket screen", price: 79, left: 8 }, { id: "c", name: "OLED screen", price: 159, left: 0 }]} />,
  "screenfix-queue-row": () => <ScreenfixQueueRow ahead={3} minutesPerJob={15} />,
  "screenfix-space-row": () => <ScreenfixSpaceRow backupGb={48} freeGb={64} />,
  "screenfix-test-row": () => <ScreenfixTestRow tests={[{ id: "a", name: "Touch", before: "fail", after: "pass" }, { id: "b", name: "Display", before: "fail", after: "pass" }, { id: "c", name: "Camera", before: "pass", after: "pass" }, { id: "d", name: "Speaker", before: "pass", after: "fail" }, { id: "e", name: "Charging", before: "fail" }]} />,
  "screenfix-imei-row": () => <ScreenfixImeiRow imei="490154203237518" />,
  "screenfix-liquid-row": () => <ScreenfixLiquidRow indicators={[{ id: "a", name: "SIM tray", tripped: false }, { id: "b", name: "Charge port", tripped: true }, { id: "c", name: "Battery bay", tripped: false }]} />,
  "screenfix-cover-row": () => <ScreenfixCoverRow coverDays={90} daysUsed={12} />,
  "screenfix-fit-row": () => <ScreenfixFitRow model="Model A2" fits={["Model A1", "Model A2", "Model A3"]} />,
  "screenfix-zone-row": () => <ScreenfixZoneRow defaultMarked={[0, 1, 4]} />,
  "screenfix-trade-row": () => <ScreenfixTradeRow baseValue={220} deductions={[{ id: "a", label: "Cracked screen", amount: 45 }, { id: "b", label: "Worn battery", amount: 30 }]} />,
};
