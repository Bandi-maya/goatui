"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandSpokeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tension reading of each spoke in kilogram force. */
  tensions: number[];
  /** Target tension in kilogram force. */
  target: number;
  /** Percent either side of the target that counts as in band. */
  bandPct: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A spoke tension row. One bar per spoke sized by its reading, dashed when outside the band, and a line in words (2 of 12 spokes outside the 100 kgf band of 10%, or All 12 spokes in the 100 kgf band of 10%). Readings and the band are props from the stand, nothing is advised. */
const TruestandSpokeRow = React.forwardRef<HTMLDivElement, TruestandSpokeRowProps>(({ tensions, target, bandPct, className, ...props }, ref) => {
  const lo = target * (1 - bandPct / 100);
  const hi = target * (1 + bandPct / 100);
  const out = tensions.filter((t) => t < lo || t > hi).length;
  const top = Math.max(...tensions, hi, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex h-14 items-end gap-0.5">{tensions.map((t, i) => (<span key={i} className={cn("flex-1 rounded-md border-2 border-foreground", t < lo || t > hi ? "border-dashed bg-card" : "bg-foreground")} style={{ height: `${(t / top) * 100}%` }} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{out ? `${out} of ${tensions.length} spokes outside the ${target} kgf band of ${bandPct}%` : `All ${tensions.length} spokes in the ${target} kgf band of ${bandPct}%`}</p>
    </div>
  );
});
TruestandSpokeRow.displayName = "TruestandSpokeRow";

export { TruestandSpokeRow };
