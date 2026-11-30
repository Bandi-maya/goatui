"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MeasurementEntry {
  /** Date text. */
  date: string;
  /** Value in cm. */
  value: number;
}

export interface MeasurementHistoryTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Customer name. */
  customer: string;
  /** What is measured, for example Waist. */
  measure: string;
  /** Entries, oldest first. */
  entries: MeasurementEntry[];
}

/** A measurement history tile. The latest value in large type, the change since the previous entry in words (Down 2 cm since 12 Mar, Up 1 cm since 12 Mar, Unchanged) and the earlier entries as a list. Values come from the parent. */
const MeasurementHistoryTile = React.forwardRef<HTMLDivElement, MeasurementHistoryTileProps>(({ customer, measure, entries, className, ...props }, ref) => {
  const last = entries[entries.length - 1], prev = entries[entries.length - 2];
  const diff = last && prev ? Math.round((last.value - prev.value) * 10) / 10 : null;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <p className="text-xs text-muted-foreground">{customer}, {measure}</p>
      {last ? <p className="mt-0.5 text-3xl font-semibold leading-none text-foreground">{last.value}<span className="ml-1 text-sm font-semibold">cm</span></p> : <p className="mt-0.5 text-sm font-semibold text-foreground">No measurements yet</p>}
      {last && diff !== null && prev && <p className="mt-1 text-xs font-semibold text-foreground">{diff < 0 ? `Down ${-diff} cm since ${prev.date}` : diff > 0 ? `Up ${diff} cm since ${prev.date}` : "Unchanged"}</p>}
      {entries.length > 1 && <ul className="mt-1.5 text-xs text-muted-foreground">{entries.slice(0, -1).reverse().map((e) => <li key={e.date}>{e.date}: {e.value} cm</li>)}</ul>}
    </div>
  );
});
MeasurementHistoryTile.displayName = "MeasurementHistoryTile";

export { MeasurementHistoryTile };
