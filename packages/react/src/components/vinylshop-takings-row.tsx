"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopTakingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Takings so far today. */
  taken: number;
  /** Target for the day. */
  target: number;
  /** Money mark put before the amounts. Defaults to a dollar sign. */
  mark?: string;
}


/** A day takings row. A bar filled to the takings against the target with both amounts under it, and a line in words (Takings $420 of $600). Amounts are props from the counter, display only, nothing is advised. */
const VinylshopTakingsRow = React.forwardRef<HTMLDivElement, VinylshopTakingsRowProps>(({ taken, target, mark = "$", className, ...props }, ref) => {
  const max = Math.max(1, target, taken);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="h-4 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(taken / max) * 100}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>{`${mark}${taken}`}</span><span>{`${mark}${target}`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Takings ${mark}${taken} of ${mark}${target}`}</p>
    </div>
  );
});
VinylshopTakingsRow.displayName = "VinylshopTakingsRow";

export { VinylshopTakingsRow };
