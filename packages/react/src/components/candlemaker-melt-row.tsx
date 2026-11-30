"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerMeltRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pot temperature now. */
  temp: number;
  /** Melt point of the wax. */
  melt: number;
  /** Pour point set for the batch. */
  pour: number;
  /** Unit shown after each value. Defaults to C. */
  unit?: string;
}


/** A wax melt row. A scale with a dashed mark at the melt point and a solid mark at the pour point, the bar filled to the pot temperature, and a line in words (Melt 72 C, melted, pour point 80 C). Temperatures are props from the desk, nothing is advised. */
const CandlemakerMeltRow = React.forwardRef<HTMLDivElement, CandlemakerMeltRowProps>(({ temp, melt, pour, unit = "C", className, ...props }, ref) => {
  const max = Math.max(temp, pour, melt) * 1.15 || 1;
  const pct = (n: number) => `${Math.min(100, Math.max(0, (n / max) * 100))}%`;
  const state = temp < melt ? "below melt point" : temp < pour ? "melted" : "at pour point";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: pct(temp) }} />
        <span className="absolute -top-1 bottom-[-4px] border-l-2 border-dashed border-foreground" style={{ left: pct(melt) }} />
        <span className="absolute -top-1 bottom-[-4px] border-l-4 border-foreground" style={{ left: pct(pour) }} />
      </div>
      <p aria-hidden className="mt-1 flex justify-between text-[10px] font-bold tabular-nums text-muted-foreground"><span>{`melt ${melt}`}</span><span>{`pour ${pour}`}</span></p>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{`Melt ${temp} ${unit}, ${state}, pour point ${pour} ${unit}`}</p>
    </div>
  );
});
CandlemakerMeltRow.displayName = "CandlemakerMeltRow";

export { CandlemakerMeltRow };
