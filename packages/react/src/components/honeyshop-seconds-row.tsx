"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopSecondsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** First quality jars. */
  first: number;
  /** Jars with a cosmetic flaw, sold as seconds. */
  seconds: number;
}


/** A jar quality row. Two tiles, first as solid and seconds as a heavy outline, each with its count and word, and a line in words (Seconds 18 first, 3 seconds, 14 percent). The counts are props from the counter, display only, nothing is advised. */
const HoneyshopSecondsRow = React.forwardRef<HTMLDivElement, HoneyshopSecondsRowProps>(({ first, seconds, className, ...props }, ref) => {
  const total = first + seconds;
  const pct = total === 0 ? 0 : Math.round((seconds / total) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2 text-xs font-bold tabular-nums">
        <li className="flex flex-col items-center rounded-md border-2 border-foreground bg-foreground py-2 text-background"><span className="text-base">{first}</span><span className="font-semibold">first</span></li>
        <li className="flex flex-col items-center rounded-md border-4 border-foreground bg-card py-2 text-foreground"><span className="text-base">{seconds}</span><span className="font-semibold">seconds</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Seconds ${first} first, ${seconds} seconds, ${pct} percent`}</p>
    </div>
  );
});
HoneyshopSecondsRow.displayName = "HoneyshopSecondsRow";

export { HoneyshopSecondsRow };
