"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface PointsScaleStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Allowed estimates in order. */
  scale?: number[];
  /** Current estimate. Null means not estimated. */
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (points: number | null) => void;
}

/** An estimate input that steps along a scale such as 1, 2, 3, 5, 8, 13 instead of by one. Minus on the first step clears the estimate, and a dot track shows where the value sits. */
const PointsScaleStepper = React.forwardRef<HTMLDivElement, PointsScaleStepperProps>(({ scale = [1, 2, 3, 5, 8, 13], value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<number | null>(value, defaultValue, onValueChange);
  const i = v === null ? -1 : scale.indexOf(v);
  const down = () => setV(i <= 0 ? null : scale[i - 1]);
  const up = () => setV(scale[Math.min(i + 1, scale.length - 1)]);
  const b = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 [@media(hover:hover)]:hover:bg-muted";
  return (
    <div ref={ref} role="group" aria-label="Estimate" className={cn("inline-flex max-w-full flex-col gap-2", className)} {...props}>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Lower estimate" disabled={v === null} onClick={down} className={b}><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M3 7h8" /></svg></button>
        <span role="status" className="w-24 text-center text-sm font-semibold tabular-nums text-foreground">{v === null ? "No estimate" : v + (v === 1 ? " point" : " points")}</span>
        <button type="button" aria-label="Raise estimate" disabled={i === scale.length - 1} onClick={up} className={b}><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M3 7h8M7 3v8" /></svg></button>
      </div>
      <ol aria-hidden className="m-0 flex list-none justify-between px-1 p-0">{scale.map((s, n) => <li key={s} className="flex flex-col items-center gap-1 text-[10px] tabular-nums text-muted-foreground"><span className={cn("h-2 rounded-full transition-all duration-150", n <= i ? "w-2 bg-primary" : "w-2 bg-muted")} />{s}</li>)}</ol>
    </div>
  );
});
PointsScaleStepper.displayName = "PointsScaleStepper";
export { PointsScaleStepper };
