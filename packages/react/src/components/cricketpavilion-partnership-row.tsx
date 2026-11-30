"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionPartnershipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** First batter at the crease. */
  first: string;
  /** Second batter at the crease. */
  second: string;
  /** Runs added by the pair. */
  runs: number;
  /** Balls faced by the pair. */
  balls: number;
}


/** A batting partnership row. Two name blocks joined by a plus sign with the runs large and the balls beside it, and a line in words (Partnership Ali and Ben 42 runs, 38 balls). Numbers are props from the desk, nothing is advised. */
const CricketpavilionPartnershipRow = React.forwardRef<HTMLDivElement, CricketpavilionPartnershipRowProps>(({ first, second, runs, balls, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex items-center gap-2 text-xs font-bold text-foreground"><span className="flex-1 rounded-md border-2 border-foreground px-2 py-1 text-center">{first}</span><span>+</span><span className="flex-1 rounded-md border-2 border-foreground px-2 py-1 text-center">{second}</span><span className="rounded-md bg-foreground px-2 py-1 text-center tabular-nums text-card">{`${runs} (${balls})`}</span></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Partnership ${first} and ${second} ${runs} runs, ${balls} balls`}</p>
  </div>
));
CricketpavilionPartnershipRow.displayName = "CricketpavilionPartnershipRow";

export { CricketpavilionPartnershipRow };
