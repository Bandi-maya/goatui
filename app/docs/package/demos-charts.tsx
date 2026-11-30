"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { BrushRangeSelector, ChartAnnotationFlag, ChartCrosshair, ChartEmptyState, ChartExportMenu, ChartLegendToggle, ChartTooltipCard, ComparisonPeriodToggle, SeriesColorPicker, ThresholdLineLabel, ZoomResetChip, formatAxisValue, formatChange, niceTicks, type LegendSeries } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium";
const series: LegendSeries[] = [{ id: "sales", label: "Sales", color: "#16a34a" }, { id: "costs", label: "Costs", color: "#e11d48" }, { id: "refunds", label: "Refunds", color: "#737373" }];
const grid = { backgroundImage: "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)", backgroundSize: "32px 32px" };

function Tooltip() { return <Frame><ChartTooltipCard title="Mar 4" activeId="sales" rows={[{ id: "sales", label: "Sales", value: "$1,200", color: "#16a34a" }, { id: "costs", label: "Costs", value: "$740", color: "#e11d48" }, { id: "refunds", label: "Refunds", value: "$0", color: "#737373", muted: true }]} total={{ label: "Net", value: "$460" }} /></Frame>; }
function Legend() { const [h, setH] = React.useState<string[]>(["refunds"]); return <Frame><ChartLegendToggle series={series} hiddenIds={h} onToggle={(id) => setH((x) => (x.includes(id) ? x.filter((i) => i !== id) : [...x, id]))} onShowAll={() => setH([])} /></Frame>; }
function Cross() {
  const [p, setP] = React.useState<{ x: number; y: number } | null>(null);
  return <Frame><div className="relative h-40 rounded-lg bg-muted" style={grid} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setP({ x: e.clientX - r.left, y: e.clientY - r.top }); }} onPointerLeave={() => setP(null)}><ChartCrosshair active={!!p} x={p?.x} y={p?.y} xLabel={p ? `x ${Math.round(p.x)}` : undefined} yLabel={p ? `y ${Math.round(p.y)}` : undefined} /></div><p className="text-xs text-muted-foreground">Move the pointer over the box.</p></Frame>;
}
function Brush() { const [r, setR] = React.useState<[number, number]>([20, 60]); return <Frame><BrushRangeSelector min={0} max={100} value={r} onValueChange={setR} minSpan={5} formatValue={(v) => `Day ${v}`} /></Frame>; }
function Zoom() { const [z, setZ] = React.useState(true); return <Frame><ZoomResetChip zoomed={z} rangeLabel="Mar 3 to Mar 9" onReset={() => setZ(false)} />{!z && <button className={btn} onClick={() => setZ(true)}>Zoom in</button>}</Frame>; }
function Flag() { const [s, setS] = React.useState(false); return <Frame><div className="relative h-32 rounded-lg bg-muted" style={grid}><div className="absolute" style={{ left: "30%", top: "80%" }}><ChartAnnotationFlag label="Launch" detail="v2 released" selected={s} onSelect={() => setS((v) => !v)} /></div><div className="absolute" style={{ left: "70%", top: "80%" }}><ChartAnnotationFlag label="Outage" detail="2 hours" tone="danger" /></div></div></Frame>; }
function Threshold() { return <Frame><div className="relative h-40 rounded-lg bg-muted" style={grid}><ThresholdLineLabel label="Target" value="95%" y="30%" status="met" /><ThresholdLineLabel label="Limit" value="99.9%" y="10%" kind="limit" align="left" status="breached" /></div></Frame>; }
function Compare() { return <Frame><ComparisonPeriodToggle defaultEnabled /></Frame>; }
function Color() { const [c, setC] = React.useState("#16a34a"); return <Frame><SeriesColorPicker value={c} onValueChange={setC} usedColors={["#ea580c", "#e11d48"]} /><p className="text-xs text-muted-foreground">Chosen: {c}</p></Frame>; }
function Axis() {
  const rows: [string, string][] = [["1500000 compact", formatAxisValue(1500000, { style: "compact", locale: "en-US" })], ["0.256 percent", formatAxisValue(0.256, { style: "percent", locale: "en-US" })], ["25000 currency", formatAxisValue(25000, { style: "currency", locale: "en-US" })], ["3900 duration", formatAxisValue(3900, { style: "duration" })], ["1536 bytes", formatAxisValue(1536, { style: "bytes" })], ["NaN", formatAxisValue(NaN)], ["ticks 3 to 97", niceTicks(3, 97, 5).join(", ")], ["change 112.5 vs 100", formatChange(112.5, 100)]];
  return <Frame><table className="w-full"><tbody>{rows.map(([a, b]) => <tr key={a} className="border-b border-border last:border-0"><td className="py-1.5 text-muted-foreground">{a}</td><td className="py-1.5 text-right tabular-nums">{b}</td></tr>)}</tbody></table></Frame>;
}
function Empty() { return <Frame><ChartEmptyState height={160} action={<button className={btn}>Change filters</button>} /><ChartEmptyState state="loading" height={140} /></Frame>; }
function Export() { const [last, setLast] = React.useState(""); return <Frame><ChartExportMenu onExport={setLast} /><p className="text-xs text-muted-foreground">{last ? `Chosen: ${last}` : "Nothing chosen"}</p><div className="h-28" /></Frame>; }

export const CHART_UI_DEMOS: Record<string, () => ReactElement> = {
  "chart-tooltip-card": () => <Tooltip />,
  "chart-legend-toggle": () => <Legend />,
  "chart-crosshair": () => <Cross />,
  "brush-range-selector": () => <Brush />,
  "zoom-reset-chip": () => <Zoom />,
  "chart-annotation-flag": () => <Flag />,
  "threshold-line-label": () => <Threshold />,
  "comparison-period-toggle": () => <Compare />,
  "series-color-picker": () => <Color />,
  "axis-label-formatter": () => <Axis />,
  "chart-empty-state": () => <Empty />,
  "chart-export-menu": () => <Export />,
};
