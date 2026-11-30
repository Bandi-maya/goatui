"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcirclePotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Amount collected. */
  collected: number;
  /** Target amount. */
  target: number;
  /** Money mark put before the amounts. Defaults to a dollar sign. */
  mark?: string;
}


/** A kitty row. A bar filled to the amount collected out of the target with both amounts under it, and a line in words (Pot $42 of $60). Amounts are props from the desk, display only, nothing is advised. */
const KnitcirclePotRow = React.forwardRef<HTMLDivElement, KnitcirclePotRowProps>(({ collected, target, mark = "$", className, ...props }, ref) => {
  const max = Math.max(1, target, collected);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="h-4 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(collected / max) * 100}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>{`${mark}${collected}`}</span><span>{`${mark}${target}`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pot ${mark}${collected} of ${mark}${target}`}</p>
    </div>
  );
});
KnitcirclePotRow.displayName = "KnitcirclePotRow";

export { KnitcirclePotRow };
