"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampRestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rest suites in use. */
  used: number;
  /** Rest suites at the centre. */
  total: number;
}


/** A rest suite row. One cell per suite, filled when in use and open when free, and a line in words (5 of 8 suites in use, 3 free, or All 8 suites in use). Counts are props from the desk, nothing is assigned. */
const DaycampRestRow = React.forwardRef<HTMLDivElement, DaycampRestRowProps>(({ used, total, className, ...props }, ref) => {
  const u = Math.min(Math.max(used, 0), total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-8 flex-1 rounded-md border-2 border-foreground", i < u ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{u === total ? `All ${total} suites in use` : `${u} of ${total} suites in use, ${total - u} free`}</p>
    </div>
  );
});
DaycampRestRow.displayName = "DaycampRestRow";

export { DaycampRestRow };
