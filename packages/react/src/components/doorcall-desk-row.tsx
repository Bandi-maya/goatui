"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallDeskRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Calls the desk has answered. */
  answered: number;
  /** Calls the desk has taken. */
  calls: number;
}


/** A desk calls row. Ten cells filled in step with the share of calls answered and a line in words (Answered 18 of 24 calls, 75%). The share is rounded. Counts are props from the desk, nothing is advised. */
const DoorcallDeskRow = React.forwardRef<HTMLDivElement, DoorcallDeskRowProps>(({ answered, calls, className, ...props }, ref) => {
  const pct = calls > 0 ? Math.min(100, Math.round((answered / calls) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-4 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Answered ${answered} of ${calls} calls, ${pct}%`}</p>
    </div>
  );
});
DoorcallDeskRow.displayName = "DoorcallDeskRow";

export { DoorcallDeskRow };
