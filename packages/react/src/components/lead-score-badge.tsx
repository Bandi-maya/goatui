"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useCountUp } from "../lib/loader-utils";

export interface LeadScoreBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Score from 0 to 100. */
  score: number;
  /** Cutoffs for warm and hot. */
  thresholds?: { warm: number; hot: number };
}

/** Badge that grades a lead score as Cold, Warm or Hot. The number counts up on mount. */
export const LeadScoreBadge = React.forwardRef<HTMLSpanElement, LeadScoreBadgeProps>(({ score, thresholds = { warm: 40, hot: 70 }, className, ...props }, ref) => {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  const shown = useCountUp(s, 0.8);
  const grade = s >= thresholds.hot ? "Hot" : s >= thresholds.warm ? "Warm" : "Cold";
  const tone = grade === "Hot" ? "border-destructive/30 bg-destructive/10" : grade === "Warm" ? "border-warning/30 bg-warning/10" : "border-border bg-muted";
  const dot = grade === "Hot" ? "bg-destructive" : grade === "Warm" ? "bg-warning" : "bg-muted-foreground";
  return (
    <span ref={ref} role="img" aria-label={`Lead score ${s}, ${grade}`} className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold text-foreground", tone, className)} {...props}>
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      <span aria-hidden="true" className="tabular-nums">{shown}</span>
      <span aria-hidden="true" className="font-medium text-muted-foreground">{grade}</span>
    </span>
  );
});
LeadScoreBadge.displayName = "LeadScoreBadge";
