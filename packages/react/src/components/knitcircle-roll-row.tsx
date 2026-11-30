"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleRollRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Recent weeks with members present. */
  weeks: KnitcircleWeek[];
}

export interface KnitcircleWeek {
  id: string;
  /** Week as written. */
  label: string;
  /** Members present. */
  present: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** An attendance roll row. A column for each week sized by members present with the count over it and the busiest week solid, and a line in words (Roll 4 weeks, 38 present, busiest Wk 2). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleRollRow = React.forwardRef<HTMLDivElement, KnitcircleRollRowProps>(({ weeks, className, ...props }, ref) => {
  const top = Math.max(0, ...weeks.map((w) => w.present));
  const total = weeks.reduce((a, w) => a + w.present, 0);
  const most = weeks.find((w) => w.present === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{weeks.map((w) => (<li key={w.id} className="flex flex-1 flex-col items-center gap-1"><span>{w.present}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", w === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (w.present / Math.max(1, top)) * 100)}%` }} /></span><span>{w.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{weeks.length === 0 || !most ? "Roll none taken" : `Roll ${plural(weeks.length, "week")}, ${total} present, busiest ${most.label}`}</p>
    </div>
  );
});
KnitcircleRollRow.displayName = "KnitcircleRollRow";

export { KnitcircleRollRow };
