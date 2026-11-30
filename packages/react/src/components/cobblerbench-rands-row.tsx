"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchRandsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rands glued. */
  glued: number;
  /** Rands to glue. */
  rands: number;
}


/** A rands row. A rand wedge for each rand to glue, solid for one glued and dashed for one waiting, and a line in words (Rands 4 of 7 rands glued). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchRandsRow = React.forwardRef<HTMLDivElement, CobblerbenchRandsRowProps>(({glued, rands, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(rands, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-8" fill={i < glued ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 18 L22 11 L22 18 Z" strokeDasharray={i < glued ? undefined : "3 3"} /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rands ${glued} of ${rands} rands glued`}</p>
    </div>
  );
});
CobblerbenchRandsRow.displayName = "CobblerbenchRandsRow";

export { CobblerbenchRandsRow };
