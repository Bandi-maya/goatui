"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerBurnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours burned in the test so far. */
  hours: number;
  /** Hours set for the test. */
  target: number;
}


/** A burn test row. Eight flame shapes, solid for the share of the target hours logged and dashed for the rest, and a line in words (Burn 18 of 40 h logged). The target is a prop from the desk, nothing is advised. */
const CandlemakerBurnRow = React.forwardRef<HTMLDivElement, CandlemakerBurnRowProps>(({ hours, target, className, ...props }, ref) => {
  const lit = Math.min(8, Math.round((hours / (target || 1)) * 8));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1.5 text-foreground">{Array.from({ length: 8 }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < lit ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < lit ? undefined : "3 2.5"}><path d="M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-2 1-4 3-6 0 2 1 3 2 3 0-3 0-6 1-8z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hours >= target ? `Burn all ${target} h logged` : `Burn ${hours} of ${target} h logged`}</p>
    </div>
  );
});
CandlemakerBurnRow.displayName = "CandlemakerBurnRow";

export { CandlemakerBurnRow };
