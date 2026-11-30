"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopWaxbarsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Beeswax bar weights with the bars in stock. */
  weights: HoneyshopWax[];
}

export interface HoneyshopWax {
  id: string;
  /** Weight as written, such as 100 g. */
  label: string;
  /** Bars in stock. */
  bars: number;
}

/** A beeswax bars row. A ruled list with the weight on the left, a row of small bars for the bars in stock and the count on the right, and a line in words (Waxbars 3 weights, 16 bars, most 100 g). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopWaxbarsRow = React.forwardRef<HTMLDivElement, HoneyshopWaxbarsRowProps>(({ weights, className, ...props }, ref) => {
  const total = weights.reduce((a, w) => a + w.bars, 0);
  const top = Math.max(0, ...weights.map((w) => w.bars));
  const most = weights.find((w) => w.bars === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="divide-y-2 divide-foreground text-xs font-bold tabular-nums text-foreground">{weights.map((w) => (<li key={w.id} className="flex items-center gap-2 py-1.5"><span className="w-14 shrink-0">{w.label}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(w.bars, 10) }, (_, i) => (<span key={i} className="block h-2 w-4 rounded-sm bg-foreground" />))}</span><span className="shrink-0">{w.bars}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{weights.length === 0 || !most || total === 0 ? "Waxbars none in stock" : `Waxbars ${weights.length} ${weights.length === 1 ? "weight" : "weights"}, ${total} ${total === 1 ? "bar" : "bars"}, most ${most.label}`}</p>
    </div>
  );
});
HoneyshopWaxbarsRow.displayName = "HoneyshopWaxbarsRow";

export { HoneyshopWaxbarsRow };
