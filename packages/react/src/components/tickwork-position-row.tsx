"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkPosition {
  id: string;
  /** Position as written, for example Dial up. */
  name: string;
  /** Rate in that position in seconds a day. */
  secondsPerDay: number;
}

export interface TickworkPositionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rates by position. */
  positions: TickworkPosition[];
  /** Largest spread in seconds a day between positions the bench counts as within. */
  maxSpread: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const sgn = (v: number) => `${v > 0 ? "+" : v < 0 ? "-" : ""}${Math.abs(v)} s`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A positions row. Each position with its rate and a short bar around zero, and the spread in words (Spread 7 s across 4 positions, within 10 s, or outside 10 s). The frame turns to the warning token outside the spread. Rates are props from the bench, nothing is advised. */
const TickworkPositionRow = React.forwardRef<HTMLDivElement, TickworkPositionRowProps>(({ positions, maxSpread, className, ...props }, ref) => {
  const vals = positions.map((p) => p.secondsPerDay);
  const spread = vals.length ? Math.max(...vals) - Math.min(...vals) : 0;
  const ok = spread <= maxSpread;
  const span = Math.max(1, ...vals.map((v) => Math.abs(v)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[ok ? "plain" : "warning"], className)} {...props}>
      <ul className="flex flex-col gap-1">
        {positions.map((p) => <li key={p.id} className="flex items-center gap-2 text-xs text-foreground"><span className="w-24 shrink-0">{p.name}</span><span aria-hidden className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute left-1/2 top-0 h-full w-0.5 bg-foreground" /><span className="absolute top-0 h-full rounded-md bg-foreground" style={{ left: `${p.secondsPerDay < 0 ? 50 - (Math.abs(p.secondsPerDay) / span) * 50 : 50}%`, width: `${(Math.abs(p.secondsPerDay) / span) * 50}%` }} /></span><span className="w-14 shrink-0 text-right font-semibold">{sgn(p.secondsPerDay)}</span></li>)}
      </ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Spread ${spread} s across ${plural(positions.length, "position")}, ${ok ? "within" : "outside"} ${maxSpread} s`}</p>
    </div>
  );
});
TickworkPositionRow.displayName = "TickworkPositionRow";

export { TickworkPositionRow };
