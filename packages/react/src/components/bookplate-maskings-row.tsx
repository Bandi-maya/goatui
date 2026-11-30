"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateMaskingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Masks cut. */
  cut: number;
  /** Masks to cut. */
  masks: number;
}


/** A maskings row. A mask with its window for each mask to cut, solid with a tick for one cut and an outline mask for one waiting, and a line in words (Maskings 3 of 6 masks cut). Counts are props from the bench, display only, nothing is advised. */
const BookplateMaskingsRow = React.forwardRef<HTMLDivElement, BookplateMaskingsRowProps>(({cut, masks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(masks, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < cut ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < cut ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="12" height="12" rx="2" /><circle cx="10" cy="10" r="3" strokeDasharray="2.5 2" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Maskings ${cut} of ${masks} masks cut`}</p>
    </div>
  );
});
BookplateMaskingsRow.displayName = "BookplateMaskingsRow";

export { BookplateMaskingsRow };
