"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShootDeliveryMilestoneRowProps extends Base {
  /** Milestone name, for example "Edited proofs". */
  milestone: string;
  /** Date text. */
  date?: string;
  status: "done" | "next" | "later";
}

/** Shoot delivery milestone row. Says Delivered, Next or Later. */
export const ShootDeliveryMilestoneRow = React.forwardRef<HTMLDivElement, ShootDeliveryMilestoneRowProps>(({ milestone, date, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? milestone}</p>
        {date && <p className="m-0 text-xs tabular-nums text-muted-foreground">{date}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "done" ? "bg-success/15" : status === "next" ? "bg-primary/10" : "bg-muted")}>{status === "done" ? "Delivered" : status === "next" ? "Next" : "Later"}</span>
    </div>
  );
});
ShootDeliveryMilestoneRow.displayName = "ShootDeliveryMilestoneRow";
