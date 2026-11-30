"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AuctionCountdownTimerTileProps extends Base {
  days?: number;
  hours: number;
  minutes: number;
  /** True once bidding has closed. */
  closed?: boolean;
}

/** Auction countdown tile. Says days, hours and minutes left, or Bidding closed. */
export const AuctionCountdownTimerTile = React.forwardRef<HTMLDivElement, AuctionCountdownTimerTileProps>(({ days, hours, minutes, closed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="timer" className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Time left"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{closed ? "Bidding closed" : `${days ? `${days} d ` : ""}${hours} h ${minutes} min`}</p>
      {!closed && days === undefined && hours === 0 && minutes < 10 && <p className="m-0 text-xs text-muted-foreground">Closing soon</p>}
    </div>
  );
});
AuctionCountdownTimerTile.displayName = "AuctionCountdownTimerTile";
