"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketryBordersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Borders finished. */
  finished: number;
  /** Borders to finish. */
  borders: number;
}


/** A borders row. A plaited border arc for each border to finish, solid with a tick for one finished and an outline arc for one waiting, and a line in words (Borders 1 of 4 borders finished). Counts are props from the bench, display only, nothing is advised. */
const BasketryBordersRow = React.forwardRef<HTMLDivElement, BasketryBordersRowProps>(({finished, borders, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(borders, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < finished ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < finished ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 13a7 7 0 0 1 14 0" /><path d="M5.5 13a4.5 4.5 0 0 1 9 0" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Borders ${finished} of ${borders} ${borders === 1 ? "border" : "borders"} finished`}</p>
    </div>
  );
});
BasketryBordersRow.displayName = "BasketryBordersRow";

export { BasketryBordersRow };
