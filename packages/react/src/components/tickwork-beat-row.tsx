"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkBeatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Measured beat error in milliseconds. */
  beatMs: number;
  /** Beat error in milliseconds the bench counts as within. */
  limitMs: number;
}

const num = (n: number) => Number(n.toFixed(1));
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A beat error row. A bar for the error against the limit, with a mark at the limit, and the state in words (Beat error 0.4 ms, within 0.8 ms, or Beat error 1.2 ms, over 0.8 ms). The frame turns to the warning token over the limit. Readings and the limit are props from the bench, nothing is advised. */
const TickworkBeatRow = React.forwardRef<HTMLDivElement, TickworkBeatRowProps>(({ beatMs, limitMs, className, ...props }, ref) => {
  const over = beatMs > limitMs;
  const top = Math.max(limitMs * 2, beatMs, 0.1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Beat error" aria-valuemin={0} aria-valuemax={top} aria-valuenow={beatMs} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(beatMs / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(limitMs / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Beat error ${num(beatMs)} ms, ${over ? "over" : "within"} ${num(limitMs)} ms`}</p>
    </div>
  );
});
TickworkBeatRow.displayName = "TickworkBeatRow";

export { TickworkBeatRow };
