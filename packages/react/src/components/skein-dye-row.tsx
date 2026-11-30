"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinBatch {
  id: string;
  /** Colourway as written. */
  name: string;
  /** Days until the batch is ready, zero or less when ready. */
  readyIn: number;
}

export interface SkeinDyeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dye batches on order. */
  batches: SkeinBatch[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A dye batches row. Each batch with Ready and a tick or the days to wait (In 5 days) and a dashed outline, and a line counting them (2 of 3 batches ready). Days are props from the dyer, nothing is promised. */
const SkeinDyeRow = React.forwardRef<HTMLDivElement, SkeinDyeRowProps>(({ batches, className, ...props }, ref) => {
  const n = batches.filter((b) => b.readyIn <= 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {batches.map((b) => <li key={b.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", b.readyIn <= 0 ? "border-foreground" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{b.name}</span><span className="inline-flex items-center gap-1 font-semibold">{b.readyIn <= 0 ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Ready</> : `In ${plural(b.readyIn, "day")}`}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {batches.length} {batches.length === 1 ? "batch" : "batches"} ready</p>
    </div>
  );
});
SkeinDyeRow.displayName = "SkeinDyeRow";

export { SkeinDyeRow };
