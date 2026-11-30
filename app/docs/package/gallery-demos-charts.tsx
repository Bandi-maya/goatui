"use client";

import * as React from "react";
import {
  LineCrosshairChart, TrackerUptime, ComboBarsLine, SunburstChart, DivergingBars, BubbleChart,
  LollipopChart, ComparePeriodChart, SparkMatrixGrid, SlopeChart, DotPlotChart, RangeAreaChart,
  TreemapChartCatalog as TreemapChart, BoxPlotChart, RoseChart, BumpChart,
} from "@goatui/react";

export const GALLERY_DEMOS_CHARTS: Record<string, () => React.ReactElement> = {
  "line-crosshair-chart": () => (
    <LineCrosshairChart
      aria-label="Monthly revenue"
      labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      series={[
        { name: "This year", values: [12, 18, 15, 24, 29, 34], tone: "primary" },
        { name: "Last year", values: [9, 14, 12, 17, 20, 23], tone: "muted" },
      ]}
    />
  ),
  "tracker-uptime": () => <TrackerUptime aria-label="API uptime, last 60 days" />,
  "combo-bars-line": () => (
    <ComboBarsLine
      aria-label="Revenue vs margin"
      data={[
        { label: "Jul", bar: 42, line: 22 }, { label: "Aug", bar: 55, line: 27 },
        { label: "Sep", bar: 48, line: 24 }, { label: "Oct", bar: 61, line: 31 },
      ]}
    />
  ),
  "sunburst-chart": () => (
    <SunburstChart
      aria-label="Revenue mix"
      data={[
        { name: "Product", value: 46, children: [{ name: "Hardware", value: 26 }, { name: "Software", value: 20 }] },
        { name: "Services", value: 32, children: [{ name: "Cloud", value: 19 }, { name: "Support", value: 13 }] },
        { name: "Other", value: 22 },
      ]}
    />
  ),
  "diverging-bars": () => (
    <DivergingBars
      aria-label="Monthly cash flow"
      data={[{ label: "Jul", value: 12 }, { label: "Aug", value: -8 }, { label: "Sep", value: 21 }, { label: "Oct", value: -4 }]}
    />
  ),
  "bubble-chart": () => (
    <BubbleChart
      aria-label="Channel reach"
      data={[{ name: "Search", x: 30, y: 62, r: 26 }, { name: "Social", x: 58, y: 40, r: 20 }, { name: "Email", x: 76, y: 68, r: 14 }]}
    />
  ),
  "lollipop-chart": () => (
    <LollipopChart
      aria-label="Orders per day"
      data={[{ label: "Mon", value: 34 }, { label: "Tue", value: 52 }, { label: "Wed", value: 41 }, { label: "Thu", value: 63 }]}
    />
  ),
  "compare-period-chart": () => <ComparePeriodChart aria-label="Sessions, current vs previous" />,
  "spark-matrix-grid": () => (
    <SparkMatrixGrid
      aria-label="Business health"
      items={[
        { name: "MRR", value: "4.2L", delta: 8.1, spark: [22, 28, 26, 34, 39, 44] },
        { name: "Users", value: "8.4k", delta: 3.2, spark: [40, 44, 43, 48, 52, 55] },
        { name: "Churn", value: "1.8%", delta: -0.4, spark: [9, 7, 8, 6, 5, 4] },
      ]}
    />
  ),
  "slope-chart": () => (
    <SlopeChart
      aria-label="Channel shift"
      periods={["Q1", "Q2"]}
      data={[{ name: "Search", a: 38, b: 56 }, { name: "Social", a: 44, b: 30 }, { name: "Email", a: 18, b: 14 }]}
    />
  ),
  "dot-plot-chart": () => (
    <DotPlotChart
      aria-label="Channel mix by quarter"
      cols={["Q1", "Q2", "Q3", "Q4"]}
      rows={[
        { label: "Search", values: [12, 34, 58, 41] },
        { label: "Social", values: [44, 30, 22, 38] },
        { label: "Email", values: [18, 14, 26, 31] },
      ]}
    />
  ),
  "range-area-chart": () => (
    <RangeAreaChart
      aria-label="Temperature band"
      labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
      low={[4, 6, 9, 13, 17, 21]}
      high={[13, 15, 19, 24, 29, 33]}
    />
  ),
  "treemap-chart": () => (
    <TreemapChart
      aria-label="Storage by project"
      unit="GB"
      data={[{ name: "Core", value: 42 }, { name: "Search", value: 21 }, { name: "Docs", value: 14 }, { name: "Media", value: 33 }]}
    />
  ),
  "box-plot-chart": () => (
    <BoxPlotChart
      aria-label="Latency spread per cohort"
      data={[
        { label: "Alpha", min: 12, q1: 24, med: 38, q3: 55, max: 72 },
        { label: "Beta", min: 20, q1: 32, med: 44, q3: 60, max: 88 },
      ]}
    />
  ),
  "rose-chart": () => (
    <RoseChart
      aria-label="Regional share"
      data={[{ name: "North", value: 34 }, { name: "East", value: 52 }, { name: "South", value: 27 }, { name: "West", value: 41 }]}
    />
  ),
  "bump-chart": () => (
    <BumpChart
      aria-label="League ranks"
      rounds={["R1", "R2", "R3", "R4", "R5", "R6"]}
      teams={[
        { name: "MI", ranks: [3, 1, 2, 1, 2, 1] },
        { name: "CSK", ranks: [1, 2, 1, 3, 1, 2] },
        { name: "RCB", ranks: [2, 3, 3, 2, 3, 3] },
      ]}
    />
  ),
};
