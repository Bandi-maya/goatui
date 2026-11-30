"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepFluesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flues swept. */
  swept: number;
  /** Flues booked. */
  booked: number;
}


/** A flues row. A flue stack for each flue booked, solid with a tick for one swept and an outline for one waiting, and a line in words (Flues 4 of 6 flues swept). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepFluesRow = React.forwardRef<HTMLDivElement, ChimneysweepFluesRowProps>(({ swept, booked, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(booked, 24) }, (_, i) => (<li key={i} className={cn("flex h-9 w-6 items-center justify-center rounded-t-sm border-2 border-foreground", i < swept ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < swept ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Flues ${swept} of ${booked} flues swept`}</p>
    </div>
  );
});
ChimneysweepFluesRow.displayName = "ChimneysweepFluesRow";

export { ChimneysweepFluesRow };
