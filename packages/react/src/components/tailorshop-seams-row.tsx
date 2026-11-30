"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopSeamsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Seams sewn. */
  sewn: number;
  /** Seams to sew. */
  seams: number;
}


/** A seams row. A stitched seam for each seam to sew, solid with a tick for one sewn and an outline for one open, and a line in words (Seams 3 of 5 seams sewn). Counts are props from the bench, display only, nothing is advised. */
const TailorshopSeamsRow = React.forwardRef<HTMLDivElement, TailorshopSeamsRowProps>(({ sewn, seams, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(seams, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < sewn ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < sewn ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-0 w-6 border-t-2 border-dashed border-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Seams ${sewn} of ${seams} seams sewn`}</p>
    </div>
  );
});
TailorshopSeamsRow.displayName = "TailorshopSeamsRow";

export { TailorshopSeamsRow };
