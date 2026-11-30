"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopHeadsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Display heads dressed. */
  dressed: number;
  /** Display heads in the shop. */
  heads: number;
}


/** A display heads row. A head and shoulders shape for each display head up to twelve, solid when dressed and dashed when bare, and a line in words (Heads 7 of 10 dressed, or Heads all 10 dressed). Counts are props from the desk, nothing is advised. */
const HatshopHeadsRow = React.forwardRef<HTMLDivElement, HatshopHeadsRowProps>(({ dressed, heads, className, ...props }, ref) => {
  const d = Math.min(dressed, heads);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(heads, 12) }, (_, i) => (<svg key={i} viewBox="0 0 24 28" className="h-8 w-7" fill={i < d ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < d ? undefined : "3 2.5"}><circle cx="12" cy="9" r="5.5" /><path d="M3 26c0-6 4-9 9-9s9 3 9 9z" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= heads ? `Heads all ${heads} dressed` : `Heads ${d} of ${heads} dressed`}</p>
    </div>
  );
});
HatshopHeadsRow.displayName = "HatshopHeadsRow";

export { HatshopHeadsRow };
