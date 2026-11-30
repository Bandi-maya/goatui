"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerSplitsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Leg times for one runner in order. */
  splits: OrienteerSplit[];
}

export interface OrienteerSplit {
  id: string;
  /** Leg as written. */
  label: string;
  /** Leg time in seconds. */
  seconds: number;
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A leg splits row. One line for each leg with a bar sized by its time and the time at the right, the fastest leg marked with a tick and the word fastest, and a line in words (Splits 4 legs, total 21:40, fastest Leg 2 at 3:10). Times are props in seconds from the tent, nothing is advised. */
const OrienteerSplitsRow = React.forwardRef<HTMLDivElement, OrienteerSplitsRowProps>(({ splits, className, ...props }, ref) => {
  const max = Math.max(1, ...splits.map((l) => l.seconds));
  const best = splits.reduce((a, l, i) => (l.seconds < splits[a].seconds ? i : a), 0);
  const total = splits.reduce((a, l) => a + l.seconds, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{splits.map((l, i) => (<li key={l.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-12 shrink-0">{l.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className={cn("absolute inset-y-0 left-0 bg-foreground", i === best ? "" : "opacity-60")} style={{ width: `${(l.seconds / max) * 100}%` }} /></span><span className="w-10 text-right tabular-nums">{mmss(l.seconds)}</span><span className="w-16 text-xs font-bold">{i === best ? "fastest" : ""}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{splits.length === 0 ? "Splits none" : `Splits ${plural(splits.length, "leg")}, total ${mmss(total)}, fastest ${splits[best].label} at ${mmss(splits[best].seconds)}`}</p>
    </div>
  );
});
OrienteerSplitsRow.displayName = "OrienteerSplitsRow";

export { OrienteerSplitsRow };
