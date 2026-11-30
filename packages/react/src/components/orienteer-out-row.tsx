"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerOutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Runners still out on the course. */
  runners: OrienteerRunner[];
}

export interface OrienteerRunner {
  id: string;
  /** Runner as written. */
  label: string;
  /** Minutes out on the course. */
  outMin: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A runners still out row. One line for each runner with a bar sized by the minutes out and the minutes at the right, and a line in words (Out 2 runners, longest Ben 95 min, or Out none). Minutes are props from the tent, nothing is advised. */
const OrienteerOutRow = React.forwardRef<HTMLDivElement, OrienteerOutRowProps>(({ runners, className, ...props }, ref) => {
  const max = Math.max(1, ...runners.map((r) => r.outMin));
  const top = runners.reduce((a, r) => (r.outMin > a.outMin ? r : a), runners[0]);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{runners.map((r) => (<li key={r.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-14 shrink-0">{r.label}</span><span className="relative h-3 flex-1 rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(r.outMin / max) * 100}%` }} /></span><span className="w-12 text-right tabular-nums">{`${r.outMin} min`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{runners.length === 0 ? "Out none" : `Out ${plural(runners.length, "runner")}, longest ${top.label} ${top.outMin} min`}</p>
    </div>
  );
});
OrienteerOutRow.displayName = "OrienteerOutRow";

export { OrienteerOutRow };
