"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HoursLoggedTileProps extends Base {
  /** Hours logged so far. */
  hours: number;
  /** Hours goal. Shows a bar when set. */
  goal?: number;
}

/** Hours logged tile with an optional goal bar. */
export const HoursLoggedTile = React.forwardRef<HTMLDivElement, HoursLoggedTileProps>(({ hours, goal, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Hours logged"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{hours} {hours === 1 ? "hour" : "hours"}</p>
      {goal !== undefined && goal > 0 && (
        <>
          <div role="progressbar" aria-label="Hours toward goal" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(hours, goal)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", hours >= goal ? "bg-success" : "bg-primary")} style={{ width: `${Math.min(100, Math.round((hours / goal) * 100))}%` }} /></div>
          <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{hours >= goal ? "Goal reached" : `Goal ${goal} hours`}</p>
        </>
      )}
    </div>
  );
});
HoursLoggedTile.displayName = "HoursLoggedTile";
