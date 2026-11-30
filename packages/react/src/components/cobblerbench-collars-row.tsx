"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CobblerbenchCollarsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Collars padded. */
  padded: number;
  /** Collars to pad. */
  collars: number;
}


/** A collars row. A collar roll for each collar to pad, solid with a tick for one padded and an outline for one waiting, and a line in words (Collars 2 of 4 collars padded). Counts are props from the bench, display only, nothing is advised. */
const CobblerbenchCollarsRow = React.forwardRef<HTMLDivElement, CobblerbenchCollarsRowProps>(({padded, collars, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(collars, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-full border-2 border-foreground", i < padded ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < padded ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : <span className="block h-0 w-6 border-t-2 border-dashed border-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Collars ${padded} of ${collars} collars padded`}</p>
    </div>
  );
});
CobblerbenchCollarsRow.displayName = "CobblerbenchCollarsRow";

export { CobblerbenchCollarsRow };
