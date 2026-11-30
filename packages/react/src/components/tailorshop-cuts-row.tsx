"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopCutsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cuts made. */
  made: number;
  /** Cuts marked. */
  cuts: number;
}


/** A cuts row. A shears mark for each cut marked, solid for one made and dashed for one still to cut, and a line in words (Cuts 5 of 8 cuts made). Counts are props from the bench, display only, nothing is advised. */
const TailorshopCutsRow = React.forwardRef<HTMLDivElement, TailorshopCutsRowProps>(({ made, cuts, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(cuts, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 20l14-16M19 20L5 4" strokeDasharray={i < made ? undefined : "3 3"} /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cuts ${made} of ${cuts} cuts made`}</p>
    </div>
  );
});
TailorshopCutsRow.displayName = "TailorshopCutsRow";

export { TailorshopCutsRow };
