"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseBagsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Takings bags banked. */
  banked: number;
  /** Takings bags counted. */
  counted: number;
}


/** A takings bags row. A sack for each counted bag, solid with a tick for one banked and an outline for one still to go, and a line in words (Bags 3 of 5 banked). Counts are props from the booth, display only, nothing is advised. */
const TollhouseBagsRow = React.forwardRef<HTMLDivElement, TollhouseBagsRowProps>(({ banked, counted, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(counted, 10) }, (_, i) => (<li key={i} className="flex flex-col items-center"><span className="block h-1 w-3 rounded-sm bg-foreground" /><span className={cn("flex h-8 w-10 items-center justify-center rounded-b-md rounded-t-full border-2 border-foreground", i < banked ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < banked ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bags ${banked} of ${counted} banked`}</p>
    </div>
  );
});
TollhouseBagsRow.displayName = "TollhouseBagsRow";

export { TollhouseBagsRow };
