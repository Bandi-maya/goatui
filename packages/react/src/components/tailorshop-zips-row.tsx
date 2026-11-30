"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopZipsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Zips fitted. */
  fitted: number;
  /** Zips to fit. */
  zips: number;
}


/** A zips row. A zip strip for each one to fit, solid with a tick for one fitted and an outline for one waiting, and a line in words (Zips 2 of 4 zips fitted). Counts are props from the bench, display only, nothing is advised. */
const TailorshopZipsRow = React.forwardRef<HTMLDivElement, TailorshopZipsRowProps>(({ fitted, zips, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(zips, 24) }, (_, i) => (<li key={i} className={cn("flex h-9 w-6 items-center justify-center rounded-sm border-2 border-foreground", i < fitted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < fitted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-6 w-0 border-l-2 border-dashed border-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Zips ${fitted} of ${zips} zips fitted`}</p>
    </div>
  );
});
TailorshopZipsRow.displayName = "TailorshopZipsRow";

export { TailorshopZipsRow };
