"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ArrowMemberState = "active" | "trial" | "lapsed";

export interface ArrowClubRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plan as written, for example Adult club membership. */
  plan: string;
  /** Active, trial or lapsed, set by the club. */
  state: ArrowMemberState;
  /** Member since, as written. */
  since: string;
  /** Expiry date as written. */
  expiresOn: string;
  /** Days until expiry, from the parent. Negative once past. */
  daysLeft: number;
  /** Range sessions used this term. */
  used: number;
  /** Range sessions the plan includes. */
  included: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A club membership row. The plan with a state in words and a frame (Active, Trial, Lapsed), the member-since and expiry dates with the days left worded (Expires in 24 days, Lapsed 3 days ago), and a meter of sessions used against the sessions included (4 of 10 sessions used). The state, dates and counts are props, nothing is renewed or charged. */
const ArrowClubRow = React.forwardRef<HTMLDivElement, ArrowClubRowProps>(({ plan, state, since, expiresOn, daysLeft, used, included, className, ...props }, ref) => {
  const tone = state === "active" ? "success" : state === "trial" ? "warning" : "destructive";
  const abs = Math.abs(daysLeft);
  const when = daysLeft >= 0 ? `Expires in ${plural(abs, "day")}` : `Lapsed ${plural(abs, "day")} ago`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex items-start justify-between gap-2"><p className="text-sm font-semibold text-foreground">{plan}</p><p className="text-xs font-semibold text-foreground">{state === "active" ? "Active" : state === "trial" ? "Trial" : "Lapsed"}</p></div>
      <p className="text-xs text-muted-foreground">Member since {since}, ends {expiresOn}</p>
      <div role="meter" aria-label="Sessions used" aria-valuemin={0} aria-valuemax={included} aria-valuenow={Math.min(used, included)} className="mt-2 h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${included > 0 ? Math.min(100, (used / included) * 100) : 0}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{used} of {plural(included, "session")} used, {when.toLowerCase()}</p>
    </div>
  );
});
ArrowClubRow.displayName = "ArrowClubRow";

export { ArrowClubRow };
