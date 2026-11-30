"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskPairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs of shoes done. */
  done: number;
  /** Pairs of shoes in. */
  total: number;
}


/** A shoe pairs row. A shoe shape for each pair up to twelve, solid when done and dashed when not, and a line in words (Pairs 7 of 12 done). Counts are props from the desk, nothing is advised. */
const KeykioskPairsRow = React.forwardRef<HTMLDivElement, KeykioskPairsRowProps>(({ done, total, className, ...props }, ref) => {
  const d = Math.min(done, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(total, 12) }, (_, i) => (<svg key={i} viewBox="0 6 28 16" className="h-8 w-12" fill={i < d ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < d ? undefined : "3 2.5"}><path d="M3 18v-9l5-1 4 5h10a4 4 0 0 1 3 4v1z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= total ? `Pairs all ${total} done` : `Pairs ${d} of ${total} done`}</p>
    </div>
  );
});
KeykioskPairsRow.displayName = "KeykioskPairsRow";

export { KeykioskPairsRow };
