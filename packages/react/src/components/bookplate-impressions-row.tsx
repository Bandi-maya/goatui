"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplateImpressionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Impressions printed. */
  printed: number;
  /** Impressions to print. */
  impressions: number;
}


/** An impressions row. A printed sheet for each impression to print, solid with a tick for one printed and an outline sheet for one waiting, and a line in words (Impressions 12 of 40 impressions printed). Counts are props from the bench, display only, nothing is advised. */
const BookplateImpressionsRow = React.forwardRef<HTMLDivElement, BookplateImpressionsRowProps>(({printed, impressions, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(impressions, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < printed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < printed ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="3" width="11" height="14" rx="1.5" /><path d="M7.5 7h5 M7.5 10h5 M7.5 13h3.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Impressions ${printed} of ${impressions} impressions printed`}</p>
    </div>
  );
});
BookplateImpressionsRow.displayName = "BookplateImpressionsRow";

export { BookplateImpressionsRow };
