"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopSpansRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wingspans in stock. */
  spans: KiteshopSpan[];
}

export interface KiteshopSpan {
  id: string;
  /** Wingspan in centimetres. */
  cm: number;
  /** Kites of this span in stock. */
  kites: number;
}

/** A wingspan range row. A rule with a mark at each wingspan in stock and the smallest and largest labelled under it, and a line in words (Spans 3 sizes, 60 to 240 cm). Sizes are props from the counter, display only, nothing is advised. */
const KiteshopSpansRow = React.forwardRef<HTMLDivElement, KiteshopSpansRowProps>(({ spans, className, ...props }, ref) => {
  const sizes = spans.map((s) => s.cm);
  const lo = Math.min(...sizes);
  const hi = Math.max(...sizes);
  const range = Math.max(1, hi - lo);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      {spans.length > 0 && (
        <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
          <div className="relative mx-2 h-5"><span className="absolute inset-x-0 top-1/2 block h-0.5 bg-foreground" />{spans.map((s) => (<span key={s.id} className="absolute top-0.5 block h-4 w-4 -translate-x-1/2 rounded-sm border-2 border-foreground bg-card" style={{ left: `${((s.cm - lo) / range) * 100}%` }} />))}</div>
          <div className="mt-1 flex justify-between"><span>{lo} cm</span><span>{hi} cm</span></div>
        </div>
      )}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{spans.length === 0 ? "Spans none listed" : `Spans ${spans.length} ${spans.length === 1 ? "size" : "sizes"}, ${lo} to ${hi} cm`}</p>
    </div>
  );
});
KiteshopSpansRow.displayName = "KiteshopSpansRow";

export { KiteshopSpansRow };
