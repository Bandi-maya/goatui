"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PastrySellThroughRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  baked?: number;
  sold?: number;
}

/** Pastry sell-through row: how much of a baked batch has sold, with a bar. */
export const PastrySellThroughRow = React.forwardRef<HTMLDivElement, PastrySellThroughRowProps>(function PastrySellThroughRow(
  { className, item = "Almond croissant", baked = 24, sold = 18, ...props }, ref
) {
  const pct = baked > 0 ? Math.min(100, Math.round((sold / baked) * 100)) : 0;
  const fill = pct >= 90 ? "bg-warning" : "bg-success";
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{item}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{sold} of {baked} sold{pct >= 90 ? " · nearly out" : ""}</p>
      </div>
      <div role="img" aria-label={`${pct} percent sold`} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", fill)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
