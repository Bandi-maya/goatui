"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopCrystalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jars that are runny. */
  runny: number;
  /** Jars that have set. */
  set: number;
}


/** A runny or set row. One bar split into a runny part with an outline and a set part solid, with the words and counts under it, and a line in words (Crystal 9 runny, 5 set). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopCrystalRow = React.forwardRef<HTMLDivElement, HoneyshopCrystalRowProps>(({ runny, set, className, ...props }, ref) => {
  const total = Math.max(1, runny + set);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex h-5 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full border-r-2 border-foreground bg-card" style={{ width: `${(runny / total) * 100}%` }} /><span className="block h-full flex-1 bg-foreground" /></div>
        <div className="mt-1 flex justify-between"><span>{`runny ${runny}`}</span><span>{`set ${set}`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Crystal ${runny} runny, ${set} set`}</p>
    </div>
  );
});
HoneyshopCrystalRow.displayName = "HoneyshopCrystalRow";

export { HoneyshopCrystalRow };
