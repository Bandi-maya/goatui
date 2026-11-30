"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolReentryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours since the treatment finished. */
  hours: number;
  /** Hours of the re-entry limit, set by the parent. */
  limit: number;
}


/** A re-entry hours row. A bar of hourly steps filled to the hours elapsed with a tall mark at the limit, and a line in words (Reentry 4 of 6 h elapsed). Hours and the limit are props from the desk, display only, nothing is advised. */
const PestcontrolReentryRow = React.forwardRef<HTMLDivElement, PestcontrolReentryRowProps>(({ hours, limit, className, ...props }, ref) => {
  const reached = hours >= limit;
  const steps = Math.min(Math.max(limit, 1), 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex items-end gap-1">{Array.from({ length: steps }, (_, i) => (<li key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < hours ? "bg-foreground" : "bg-card", i === steps - 1 && "h-7 border-4")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{reached ? `Reentry ${hours} h elapsed, limit of ${limit} h reached` : `Reentry ${hours} of ${limit} h elapsed`}</p>
    </div>
  );
});
PestcontrolReentryRow.displayName = "PestcontrolReentryRow";

export { PestcontrolReentryRow };
