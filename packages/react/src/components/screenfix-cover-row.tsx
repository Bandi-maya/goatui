"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixCoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days of cover the kiosk states for the repair. */
  coverDays: number;
  /** Days since the repair. */
  daysUsed: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A repair cover row. A bar for the days used against the cover, and the state in words (Repair cover 90 days, 12 used, 78 left, or ended 5 days ago). The frame turns to the warning token once the cover has ended. Days are props from the receipt, nothing is advised. */
const ScreenfixCoverRow = React.forwardRef<HTMLDivElement, ScreenfixCoverRowProps>(({ coverDays, daysUsed, className, ...props }, ref) => {
  const left = coverDays - daysUsed;
  const top = Math.max(coverDays, daysUsed, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[left < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Cover days used" aria-valuemin={0} aria-valuemax={top} aria-valuenow={daysUsed} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(daysUsed / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(coverDays / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{left < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{left < 0 ? `Repair cover ${plural(coverDays, "day")}, ended ${plural(-left, "day")} ago` : `Repair cover ${plural(coverDays, "day")}, ${daysUsed} used, ${left} left`}</p>
    </div>
  );
});
ScreenfixCoverRow.displayName = "ScreenfixCoverRow";

export { ScreenfixCoverRow };
