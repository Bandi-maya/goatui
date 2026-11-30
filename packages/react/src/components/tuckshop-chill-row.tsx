"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopChillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Drinks chilled. */
  chilled: number;
  /** Drinks in the fridge. */
  total: number;
}


/** A chilled drinks row. A can shape for each drink up to sixteen, solid when chilled and dashed when not, and a line in words (Chill 9 of 12 chilled). Counts are props from the desk, nothing is advised. */
const TuckshopChillRow = React.forwardRef<HTMLDivElement, TuckshopChillRowProps>(({ chilled, total, className, ...props }, ref) => {
  const c = Math.min(chilled, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(total, 16) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill={i < c ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeDasharray={i < c ? undefined : "3 2.5"}><rect x="6" y="3" width="12" height="18" rx="3" /></svg>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{c >= total ? `Chill all ${total} chilled` : `Chill ${c} of ${total} chilled`}</p>
    </div>
  );
});
TuckshopChillRow.displayName = "TuckshopChillRow";

export { TuckshopChillRow };
