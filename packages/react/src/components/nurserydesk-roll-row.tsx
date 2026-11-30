"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskRollRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Children collected so far. */
  collected: number;
  /** Children registered for the day. */
  registered: number;
}


/** A collection roll row. Ten tall cells with a round top filled in step with the share of children collected and a line in words (Roll 14 of 20 children collected, 70%). The share is rounded. Counts are props from the desk, nothing is advised. */
const NurserydeskRollRow = React.forwardRef<HTMLDivElement, NurserydeskRollRowProps>(({ collected, registered, className, ...props }, ref) => {
  const pct = registered > 0 ? Math.min(100, Math.round((collected / registered) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-8 flex-1 rounded-t-full border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Roll ${collected} of ${registered} children collected, ${pct}%`}</p>
    </div>
  );
});
NurserydeskRollRow.displayName = "NurserydeskRollRow";

export { NurserydeskRollRow };
