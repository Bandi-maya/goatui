"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightPairsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Matched pairs of wheels. */
  pairs: number;
  /** Odd wheels with no match. */
  odd: number;
}


/** A wheel pairs row. Two tiles, two linked wheels for the matched pairs and one lone wheel for the odd ones, each with its count and word, and a line in words (Pairs 7 matched, 3 odd). Counts are props from the shop, display only, nothing is advised. */
const WheelwrightPairsRow = React.forwardRef<HTMLDivElement, WheelwrightPairsRowProps>(({ pairs, odd, className, ...props }, ref) => {
  const tile = (n: number, word: string, linked: boolean) => (
    <li className="flex flex-col items-center gap-1 rounded-md border-2 border-foreground bg-card py-2"><svg aria-hidden viewBox="0 0 40 20" className="h-6 w-12" fill="none" stroke="currentColor" strokeWidth="2.2">{linked ? (<><circle cx="10" cy="10" r="7" /><circle cx="30" cy="10" r="7" /><path d="M17 10h6" /></>) : <circle cx="20" cy="10" r="7" />}</svg><span>{n}</span><span>{word}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums text-foreground">{tile(pairs, "matched", true)}{tile(odd, "odd", false)}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pairs ${pairs} matched, ${odd} odd`}</p>
    </div>
  );
});
WheelwrightPairsRow.displayName = "WheelwrightPairsRow";

export { WheelwrightPairsRow };
