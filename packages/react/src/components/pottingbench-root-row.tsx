"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchRootRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cuttings rooted. */
  rooted: number;
  /** Cuttings taken. */
  cuttings: number;
}


/** A cuttings row. Ten round cells filled in step with the share of cuttings rooted and a line in words (Rooted 9 of 12 cuttings, 75%). The share is rounded. Counts are props from the bench, nothing is advised. */
const PottingbenchRootRow = React.forwardRef<HTMLDivElement, PottingbenchRootRowProps>(({ rooted, cuttings, className, ...props }, ref) => {
  const pct = cuttings > 0 ? Math.min(100, Math.round((rooted / cuttings) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-full border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rooted ${rooted} of ${cuttings} cuttings, ${pct}%`}</p>
    </div>
  );
});
PottingbenchRootRow.displayName = "PottingbenchRootRow";

export { PottingbenchRootRow };
