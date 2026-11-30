"use client";

import * as React from "react";
import { ArcGauge, BulletMeter, CompareStatPair, DeltaChip, FlowRows, FunnelSteps, HeatStrip, RadialRingGroup, ToggleLegend, TreemapTiles, TrendSparkline, WaterfallBars } from "@goatui/react";

export const DATAVIZ_DEMOS: Record<string, () => React.ReactElement> = {
  "trend-sparkline": () => <div className="flex flex-wrap items-center gap-6"><TrendSparkline data={[3, 5, 2, 8, 6, 9, 7, 12]} /><TrendSparkline data={[9, 7, 8, 4, 5, 2, 3, 1]} tone="destructive" area /><TrendSparkline data={[4, 4, 5, 4, 6, 5, 7, 8]} tone="success" width={160} height={40} area /></div>,
  "bullet-meter": () => <div className="grid max-w-md gap-5"><BulletMeter label="Revenue" valueText="$70k of $100k" value={70} target={90} /><BulletMeter label="Signups" tone="success" value={45} target={60} /></div>,
  "arc-gauge": () => <div className="flex flex-wrap gap-8"><ArcGauge value={82} valueText="82%" label="Health" thresholds={[{ to: 40, tone: "destructive" }, { to: 70, tone: "warning" }, { to: 100, tone: "success" }]} /><ArcGauge value={35} valueText="35%" label="Disk" thresholds={[{ to: 40, tone: "destructive" }, { to: 100, tone: "success" }]} /></div>,
  "waterfall-bars": () => <WaterfallBars className="max-w-lg" steps={[{ label: "Start", value: 100, total: true }, { label: "Sales", value: 45 }, { label: "Refunds", value: -12 }, { label: "Costs", value: -30 }, { label: "Other", value: 8 }, { label: "End", value: 111, total: true }]} />,
  "radial-ring-group": () => <RadialRingGroup center="75%" rings={[{ id: "m", label: "Move", value: 75 }, { id: "e", label: "Exercise", value: 20, max: 30 }, { id: "s", label: "Stand", value: 9, max: 12 }]} />,
  "treemap-tiles": () => <TreemapTiles className="max-w-xl" formatValue={(n) => "$" + n} items={[{ id: "r", label: "Rent", value: 1200 }, { id: "f", label: "Food", value: 450, tone: "success" }, { id: "t", label: "Travel", value: 380, tone: "warning" }, { id: "u", label: "Utilities", value: 220, tone: "foreground" }, { id: "s", label: "Subs", value: 90, tone: "muted-foreground" }, { id: "o", label: "Other", value: 160, tone: "destructive" }]} />,
  "funnel-steps": () => <FunnelSteps className="max-w-lg" steps={[{ label: "Visits", value: 12400 }, { label: "Signups", value: 4300 }, { label: "Trials", value: 1900 }, { label: "Paid", value: 620 }]} />,
  "flow-rows": () => <FlowRows className="max-w-xl" links={[{ from: "Ads", to: "Signup", value: 320 }, { from: "Ads", to: "Bounce", value: 640 }, { from: "Email", to: "Signup", value: 410 }, { from: "Email", to: "Bounce", value: 90 }, { from: "Search", to: "Signup", value: 520, tone: "success" }]} />,
  "heat-strip": () => <HeatStrip days={Array.from({ length: 70 }, (_, i) => ({ date: "Day " + (i + 1), value: ((i * 7 + (i % 5) * 3) % 11) > 8 ? 0 : (i * 13) % 9 }))} />,
  "delta-chip": () => <div className="flex flex-wrap items-center gap-3"><DeltaChip value={2.4} /><DeltaChip value={8} /><DeltaChip value={34} /><DeltaChip value={-6} /><DeltaChip value={-6} good="down" /><DeltaChip value={0} /></div>,
  "compare-stat-pair": () => <div className="grid max-w-xl gap-4 sm:grid-cols-2"><CompareStatPair title="Revenue" current={48200} previous={40100} formatValue={(n) => "$" + n.toLocaleString("en-US")} /><CompareStatPair title="Churn" current={2.1} previous={2.6} good="down" formatValue={(n) => n + "%"} /></div>,
  "toggle-legend": () => <ToggleLegend items={[{ id: "a", label: "Revenue", value: "$48k" }, { id: "b", label: "Costs", value: "$31k" }, { id: "c", label: "Profit", value: "$17k", tone: "success" }]} defaultHiddenIds={["b"]} />,
};
