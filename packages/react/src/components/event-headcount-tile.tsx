"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EventHeadcountTileProps extends Base {
  /** People checked in. */
  present: number;
  /** People expected. */
  expected: number;
}

/** Event headcount tile. Says how many are here and how many are still to arrive. */
export const EventHeadcountTile = React.forwardRef<HTMLDivElement, EventHeadcountTileProps>(({ present, expected, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Headcount"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{present} of {expected} here</p>
      <div role="progressbar" aria-label="Arrivals" aria-valuemin={0} aria-valuemax={expected} aria-valuenow={Math.min(present, expected)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", present >= expected ? "bg-success" : "bg-primary")} style={{ width: `${expected > 0 ? Math.min(100, Math.round((present / expected) * 100)) : 0}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{present >= expected ? "Everyone is here" : `${expected - present} still to arrive`}</p>
    </div>
  );
});
EventHeadcountTile.displayName = "EventHeadcountTile";
