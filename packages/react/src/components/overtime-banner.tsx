"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Bar, smallBtn } from "../lib/status-kit";

export interface OvertimeBannerProps {
  hours: number;
  limit: number;
  /** Share of the limit at which the warning starts. Default 0.9. */
  warnAt?: number;
  onReview?: () => void;
  dismissible?: boolean;
  className?: string;
}

/** Overtime watch. Silent under the warning point; says "approaching" then "over" in words, and over is announced as an alert. */
function OvertimeBanner({ hours, limit, warnAt = 0.9, onReview, dismissible = true, className }: OvertimeBannerProps) {
  const [hidden, setHidden] = React.useState(false);
  const over = hours > limit;
  const near = !over && hours >= limit * warnAt;
  React.useEffect(() => setHidden(false), [over, near]);
  if ((!over && !near) || hidden) return null;
  const left = Math.round((limit - hours) * 10) / 10;
  return (
    <div role={over ? "alert" : "status"} className={cn("flex flex-wrap items-center gap-3 rounded-2xl border p-3 text-sm", over ? "border-destructive bg-card text-foreground" : "border-warning bg-card text-foreground", className)}>
      <div className="min-w-48 flex-1">
        <p className="font-medium"><span className={over ? "text-destructive" : "text-warning"}>{over ? "Over the limit" : "Approaching overtime"}</span>: {hours} of {limit} h{over ? `, ${Math.round((hours - limit) * 10) / 10} h over` : `, ${left} h left`}</p>
        <Bar value={Math.min(hours, limit)} max={limit} tone={over ? "bad" : "warn"} label="Hours against limit" className="mt-2" />
      </div>
      {onReview && <button type="button" className={cn(smallBtn, "border border-border")} onClick={onReview}>Review hours</button>}
      {dismissible && <button type="button" className={smallBtn} onClick={() => setHidden(true)}>Dismiss</button>}
    </div>
  );
}

export { OvertimeBanner };
