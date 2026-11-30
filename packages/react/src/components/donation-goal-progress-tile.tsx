"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DonationGoalProgressTileProps extends Base {
  /** Amount raised so far. */
  raised: number;
  /** Campaign goal. */
  goal: number;
  /** Formats an amount. Default is US dollars. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Donation goal progress tile. Says Goal reached once raised meets the goal. */
export const DonationGoalProgressTile = React.forwardRef<HTMLDivElement, DonationGoalProgressTileProps>(({ raised, goal, format = fmt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Raised"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{format(raised)}</p>
      <div role="progressbar" aria-label="Progress to goal" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(raised, goal)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", raised >= goal ? "bg-success" : "bg-primary")} style={{ width: `${goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{raised >= goal ? "Goal reached" : `of ${format(goal)} goal`}</p>
    </div>
  );
});
DonationGoalProgressTile.displayName = "DonationGoalProgressTile";
