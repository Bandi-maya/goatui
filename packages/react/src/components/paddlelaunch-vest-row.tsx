"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchVestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vests handed out. */
  vests: number;
  /** Riders in the group. */
  riders: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A vest count row. One cell per rider with a tick when a vest is handed out and a dashed cross when not, and a line in words (Vests 3 for 4 riders, 1 short, or Vests 4 for 4 riders). Counts are props from the desk, nothing is advised. */
const PaddlelaunchVestRow = React.forwardRef<HTMLDivElement, PaddlelaunchVestRowProps>(({ vests, riders, className, ...props }, ref) => {
  const v = Math.min(vests, riders);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", v < riders ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: riders }, (_, i) => (<span key={i} className={cn("flex h-6 flex-1 items-center justify-center rounded-md border-2 text-foreground", i < v ? "border-foreground bg-card" : "border-dashed border-warning bg-card")}>{i < v ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{v >= riders ? `Vests ${v} for ${plural(riders, "rider")}` : `Vests ${v} for ${plural(riders, "rider")}, ${riders - v} short`}</p>
    </div>
  );
});
PaddlelaunchVestRow.displayName = "PaddlelaunchVestRow";

export { PaddlelaunchVestRow };
