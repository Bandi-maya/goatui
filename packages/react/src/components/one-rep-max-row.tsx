"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OneRepMaxRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultWeight?: number;
  defaultReps?: number;
  unit?: string;
  /** Called with the weight, reps and estimate whenever an input changes. */
  onEstimate?: (e: { weight: number; reps: number; oneRepMax: number | null }) => void;
}

/** Epley estimate: weight x (1 + reps / 30). A set of one is the weight itself. */
export const estimateOneRepMax = (weight: number, reps: number) => (weight > 0 && reps >= 1 && reps <= 12 ? Math.round(reps === 1 ? weight : weight * (1 + reps / 30)) : null);

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Two number inputs, weight and reps, and the estimated one rep max beside them. Estimates are only shown for 1 to 12 reps, and outside that range the row says why. */
const OneRepMaxRow = React.forwardRef<HTMLDivElement, OneRepMaxRowProps>(({ defaultWeight, defaultReps, unit = "kg", onEstimate, className, ...props }, ref) => {
  const [w, setW] = React.useState(defaultWeight?.toString() ?? ""), [r, setR] = React.useState(defaultReps?.toString() ?? ""), id = React.useId();
  const est = estimateOneRepMax(parseFloat(w), parseInt(r, 10));
  const change = (nw: string, nr: string) => { setW(nw); setR(nr); onEstimate?.({ weight: parseFloat(nw) || 0, reps: parseInt(nr, 10) || 0, oneRepMax: estimateOneRepMax(parseFloat(nw), parseInt(nr, 10)) }); };
  const input = "h-11 w-full rounded-md border border-border bg-background px-2 text-base tabular-nums text-foreground " + focus;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-end gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="w-24"><label htmlFor={`${id}w`} className="text-xs text-muted-foreground">Weight ({unit})</label><input id={`${id}w`} inputMode="decimal" value={w} onChange={(e) => change(e.target.value, r)} className={input} /></div>
      <div className="w-16"><label htmlFor={`${id}r`} className="text-xs text-muted-foreground">Reps</label><input id={`${id}r`} inputMode="numeric" value={r} onChange={(e) => change(w, e.target.value)} className={input} /></div>
      <div aria-live="polite" className="min-w-0 flex-1 text-right"><p className="text-xs text-muted-foreground">Estimated 1RM</p>{est !== null ? <p className="text-xl font-semibold tabular-nums text-foreground">{est} <span className="text-xs font-normal">{unit}</span></p> : <p className="text-xs text-muted-foreground">{w && r ? "Use 1 to 12 reps" : "Enter a set"}</p>}</div>
    </div>
  );
});
OneRepMaxRow.displayName = "OneRepMaxRow";

export { OneRepMaxRow };
