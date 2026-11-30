"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandWobbleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Side readings around the rim in millimetres, one per stop. */
  readings: number[];
  /** Largest reading that counts as true, in millimetres. */
  limitMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A side wobble row. One column per stop around the rim sized by its reading with a mark at the limit, and a line in words (Worst 0.8 mm at stop 3 of 6, 2 stops over the 0.5 mm limit, or All 6 stops within the 0.5 mm limit). The frame turns to the warning token when a stop is over. Readings are props from the stand, nothing is advised. */
const TruestandWobbleRow = React.forwardRef<HTMLDivElement, TruestandWobbleRowProps>(({ readings, limitMm, className, ...props }, ref) => {
  const over = readings.filter((r) => r > limitMm).length;
  const worst = readings.reduce((a, r, i) => (r > readings[a] ? i : a), 0);
  const top = Math.max(...readings, limitMm, 0.1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative flex h-16 items-end gap-1">{readings.map((r, i) => (<span key={i} className={cn("flex-1 rounded-md border-2 border-foreground", r > limitMm ? "border-dashed bg-card" : "bg-foreground")} style={{ height: `${(r / top) * 100}%`, minHeight: "0.25rem" }} />))}<span className="absolute inset-x-0 h-0.5 bg-foreground" style={{ bottom: `${(limitMm / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Worst ${num(readings[worst])} mm at stop ${worst + 1} of ${readings.length}, ${plural(over, "stop")} over the ${limitMm} mm limit` : `All ${readings.length} stops within the ${limitMm} mm limit`}</p>
    </div>
  );
});
TruestandWobbleRow.displayName = "TruestandWobbleRow";

export { TruestandWobbleRow };
