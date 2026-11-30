"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg, toneCycle, type ChartTone } from "./chart-utils";

export interface TreemapDatumCatalog {
  name: string;
  value: number;
  tone?: ChartTone;
}

const DEFAULT_DATA: TreemapDatumCatalog[] = [
  { name: "Core", value: 42 }, { name: "Search", value: 21 }, { name: "Docs", value: 14 },
  { name: "Mail", value: 10 }, { name: "Media", value: 8 }, { name: "Other", value: 5 },
];

export interface TreemapChartPropsCatalog extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: TreemapDatumCatalog[];
  /** Unit shown next to values, e.g. "GB". */
  unit?: string;
  /** Field height in px. Default 200. */
  height?: number;
  "aria-label": string;
}

/** Tiles sized by value; tap a tile for its share. */
const TreemapChartCatalog = React.forwardRef<HTMLDivElement, TreemapChartPropsCatalog>(
  ({ data = DEFAULT_DATA, unit = "GB", height = 200, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    const total = data.reduce((t, x) => t + x.value, 0);
    const cur = data.find((t) => t.name === sel);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="flex w-full gap-1" style={{ height }} role="group">
          {data.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={sel === t.name}
              aria-label={`${t.name}: ${t.value} ${unit}, ${Math.round((t.value / total) * 100)} percent`}
              className={cn(
                "flex min-w-0 flex-col items-start justify-end gap-0.5 rounded-lg p-2 text-primary-foreground transition-[flex-grow,box-shadow] duration-200 ease-out-strong motion-reduce:transition-none",
                toneBg[t.tone ?? toneCycle[i % toneCycle.length]],
                sel === t.name ? "shadow-lg ring-2 ring-ring" : "opacity-90 hover:opacity-100"
              )}
              style={{ flexGrow: t.value, flexBasis: 0 }}
              onClick={() => setSel(sel === t.name ? null : t.name)}
            >
              <strong className="truncate text-sm">{t.name}</strong>
              <span>{t.value} {unit}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {cur ? `${cur.name}: ${cur.value} ${unit} - ${Math.round((cur.value / total) * 100)}% of total.` : "Tap a tile for its share."}
        </p>
      </div>
    );
  }
);
TreemapChartCatalog.displayName = "TreemapChartCatalog";

export { TreemapChartCatalog };
