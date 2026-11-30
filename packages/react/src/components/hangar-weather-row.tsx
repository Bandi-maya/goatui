"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarReading {
  id: string;
  /** Reading as written, for example Wind. */
  label: string;
  /** Observed value. */
  value: number;
  /** Unit as written, for example kt. */
  unit: string;
  /** The school's own limit. */
  limit: number;
  /** Whether the limit is the highest allowed value (max) or the lowest (min). */
  kind: "max" | "min";
}

export interface HangarWeatherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Observed readings with the school's limits. */
  readings: HangarReading[];
  /** Reading time as written. */
  readAt?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A weather limits row. Each reading with its value and the school's own limit (Wind 12 kt, limit 15 kt at most), and Within or Outside the limit in words with a tick or a cross. A line counts the readings outside (All 3 within the school's limits, 1 reading outside). Readings and limits are props, nothing is read from a sensor and nothing is advised. */
const HangarWeatherRow = React.forwardRef<HTMLDivElement, HangarWeatherRowProps>(({ readings, readAt, className, ...props }, ref) => {
  const bad = readings.filter((r) => (r.kind === "max" ? r.value > r.limit : r.value < r.limit));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", bad.length ? "border-warning" : "border-border", className)} {...props}>
      {readAt && <p className="mb-1 text-xs text-muted-foreground">Read {readAt}</p>}
      <ul className="flex flex-col gap-1">
        {readings.map((r) => { const out = bad.includes(r); return (
          <li key={r.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", out ? "border-dashed border-foreground" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold">{r.label} {r.value} {r.unit}</span><span className="block text-muted-foreground">Limit {r.limit} {r.unit} {r.kind === "max" ? "at most" : "at least"}</span></span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{out ? "Outside" : "Within"}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bad.length === 0 ? `All ${readings.length} within the school's limits` : `${plural(bad.length, "reading")} outside the school's limits`}</p>
    </div>
  );
});
HangarWeatherRow.displayName = "HangarWeatherRow";

export { HangarWeatherRow };
