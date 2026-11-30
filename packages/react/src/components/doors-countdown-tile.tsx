"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DoorsCountdownTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Doors time as an ISO date time. */
  doorsAt: string;
  /** Now as an ISO date time. Passed in, the tile never reads the clock. */
  now: string;
  /** Time text shown beside the countdown, for example "7:00 PM". */
  doorsLabel?: string;
}

/** Countdown to doors in days, hours and minutes. Says the state in words once doors are open. */
export const DoorsCountdownTile = React.forwardRef<HTMLDivElement, DoorsCountdownTileProps>(({ doorsAt, now, doorsLabel, className, label, ...props }, ref) => {
  const ms = Date.parse(doorsAt) - Date.parse(now);
  const open = ms <= 0;
  const mins = Math.floor(Math.max(0, ms) / 60000);
  const d = Math.floor(mins / 1440); const h = Math.floor((mins % 1440) / 60); const mm = mins % 60;
  const text = d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${mm}m` : `${mm}m`;
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-48 gap-0.5 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label ?? "Doors"}</span>
      <span role="timer" className={cn("text-2xl font-bold tabular-nums", open ? "text-success" : "text-foreground")}>{open ? "Open" : text}</span>
      <span className="text-xs text-muted-foreground">{open ? "Doors are open" : `until doors${doorsLabel ? ` at ${doorsLabel}` : ""}`}</span>
    </div>
  );
});
DoorsCountdownTile.displayName = "DoorsCountdownTile";
