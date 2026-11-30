"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineHookRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight of the framed piece in kilograms. */
  weightKg: number;
  /** Weight the hook is rated for in kilograms. */
  ratedKg: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A hook rating row. A bar for the weight against the rating with a mark at the rating, and a line in words (Frame 4.2 kg, hook rated 5 kg, 0.8 kg spare, or at the rating, or 1.1 kg over). The frame turns to the warning token over the rating. Weights are props from the bench, nothing is advised. */
const MouldlineHookRow = React.forwardRef<HTMLDivElement, MouldlineHookRowProps>(({ weightKg, ratedKg, className, ...props }, ref) => {
  const d = num(ratedKg - weightKg);
  const top = Math.max(weightKg, ratedKg, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Weight against hook rating" aria-valuemin={0} aria-valuemax={top} aria-valuenow={weightKg} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(weightKg / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(ratedKg / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Frame ${weightKg} kg, hook rated ${ratedKg} kg, ${d < 0 ? `${-d} kg over` : d === 0 ? "at the rating" : `${d} kg spare`}`}</p>
    </div>
  );
});
MouldlineHookRow.displayName = "MouldlineHookRow";

export { MouldlineHookRow };
