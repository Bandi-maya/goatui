"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchBatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Batches on the bench. */
  batches: PottingbenchBatch[];
}

export interface PottingbenchBatch {
  id: string;
  /** Batch as written. */
  label: string;
  /** Whether the batch is ready. */
  ready: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A batch list row. One line per batch with a tick when it is ready and a ring when it is not yet, and a line in words (2 of 3 batches ready, or All 3 batches ready). States are props from the bench, nothing is advised. */
const PottingbenchBatchRow = React.forwardRef<HTMLDivElement, PottingbenchBatchRowProps>(({ batches, className, ...props }, ref) => {
  const n = batches.filter((b) => b.ready).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{batches.map((b) => (<li key={b.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", b.ready ? "border-foreground" : "border-dashed border-border")}>{b.ready ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${b.label}, ${b.ready ? "ready" : "not ready"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === batches.length ? `All ${plural(batches.length, "batch").replace("batchs", "batches")} ready` : `${n} of ${plural(batches.length, "batch").replace("batchs", "batches")} ready`}</p>
    </div>
  );
});
PottingbenchBatchRow.displayName = "PottingbenchBatchRow";

export { PottingbenchBatchRow };
