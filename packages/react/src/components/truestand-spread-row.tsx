"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandSpreadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Average spoke tension in kilogram force. */
  avg: number;
  /** Lowest spoke tension in kilogram force. */
  minKgf: number;
  /** Highest spoke tension in kilogram force. */
  maxKgf: number;
  /** Largest spread in percent of the average that counts as even. */
  limitPct: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A tension spread row. A track from the lowest to the highest reading with a mark at the average and a line in words (Average 105 kgf, spread 18%, over the 15% limit, or Average 105 kgf, spread 10%, within the 15% limit). The spread is the high minus the low over the average. Readings are props from the stand, nothing is advised. */
const TruestandSpreadRow = React.forwardRef<HTMLDivElement, TruestandSpreadRowProps>(({ avg, minKgf, maxKgf, limitPct, className, ...props }, ref) => {
  const spread = avg > 0 ? Math.round(((maxKgf - minKgf) / avg) * 100) : 0;
  const over = spread > limitPct;
  const lo = minKgf * 0.8;
  const hi = maxKgf * 1.1;
  const pc = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full"><span className="absolute inset-y-1 rounded-md border-2 border-foreground bg-foreground" style={{ left: pc(minKgf), right: `calc(100% - ${pc(maxKgf)})` }} /><span className="absolute top-0 h-4 w-2 rounded-md border-2 border-foreground bg-card" style={{ left: pc(avg) }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Average ${avg} kgf, spread ${spread}%, ${over ? "over" : "within"} the ${limitPct}% limit`}</p>
    </div>
  );
});
TruestandSpreadRow.displayName = "TruestandSpreadRow";

export { TruestandSpreadRow };
