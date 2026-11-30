"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolProofingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Entry holes sealed so far. */
  sealed: number;
  /** Entry holes found. */
  found: number;
}


/** An entry holes row. A round hole for each one found, solid when sealed and a ring when open, and a line in words (Proofing 8 of 11 holes sealed). Counts are props from the desk, nothing is advised. */
const PestcontrolProofingRow = React.forwardRef<HTMLDivElement, PestcontrolProofingRowProps>(({ sealed, found, className, ...props }, ref) => {
  const n = Math.min(sealed, found);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(found, 30) }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-full border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{found > 0 && n >= found ? `Proofing all ${found} holes sealed` : `Proofing ${n} of ${found} ${found === 1 ? "hole" : "holes"} sealed`}</p>
    </div>
  );
});
PestcontrolProofingRow.displayName = "PestcontrolProofingRow";

export { PestcontrolProofingRow };
