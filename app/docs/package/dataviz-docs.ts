import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const DATAVIZ_DOCS: ComponentDoc[] = [
  {
    slug: "trend-sparkline",
    name: "TrendSparkline",
    description: "Tiny inline trend line with an optional area and last-point dot. Pure SVG, no axes.",
    usage: `import { TrendSparkline } from "@goatui/react";

<TrendSparkline data={[3, 5, 2, 8, 6, 9]} tone="success" area />`,
    propsTitle: "TrendSparkline",
    props: [
      { name: "data", type: "number[]", default: "-", description: "Values in order." },
      { name: "tone", type: "GoatTone", default: "\"primary\"", description: "Token colour." },
      { name: "width / height", type: "number", default: "120 / 32", description: "Size in px." },
      { name: "area", type: "boolean", default: "false", description: "Fill under the line." },
      { name: "showLast", type: "boolean", default: "true", description: "Dot on the last point." },
      { name: "label", type: "string", default: "\"Trend\"", description: "Accessible name. A first, last, low and high summary is added." },
      cls,
    ],
  },
  {
    slug: "bullet-meter",
    name: "BulletMeter",
    description: "Bullet chart: a value bar over qualitative bands with a target tick. Exposed as a meter.",
    usage: `import { BulletMeter } from "@goatui/react";

<BulletMeter label="Revenue" value={70} target={90} />`,
    propsTitle: "BulletMeter",
    props: [
      { name: "value", type: "number", default: "-", description: "Measured value." },
      { name: "target", type: "number", default: "-", description: "Target marker." },
      { name: "max", type: "number", default: "100", description: "Scale end." },
      { name: "ranges", type: "BulletRange[]", default: "3 bands", description: "Bands with to and tone." },
      { name: "label", type: "string", default: "-", description: "Heading and accessible name." },
      { name: "tone", type: "GoatTone", default: "\"foreground\"", description: "Value bar colour." },
      { name: "valueText", type: "string", default: "-", description: "Text for the value." },
      cls,
    ],
  },
  {
    slug: "arc-gauge",
    name: "ArcGauge",
    description: "Half-circle gauge. The arc fills from left to right and changes tone by threshold.",
    usage: `import { ArcGauge } from "@goatui/react";

<ArcGauge value={72} label="Health" thresholds={[{ to: 40, tone: "destructive" }, { to: 70, tone: "warning" }, { to: 100, tone: "success" }]} />`,
    propsTitle: "ArcGauge",
    props: [
      { name: "value", type: "number", default: "-", description: "Current value." },
      { name: "min / max", type: "number", default: "0 / 100", description: "Scale." },
      { name: "thresholds", type: "GaugeThreshold[]", default: "-", description: "Tone steps, lowest first." },
      { name: "label", type: "string", default: "-", description: "Caption and accessible name." },
      { name: "valueText", type: "string", default: "value", description: "Centre text." },
      { name: "size", type: "number", default: "180", description: "Width in px." },
      cls,
    ],
  },
  {
    slug: "waterfall-bars",
    name: "WaterfallBars",
    description: "Waterfall chart. Rises in success, drops in destructive, totals in primary, each floating on the running total.",
    usage: `import { WaterfallBars } from "@goatui/react";

<WaterfallBars steps={[{ label: "Start", value: 100, total: true }, { label: "Sales", value: 40 }, { label: "Costs", value: -30 }]} />`,
    propsTitle: "WaterfallBars",
    props: [
      { name: "steps", type: "WaterfallStep[]", default: "-", description: "Steps with label, value and total." },
      { name: "height", type: "number", default: "200", description: "Plot height in px." },
      { name: "formatValue", type: "(n: number) => string", default: "String", description: "Value text." },
      { name: "label", type: "string", default: "\"Waterfall\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "radial-ring-group",
    name: "RadialRingGroup",
    description: "Concentric progress rings with a legend. Each ring is a progressbar for assistive tech.",
    usage: `import { RadialRingGroup } from "@goatui/react";

<RadialRingGroup rings={[{ id: "move", label: "Move", value: 75 }, { id: "ex", label: "Exercise", value: 20, max: 30 }]} />`,
    propsTitle: "RadialRingGroup",
    props: [
      { name: "rings", type: "RingItem[]", default: "-", description: "Rings with id, label, value, max and tone. Outermost first." },
      { name: "size", type: "number", default: "160", description: "Diameter in px." },
      { name: "legend", type: "boolean", default: "true", description: "Show the label list. Off keeps it for screen readers." },
      { name: "center", type: "ReactNode", default: "-", description: "Content in the middle." },
      cls,
    ],
  },
  {
    slug: "treemap-tiles",
    name: "TreemapTiles",
    description: "Treemap as a grid of tiles. Tile area follows the value and tiles scale with the container.",
    usage: `import { TreemapTiles } from "@goatui/react";

<TreemapTiles items={[{ id: "a", label: "Rent", value: 1200 }, { id: "b", label: "Food", value: 450 }]} />`,
    propsTitle: "TreemapTiles",
    props: [
      { name: "items", type: "TreemapItem[]", default: "-", description: "Items with id, label, value and tone." },
      { name: "height", type: "number", default: "240", description: "Height in px." },
      { name: "formatValue", type: "(n: number) => string", default: "String", description: "Value text." },
      { name: "label", type: "string", default: "\"Treemap\"", description: "List name." },
      cls,
    ],
  },
  {
    slug: "funnel-steps",
    name: "FunnelSteps",
    description: "Funnel as centred bars that narrow at each step, with the share of the first step and the step-to-step conversion.",
    usage: `import { FunnelSteps } from "@goatui/react";

<FunnelSteps steps={[{ label: "Visit", value: 1000 }, { label: "Signup", value: 400 }]} />`,
    propsTitle: "FunnelSteps",
    props: [
      { name: "steps", type: "FunnelStep[]", default: "-", description: "Steps with label and value." },
      { name: "tone", type: "GoatTone", default: "\"primary\"", description: "Bar colour." },
      { name: "formatValue", type: "(n: number) => string", default: "en-US", description: "Value text." },
      { name: "showConversion", type: "boolean", default: "true", description: "Show the share kept from the step before." },
      cls,
    ],
  },
  {
    slug: "flow-rows",
    name: "FlowRows",
    description: "Light Sankey. Each row reads source, a bar sized by the flow, then target. Rows group by source.",
    usage: `import { FlowRows } from "@goatui/react";

<FlowRows links={[{ from: "Ads", to: "Signup", value: 60 }, { from: "Email", to: "Signup", value: 80 }]} />`,
    propsTitle: "FlowRows",
    props: [
      { name: "links", type: "FlowLink[]", default: "-", description: "Links with from, to, value and tone." },
      { name: "formatValue", type: "(n: number) => string", default: "en-US", description: "Value text." },
      { name: "groupBySource", type: "boolean", default: "true", description: "Show each source once with its total." },
      cls,
    ],
  },
  {
    slug: "heat-strip",
    name: "HeatStrip",
    description: "Calendar heat strip: one square per day, shaded by value, filled column by column.",
    usage: `import { HeatStrip } from "@goatui/react";

<HeatStrip days={[{ date: "2026-03-01", value: 3 }, { date: "2026-03-02", value: 0 }]} />`,
    propsTitle: "HeatStrip",
    props: [
      { name: "days", type: "HeatDay[]", default: "-", description: "Days with date and value." },
      { name: "tone", type: "GoatTone", default: "\"success\"", description: "Colour." },
      { name: "rows", type: "number", default: "7", description: "Rows per column. 1 gives a single strip." },
      { name: "levels", type: "number", default: "5", description: "Intensity steps." },
      { name: "cell", type: "number", default: "14", description: "Square size in px." },
      { name: "label", type: "string", default: "\"Activity\"", description: "List name." },
      { name: "lessLabel / moreLabel", type: "string", default: "\"Less\" / \"More\"", description: "Legend text." },
      { name: "formatValue", type: "(n: number) => string", default: "String", description: "Cell text." },
      cls,
    ],
  },
  {
    slug: "delta-chip",
    name: "DeltaChip",
    description: "Change indicator with arrow chevrons. Colour shows whether the move is good or bad, not its direction.",
    usage: `import { DeltaChip } from "@goatui/react";

<DeltaChip value={12.5} />
<DeltaChip value={-4} good="down" />`,
    propsTitle: "DeltaChip",
    props: [
      { name: "value", type: "number", default: "-", description: "Change, positive or negative." },
      { name: "good", type: "\"up\" | \"down\"", default: "\"up\"", description: "Which direction is good." },
      { name: "chevrons", type: "number", default: "1 to 3", description: "Chevron count. Scales with the size of the move." },
      { name: "formatValue", type: "(n: number) => string", default: "abs", description: "Number text." },
      { name: "unit", type: "string", default: "\"%\"", description: "Unit after the number." },
      { name: "context", type: "string", default: "-", description: "Read out after the change, for example versus last week." },
      cls,
    ],
  },
  {
    slug: "compare-stat-pair",
    name: "CompareStatPair",
    description: "Two numbers side by side, this period and the one before, with the percent change between them.",
    usage: `import { CompareStatPair } from "@goatui/react";

<CompareStatPair title="Revenue" current={1200} previous={1000} />`,
    propsTitle: "CompareStatPair",
    props: [
      { name: "title", type: "string", default: "-", description: "Heading." },
      { name: "current / previous", type: "number", default: "-", description: "The two values." },
      { name: "currentLabel / previousLabel", type: "string", default: "\"This period\" / \"Previous\"", description: "Captions." },
      { name: "formatValue", type: "(n: number) => string", default: "en-US", description: "Value text." },
      { name: "good", type: "\"up\" | \"down\"", default: "\"up\"", description: "Which direction is good." },
      cls,
    ],
  },
  {
    slug: "toggle-legend",
    name: "ToggleLegend",
    description: "Chart legend where each key is a toggle button. The parent decides what hidden ids mean for the chart.",
    usage: `import { ToggleLegend } from "@goatui/react";

<ToggleLegend items={[{ id: "a", label: "Alpha" }]} onHiddenIdsChange={setHidden} />`,
    propsTitle: "ToggleLegend",
    props: [
      { name: "items", type: "LegendItem[]", default: "-", description: "Items with id, label, tone and value." },
      { name: "hiddenIds / defaultHiddenIds", type: "string[]", default: "[]", description: "Controlled or initial switched-off ids." },
      { name: "onHiddenIdsChange", type: "(ids: string[]) => void", default: "-", description: "Called on toggle." },
      { name: "keepOne", type: "boolean", default: "true", description: "Keep at least one series on." },
      cls,
    ],
  },
];
