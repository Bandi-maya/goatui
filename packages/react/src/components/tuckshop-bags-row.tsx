"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopBagsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bags packed and ready. */
  ready: number;
  /** Bags ordered. */
  ordered: number;
}


/** A packed bags row. A paper bag shape for each order up to twelve, solid when ready and dashed when not, and a line in words (Bags 12 of 20 ready). Counts are props from the desk, nothing is advised. */
const TuckshopBagsRow = React.forwardRef<HTMLDivElement, TuckshopBagsRowProps>(({ ready, ordered, className, ...props }, ref) => {
  const r = Math.min(ready, ordered);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(ordered, 12) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < r ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < r ? undefined : "3 2.5"}><path d="M5 8h14l1 13H4z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{r >= ordered ? `Bags all ${ordered} ready` : `Bags ${r} of ${ordered} ready`}</p>
    </div>
  );
});
TuckshopBagsRow.displayName = "TuckshopBagsRow";

export { TuckshopBagsRow };
