"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimeBreakdownBarProps extends React.HTMLAttributes<HTMLDivElement> {
  prep: number;
  cook: number;
  /** Resting or chilling minutes. */
  rest?: number;
  /** Minutes of hands-on work, for the sentence. Default prep plus half the cook time is not assumed. */
  handsOn?: number;
}

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** Where the time goes in a recipe. Prep, cook and rest drawn as one bar with widths in proportion, each part named with its minutes and a different fill pattern made of borders, and the total in large text. Hands-on time is stated when known. */
const TimeBreakdownBar = React.forwardRef<HTMLDivElement, TimeBreakdownBarProps>(({ prep, cook, rest = 0, handsOn, className, ...props }, ref) => {
  const total = prep + cook + rest, parts = [{ k: "Prep", m: prep, cls: "bg-foreground" }, { k: "Cook", m: cook, cls: "bg-transparent border-y-2 border-foreground" }, { k: "Rest", m: rest, cls: "bg-transparent border-2 border-dashed border-foreground" }].filter((p) => p.m > 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Total time</p><p className="text-2xl font-semibold tabular-nums text-foreground">{fmt(total)}</p></div>
      <div role="img" aria-label={parts.map((p) => `${p.k} ${fmt(p.m)}`).join(", ")} className="mt-2 flex h-4 gap-0.5">{parts.map((p) => <span key={p.k} className={cn("rounded-sm", p.cls)} style={{ width: `${(p.m / total) * 100}%` }} />)}</div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-muted-foreground">{parts.map((p) => <li key={p.k}><span className="font-semibold text-foreground">{p.k}</span> {fmt(p.m)}</li>)}</ul>
      {handsOn !== undefined && <p className="mt-1 text-xs text-muted-foreground">{fmt(handsOn)} of it is hands-on.</p>}
    </div>
  );
});
TimeBreakdownBar.displayName = "TimeBreakdownBar";

export { TimeBreakdownBar };
