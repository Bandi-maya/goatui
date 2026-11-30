"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineOriginRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Farm as written. */
  farm: string;
  /** Days since the stock was picked. */
  daysOld: number;
  /** Days the stall marks as its limit for this stock. */
  limitDays: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A picked date row. A track of days with a mark at the stall limit and the age filled, and a line in words (Hill Farm, picked 2 days ago, within the 4 day limit, or Hill Farm, picked 6 days ago, 2 days past the 4 day limit). Days and limit are props from the stall, nothing is advised. */
const ProducelineOriginRow = React.forwardRef<HTMLDivElement, ProducelineOriginRowProps>(({ farm, daysOld, limitDays, className, ...props }, ref) => {
  const over = daysOld > limitDays;
  const top = Math.max(daysOld, limitDays, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(daysOld / top) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(limitDays / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `${farm}, picked ${plural(daysOld, "day")} ago, ${plural(daysOld - limitDays, "day")} past the ${limitDays} day limit` : `${farm}, picked ${plural(daysOld, "day")} ago, within the ${limitDays} day limit`}</p>
    </div>
  );
});
ProducelineOriginRow.displayName = "ProducelineOriginRow";

export { ProducelineOriginRow };
