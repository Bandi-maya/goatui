"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripCountdownTilePropsHx extends Base {
  destination: string;
  /** Days until departure, passed in. Zero or less reads as Departed. */
  days: number;
  /** Date text passed in. */
  date?: string;
}

/** Countdown tile for a trip. The days are passed in, the component keeps no clock. */
export const TripCountdownTileHx = React.forwardRef<HTMLDivElement, TripCountdownTilePropsHx>(({ destination, days, date, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Next trip"}</p>
    <p className="m-0 mt-1 text-sm font-semibold text-foreground">{destination}</p>
    <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{days > 0 ? <>{days} <span className="text-sm font-medium text-muted-foreground">{days === 1 ? "day to go" : "days to go"}</span></> : <span className="text-base">Departed</span>}</p>
    {date && <p className="m-0 text-xs text-muted-foreground">{date}</p>}
  </div>
));
TripCountdownTileHx.displayName = "TripCountdownTileHx";
