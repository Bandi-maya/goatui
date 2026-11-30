"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kit items packed. */
  packed: number;
  /** Kit items on the list. */
  items: number;
}


/** A van kit row. A case for each item on the list, solid with a tick for one packed and an outline for one still to pack, and a line in words (Kit 5 of 8 items packed). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepKitRow = React.forwardRef<HTMLDivElement, ChimneysweepKitRowProps>(({ packed, items, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(items, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground", i < packed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < packed ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Kit ${packed} of ${items} items packed`}</p>
    </div>
  );
});
ChimneysweepKitRow.displayName = "ChimneysweepKitRow";

export { ChimneysweepKitRow };
