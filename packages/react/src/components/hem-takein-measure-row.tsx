"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HemTakeInMeasureRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Where on the garment, for example Trouser hem. */
  area: string;
  /** Current measurement in cm. */
  currentCm: number;
  /** Target measurement in cm. */
  targetCm: number;
  /** Controlled confirmed state. */
  confirmed?: boolean;
  /** Initial confirmed state when uncontrolled. */
  defaultConfirmed?: boolean;
  /** Called when the confirmed state changes. */
  onConfirmedChange?: (confirmed: boolean) => void;
}

/** A hem and take-in measurement row. Area, the current and target measurement, the change in words (Take in 3 cm, Let out 2 cm, No change) and a Confirm measurement toggle with a mark. Measurements come from the parent. */
const HemTakeInMeasureRow = React.forwardRef<HTMLDivElement, HemTakeInMeasureRowProps>(({ area, currentCm, targetCm, confirmed, defaultConfirmed = false, onConfirmedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultConfirmed);
  const on = confirmed ?? inner;
  const flip = () => { const n = !on; if (confirmed === undefined) setInner(n); onConfirmedChange?.(n); };
  const diff = Math.round((targetCm - currentCm) * 10) / 10;
  const word = diff < 0 ? `Take in ${-diff} cm` : diff > 0 ? `Let out ${diff} cm` : "No change";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{area}</p><p className="text-xs text-muted-foreground">{currentCm} cm to {targetCm} cm</p><p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}{on ? ", confirmed" : ""}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{on ? "Confirmed, undo" : "Confirm measurement"}</button>
    </div>
  );
});
HemTakeInMeasureRow.displayName = "HemTakeInMeasureRow";

export { HemTakeInMeasureRow };
