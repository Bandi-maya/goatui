# Integration notes: Chart batches B-F (worker D)

All component code is in new files. Shared-file edits are listed here exactly. The index edit is already applied at the END of `packages/react/src/index.ts` in this patch; the two docs hooks below are NOT applied to existing files.

## 0. Dependency: worker C's chart-utils (REQUIRED FIRST)

These 16 components import `ChartTone`, `toneStroke`, `toneFill`, `toneBg`, `toneCycle`, `extent` and `linePath` from `./chart-utils`, which ships in worker C's Charts/Data/Overlays patch (`goatui-react-charts-data-overlays-vs-batch9-30e95fcb.patch`). Apply worker C's patch before (or together with) this one. `chart-utils.ts` itself is intentionally NOT in this patch so the two do not conflict.

## 1. `packages/react/src/index.ts` (applied, appended at end)

The block that starts with `// Gallery migration: Chart batches B-F` (16 export lines, `LineCrosshairChart` through `BumpChart`, plus their prop/datum types). Nothing existing was changed. Note: every gallery worker appends at the END of index.ts, so applying several worker patches in sequence needs a manual merge (or 3-way apply) for this one file - the blocks are disjoint, so concatenating them in any order is correct.

## 2. `app/docs/package/components-data.ts` (not applied)

Add one import at the top and spread the array before the closing `];` of `COMPONENT_DOCS`:

    import { GALLERY_DOCS_CHARTS } from "./gallery-docs-charts";
    ...
    export const COMPONENT_DOCS: ComponentDoc[] = [ ...existing entries..., ...GALLERY_DOCS_CHARTS ];

`gallery-docs-charts.ts` imports `ComponentDoc` from `./components-data` as a type only, so there is no runtime cycle.

## 3. `app/docs/package/component-demo.tsx` (not applied)

Add `import { GALLERY_DEMOS_CHARTS } from "./gallery-demos-charts";` and change the DEMOS declaration to end with `...GALLERY_DEMOS_CHARTS` inside the object, e.g. `const DEMOS = { ...existing, ...GALLERY_DEMOS_CHARTS }` (keep the existing `Record<string, () => React.ReactElement>` type).

## Slugs added (16)

line-crosshair-chart, tracker-uptime, combo-bars-line, sunburst-chart, diverging-bars, bubble-chart, lollipop-chart, compare-period-chart, spark-matrix-grid, slope-chart, dot-plot-chart, range-area-chart, treemap-chart, box-plot-chart, rose-chart, bump-chart.

## Dependencies

No new npm dependencies. Charts are hand-rolled SVG/divs on design tokens only.

## Appendix: the exact index.ts export block (for manual merge)

If another worker's patch already touched the END of `packages/react/src/index.ts`, skip this patch's index.ts hunk (or use the `-noindex` variant patch) and paste this block at the end of the file instead:

    // Gallery migration: Chart batches B-F
    export { LineCrosshairChart, type LineCrosshairChartProps, type LineCrosshairSeries } from "./components/line-crosshair-chart";
    export { TrackerUptime, type TrackerUptimeProps, type UptimeStatus } from "./components/tracker-uptime";
    export { ComboBarsLine, type ComboBarsLineProps, type ComboDatum } from "./components/combo-bars-line";
    export { SunburstChart, type SunburstChartProps, type SunburstItem } from "./components/sunburst-chart";
    export { DivergingBars, type DivergingBarsProps, type DivergingDatum } from "./components/diverging-bars";
    export { BubbleChart, type BubbleChartProps, type BubbleDatum } from "./components/bubble-chart";
    export { LollipopChart, type LollipopChartProps, type LollipopDatum } from "./components/lollipop-chart";
    export { ComparePeriodChart, type ComparePeriodChartProps, type CompareRange } from "./components/compare-period-chart";
    export { SparkMatrixGrid, type SparkMatrixGridProps, type SparkKpi } from "./components/spark-matrix-grid";
    export { SlopeChart, type SlopeChartProps, type SlopeDatum } from "./components/slope-chart";
    export { DotPlotChart, type DotPlotChartProps, type DotPlotRow } from "./components/dot-plot-chart";
    export { RangeAreaChart, type RangeAreaChartProps } from "./components/range-area-chart";
    export { TreemapChart, type TreemapChartProps, type TreemapDatum } from "./components/treemap-chart";
    export { BoxPlotChart, type BoxPlotChartProps, type BoxPlotDatum } from "./components/box-plot-chart";
    export { RoseChart, type RoseChartProps, type RoseDatum } from "./components/rose-chart";
    export { BumpChart, type BumpChartProps, type BumpTeam } from "./components/bump-chart";
