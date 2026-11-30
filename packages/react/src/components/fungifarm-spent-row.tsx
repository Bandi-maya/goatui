"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmSpentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spent blocks collected. */
  collected: number;
  /** Spent blocks in total. */
  blocks: number;
}


/** A spent blocks row. A brick for each block up to twelve, solid with a tick when collected and dashed when waiting, and a line in words (Spent 5 of 8 blocks collected, 3 waiting, or Spent all 8 blocks collected). Counts are props from the desk, nothing is advised. */
const FungifarmSpentRow = React.forwardRef<HTMLDivElement, FungifarmSpentRowProps>(({ collected, blocks, className, ...props }, ref) => {
  const c = Math.min(collected, blocks);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(blocks, 12) }, (_, i) => (<span key={i} className={cn("inline-flex h-6 w-10 items-center justify-center rounded-md border-2 border-foreground", i < c ? "bg-foreground text-card" : "border-dashed text-foreground")}>{i < c ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{c >= blocks ? `Spent all ${blocks} blocks collected` : `Spent ${c} of ${blocks} blocks collected, ${blocks - c} waiting`}</p>
    </div>
  );
});
FungifarmSpentRow.displayName = "FungifarmSpentRow";

export { FungifarmSpentRow };
