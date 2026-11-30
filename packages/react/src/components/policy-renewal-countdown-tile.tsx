"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PolicyRenewalCountdownTileProps extends Base {
  /** Days until renewal. Negative once overdue. */
  daysLeft: number;
  /** Renewal date text, for example "Mar 14". */
  renewsOn?: string;
}

/** Policy renewal countdown. Says Renews in N days, Renews today or Overdue. */
export const PolicyRenewalCountdownTile = React.forwardRef<HTMLDivElement, PolicyRenewalCountdownTileProps>(({ daysLeft, renewsOn, className, label, ...props }, ref) => {
  const abs = Math.abs(daysLeft);
  const unit = abs === 1 ? "day" : "days";
  const head = daysLeft === 0 ? "Renews today" : daysLeft > 0 ? `${daysLeft} ${unit} left` : `Overdue ${abs} ${unit}`;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Policy renewal"}</p>
      <p className={cn("m-0 mt-1 text-2xl font-bold tabular-nums", daysLeft < 0 ? "text-destructive" : "text-foreground")}>{head}</p>
      {renewsOn && <p className="m-0 text-xs tabular-nums text-muted-foreground">Renews {renewsOn}</p>}
    </div>
  );
});
PolicyRenewalCountdownTile.displayName = "PolicyRenewalCountdownTile";
