"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeCycleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Whole weeks since the last cut. */
  weeksSince: number;
  /** The client's usual cycle in weeks. */
  cycleWeeks: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A cut cycle row. One block for each week of the client's usual cycle, passed weeks solid, and a line in words (3 of 4 weeks since the last cut, or Due this week, or 2 weeks past the usual cycle). The frame turns to the warning token once past the cycle. Weeks are props, nothing is booked or sent. */
const FadeCycleRow = React.forwardRef<HTMLDivElement, FadeCycleRowProps>(({ weeksSince, cycleWeeks, className, ...props }, ref) => {
  const past = weeksSince - cycleWeeks;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[past > 0 ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.max(cycleWeeks, 1) }, (_, i) => <span key={i} className={cn("block h-3 flex-1 rounded-md border-2 border-foreground", i < weeksSince ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{past > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{past > 0 ? `${plural(past, "week")} past the usual cycle` : past === 0 ? "Due this week" : `${weeksSince} of ${plural(cycleWeeks, "week")} since the last cut`}</p>
    </div>
  );
});
FadeCycleRow.displayName = "FadeCycleRow";

export { FadeCycleRow };
