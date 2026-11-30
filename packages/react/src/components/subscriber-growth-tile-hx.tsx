"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SubscriberGrowthTilePropsHx extends Base {
  /** Total subscribers. */
  total: number;
  /** Net change in the period. Negative for a loss. */
  change: number;
  /** Period text. Default "this week". */
  period?: string;
}

/** Subscriber growth tile. Says Gained or Lost with the count. */
export const SubscriberGrowthTileHx = React.forwardRef<HTMLDivElement, SubscriberGrowthTilePropsHx>(({ total, change, period = "this week", className, label, ...props }, ref) => {
  const move = change > 0 ? `Gained ${change.toLocaleString("en-US")}` : change < 0 ? `Lost ${Math.abs(change).toLocaleString("en-US")}` : "No change";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Subscribers"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{total.toLocaleString("en-US")}</p>
      <p className={cn("m-0 text-xs font-semibold tabular-nums", change > 0 ? "text-success" : change < 0 ? "text-destructive" : "text-muted-foreground")}>{move} <span className="font-normal text-muted-foreground">{period}</span></p>
    </div>
  );
});
SubscriberGrowthTileHx.displayName = "SubscriberGrowthTileHx";
