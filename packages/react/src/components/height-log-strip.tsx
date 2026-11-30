"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeightEntry { label: string; /** Height in cm. */ cm: number }

export interface HeightLogStripProps extends React.HTMLAttributes<HTMLDivElement> {
  plant: string;
  entries: readonly HeightEntry[];
}

/** A plant's height over time as columns, oldest first, each with its number. The latest column is solid and a sentence gives the total gain and the gain since the last measure. */
const HeightLogStrip = React.forwardRef<HTMLDivElement, HeightLogStripProps>(({ plant, entries, className, ...props }, ref) => {
  const max = Math.max(1, ...entries.map((e) => e.cm)), last = entries[entries.length - 1], prev = entries[entries.length - 2], first = entries[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{plant}</p>{last && <p className="text-sm tabular-nums text-foreground"><span className="font-semibold">{last.cm}</span> cm</p>}</div>
      <ol className="mt-2 flex items-end gap-1.5">
        {entries.map((e, i) => (
          <li key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1" aria-label={`${e.label}: ${e.cm} cm`}>
            <span aria-hidden className="text-xs tabular-nums text-foreground">{e.cm}</span>
            <span aria-hidden className="flex h-20 w-full items-end"><span className={cn("w-full rounded-t-[4px] border-2 border-foreground", i === entries.length - 1 ? "bg-foreground" : "bg-transparent")} style={{ height: `${(e.cm / max) * 100}%` }} /></span>
            <span aria-hidden className="max-w-full truncate text-xs text-muted-foreground">{e.label}</span>
          </li>
        ))}
      </ol>
      {first && last && entries.length > 1 && <p className="mt-2 text-xs text-muted-foreground">Up {last.cm - first.cm} cm in total{prev ? `, ${last.cm - prev.cm >= 0 ? "+" : ""}${last.cm - prev.cm} cm since ${prev.label}` : ""}.</p>}
    </div>
  );
});
HeightLogStrip.displayName = "HeightLogStrip";

export { HeightLogStrip };
