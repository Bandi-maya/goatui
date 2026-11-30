"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LegendSeries { id: string; label: string; color: string }

export interface ChartLegendToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  series: LegendSeries[];
  /** Ids of hidden series. */
  hiddenIds: string[];
  onToggle: (id: string) => void;
  /** Shows a Show all button while something is hidden. */
  onShowAll?: () => void;
  label?: string;
}

/** Legend whose entries turn series on and off. Each entry is a toggle button (aria-pressed true means shown), 44px high. Hidden entries are struck through, so it is not color alone. The last visible series can still be hidden; pair with your own rule if you need one always on. */
export function ChartLegendToggle({ series, hiddenIds, onToggle, onShowAll, label = "Series", className, ...props }: ChartLegendToggleProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-1", className)} {...props}>
      {series.map((s) => {
        const off = hiddenIds.includes(s.id);
        return (
          <button key={s.id} type="button" aria-pressed={!off} onClick={() => onToggle(s.id)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
            <span aria-hidden className={cn("size-3 rounded-sm border", off && "bg-transparent")} style={{ background: off ? undefined : s.color, borderColor: s.color }} />
            <span className={cn(off && "text-muted-foreground line-through")}>{s.label}</span>
          </button>
        );
      })}
      {onShowAll && hiddenIds.length > 0 && <button type="button" onClick={onShowAll} className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">Show all</button>}
    </div>
  );
}
