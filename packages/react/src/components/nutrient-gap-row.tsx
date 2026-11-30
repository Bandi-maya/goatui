"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NutrientGapRowProps extends React.HTMLAttributes<HTMLDivElement> {
  nutrient: string;
  intake: number;
  target: number;
  unit?: string;
  /** Foods that would close the gap. */
  suggestions?: readonly string[];
}

/** A nutrient against its daily target. A met row has a tick and the word Met, a short row says how much is missing and offers foods that would close the gap, so the state is a word and a mark, not a colour. */
const NutrientGapRow = React.forwardRef<HTMLDivElement, NutrientGapRowProps>(({ nutrient, intake, target, unit = "g", suggestions = [], className, ...props }, ref) => {
  const met = intake >= target, gap = Math.round((target - intake) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card px-3 py-2", met ? "border-border" : "border-2 border-foreground", className)} {...props}>
      <div className="flex items-center gap-2">
        <p className="flex-1 text-sm font-semibold text-foreground">{nutrient}</p>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{met ? <path d="M4 10.5l4 4 8-9" /> : <path d="M10 4v8M10 16v.1" />}</svg>{met ? "Met" : `${gap} ${unit} short`}</span>
      </div>
      <div role="progressbar" aria-label={nutrient} aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.min(intake, target)} aria-valuetext={`${intake} of ${target} ${unit}`} className="mt-1.5 h-2 rounded-[3px] border border-foreground"><div style={{ width: `${Math.min(100, (intake / target) * 100)}%` }} className="h-full bg-foreground" /></div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{intake} of {target} {unit}</p>
      {!met && suggestions.length > 0 && <p className="mt-1 text-xs text-foreground"><span className="font-semibold">Try:</span> {suggestions.join(", ")}</p>}
    </div>
  );
});
NutrientGapRow.displayName = "NutrientGapRow";

export { NutrientGapRow };
