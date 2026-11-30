"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CurrentBidReserveStatusRowProps extends Base {
  /** Current bid text, for example "$450". */
  currentBid: string;
  /** Number of bids. */
  bids: number;
  reserve: "met" | "notMet" | "none";
}

/** Current bid row. Says Reserve met, Reserve not met or No reserve. */
export const CurrentBidReserveStatusRow = React.forwardRef<HTMLDivElement, CurrentBidReserveStatusRowProps>(({ currentBid, bids, reserve, className, label, ...props }, ref) => {
  const names = { met: "Reserve met", notMet: "Reserve not met", none: "No reserve" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Current bid"}</p>
        <p className="m-0 text-lg font-bold tabular-nums text-foreground">{currentBid}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{bids} {bids === 1 ? "bid" : "bids"}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", reserve === "met" ? "bg-success/15" : reserve === "notMet" ? "bg-warning/20" : "bg-muted")}>{names[reserve]}</span>
    </div>
  );
});
CurrentBidReserveStatusRow.displayName = "CurrentBidReserveStatusRow";
