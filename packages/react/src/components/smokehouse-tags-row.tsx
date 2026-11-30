"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseTagsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tags tied. */
  tied: number;
  /** Items to tag. */
  items: number;
}


/** A tags row. A tag with a hole for each item, solid for one tied and an outline for one to tie, and a line in words (Tags 8 of 12 tied). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseTagsRow = React.forwardRef<HTMLDivElement, SmokehouseTagsRowProps>(({ tied, items, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(items, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 16 24" className="h-6 w-4" fill={i < tied ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 2h8l2 4v16H2V6z" /><circle cx="8" cy="7" r="1.4" className="fill-card" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tags ${tied} of ${items} tied`}</p>
    </div>
  );
});
SmokehouseTagsRow.displayName = "SmokehouseTagsRow";

export { SmokehouseTagsRow };
