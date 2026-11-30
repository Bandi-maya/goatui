"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketrySortingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bundles sorted. */
  sorted: number;
  /** Bundles to sort. */
  bundles: number;
}


/** A sortings row. A tied bundle of rods for each bundle to sort, solid with a tick for one sorted and an outline bundle for one waiting, and a line in words (Sortings 3 of 9 bundles sorted). Counts are props from the bench, display only, nothing is advised. */
const BasketrySortingsRow = React.forwardRef<HTMLDivElement, BasketrySortingsRowProps>(({sorted, bundles, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(bundles, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < sorted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < sorted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v14 M10 3v14 M14 3v14" /><path d="M4 10h12" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sortings ${sorted} of ${bundles} ${bundles === 1 ? "bundle" : "bundles"} sorted`}</p>
    </div>
  );
});
BasketrySortingsRow.displayName = "BasketrySortingsRow";

export { BasketrySortingsRow };
