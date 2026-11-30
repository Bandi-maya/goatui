"use client";

import * as React from "react";
import {
  SpinMachineRow, SpinCycleRow, SpinSizeRow, SpinDryRow, SpinCardRow, SpinDoneRow, SpinLoadRow, SpinSoapRow, SpinLastRow, SpinFaultRow, SpinFoldRow, SpinCoinRow,
} from "@goatui/react";

export const SPIN_DEMOS: Record<string, () => React.ReactElement> = {
  "spin-machine-row": () => <SpinMachineRow machines={[{ id: "a", label: "Washer 1", kind: "washer", state: "running", minutesLeft: 12 }, { id: "b", label: "Washer 2", kind: "washer", state: "free" }, { id: "c", label: "Washer 3", kind: "washer", state: "broken" }, { id: "d", label: "Dryer 1", kind: "dryer", state: "done" }]} />,
  "spin-cycle-row": () => <SpinCycleRow program="Warm 40" stages={["Fill", "Wash", "Rinse", "Spin"]} stageIndex={2} minutesLeft={12} totalMinutes={38} />,
  "spin-size-row": () => <SpinSizeRow defaultSelected="a" sizes={[{ id: "a", name: "Regular", kg: 8, price: 4.5, open: true }, { id: "b", name: "Large", kg: 12, price: 6.5, open: true }, { id: "c", name: "Extra large", kg: 18, price: 9, open: false }]} />,
  "spin-dry-row": () => <SpinDryRow defaultMinutes={30} step={10} max={60} pricePerStep={1} />,
  "spin-card-row": () => <SpinCardRow balance={6.5} washPrice={3} dryPrice={2} />,
  "spin-done-row": () => <SpinDoneRow machine="Washer 1" minutesAgo={12} graceMinutes={20} />,
  "spin-load-row": () => <SpinLoadRow kg={5.5} capacity={8} />,
  "spin-soap-row": () => <SpinSoapRow dispensers={[{ id: "a", name: "Liquid detergent", percent: 80 }, { id: "b", name: "Fabric softener", percent: 10 }, { id: "c", name: "Powder", percent: 55 }]} />,
  "spin-last-row": () => <SpinLastRow lastStart="21:00" closes="22:00" minutesToLast={40} />,
  "spin-fault-row": () => <SpinFaultRow machine="Washer 3" fault="Door does not lock" state="seen" reportedAt="10:20" />,
  "spin-fold-row": () => <SpinFoldRow tables={[{ id: "a", name: "Table 1", taken: true }, { id: "b", name: "Table 2", taken: false }, { id: "c", name: "Table 3", taken: false }, { id: "d", name: "Table 4", taken: true }]} />,
  "spin-coin-row": () => <SpinCoinRow coins={[{ id: "a", label: "1 dollar coin", accepted: true }, { id: "b", label: "Quarter", accepted: true }, { id: "c", label: "5 dollar note", accepted: true }, { id: "d", label: "20 dollar note", accepted: false }]} />,
};
