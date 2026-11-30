"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MembershipUnlimitedWashRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  plan?: string;
  price?: string;
  washesUsed?: number;
  paused?: boolean;
}

/** Membership unlimited wash row: a monthly unlimited plan, its price and how many washes were used this month. */
export const MembershipUnlimitedWashRow = React.forwardRef<HTMLDivElement, MembershipUnlimitedWashRowProps>(function MembershipUnlimitedWashRow(
  { className, plan = "Unlimited exterior wash", price = "$29 a month", washesUsed = 4, paused = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{plan}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{price}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{washesUsed} {washesUsed === 1 ? "wash" : "washes"} this month</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", paused ? "border-border bg-muted text-muted-foreground" : "border-success/40 bg-success/10 text-success")}>{paused ? "Paused" : "Active"}</span>
    </div>
  );
});
