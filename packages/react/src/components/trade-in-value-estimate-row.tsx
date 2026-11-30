"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TradeInValueEstimateRowProps extends Base {
  device: string;
  /** Estimate text, for example "$120 to $150". */
  estimate: string;
  grade: "likeNew" | "good" | "worn";
}

/** Trade-in estimate row. Shows the estimate as given with the condition in words. */
export const TradeInValueEstimateRow = React.forwardRef<HTMLDivElement, TradeInValueEstimateRowProps>(({ device, estimate, grade, className, label, ...props }, ref) => {
  const names = { likeNew: "Like new", good: "Good condition", worn: "Worn" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? device}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">Estimate {estimate}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", grade === "likeNew" ? "bg-success/15" : grade === "good" ? "bg-primary/10" : "bg-muted")}>{names[grade]}</span>
    </div>
  );
});
TradeInValueEstimateRow.displayName = "TradeInValueEstimateRow";
