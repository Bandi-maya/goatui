"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseLedgerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ledger lines written on the page. */
  written: number;
  /** Lines ruled on the page. */
  lines: number;
}


/** A ledger page row. A ruled line for each line on the page, a solid line with a dash mark for one written and a thin line for one left, and a line in words (Ledger 12 of 20 lines written). Counts are props from the booth, display only, nothing is advised. */
const TollhouseLedgerRow = React.forwardRef<HTMLDivElement, TollhouseLedgerRowProps>(({ written, lines, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-flow-col grid-cols-2 grid-rows-[repeat(10,minmax(0,1fr))] gap-x-3 gap-y-1 rounded-md border-2 border-foreground bg-card px-2 py-1.5">{Array.from({ length: Math.min(lines, 20) }, (_, i) => (<li key={i} className="flex items-center gap-2"><span className="w-3 text-center text-[10px] font-bold tabular-nums text-foreground">{i + 1}</span><span className={cn("block flex-1 rounded-sm bg-foreground", i < written ? "h-1.5" : "h-px")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Ledger ${written} of ${lines} lines written`}</p>
    </div>
  );
});
TollhouseLedgerRow.displayName = "TollhouseLedgerRow";

export { TollhouseLedgerRow };
