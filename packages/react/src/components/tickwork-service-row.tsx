"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TickworkServiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Years since the last service. */
  yearsSince: number;
  /** Years between services the maker lists. */
  intervalYears: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A service interval row. A bar for the years since the last service against the listed interval, with a mark at the interval, and the state in words (Serviced 6 years ago, interval 5 years, 1 year past, or due now, or 2 years left). The frame turns to the warning token once past. Years are props from the service record, nothing is advised. */
const TickworkServiceRow = React.forwardRef<HTMLDivElement, TickworkServiceRowProps>(({ yearsSince, intervalYears, className, ...props }, ref) => {
  const d = yearsSince - intervalYears;
  const top = Math.max(yearsSince, intervalYears, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d > 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Years since service" aria-valuemin={0} aria-valuemax={top} aria-valuenow={yearsSince} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(yearsSince / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(intervalYears / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{`Serviced ${plural(yearsSince, "year")} ago, interval ${plural(intervalYears, "year")}, ${d > 0 ? `${plural(d, "year")} past` : d === 0 ? "due now" : `${plural(-d, "year")} left`}`}</p>
    </div>
  );
});
TickworkServiceRow.displayName = "TickworkServiceRow";

export { TickworkServiceRow };
