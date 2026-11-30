"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandPlayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bearing play in millimetres. */
  playMm: number;
  /** Largest play that counts as snug, in millimetres. */
  limitMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A bearing play row. A track with a mark at the limit and the reading filled, and a line in words (Bearing play 0.1 mm, within the 0.2 mm limit, or Bearing play 0.4 mm, 0.2 mm over the 0.2 mm limit). Readings are props from the stand, nothing is advised. */
const TruestandPlayRow = React.forwardRef<HTMLDivElement, TruestandPlayRowProps>(({ playMm, limitMm, className, ...props }, ref) => {
  const over = playMm > limitMm;
  const top = Math.max(playMm, limitMm, 0.1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(playMm / top) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(limitMm / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Bearing play ${num(playMm)} mm, ${num(playMm - limitMm)} mm over the ${limitMm} mm limit` : `Bearing play ${num(playMm)} mm, within the ${limitMm} mm limit`}</p>
    </div>
  );
});
TruestandPlayRow.displayName = "TruestandPlayRow";

export { TruestandPlayRow };
