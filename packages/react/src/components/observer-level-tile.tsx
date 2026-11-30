"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ObserverLevelTileProps extends Base {
  /** Level name, for example "Naturalist". */
  level: string;
  /** Observations so far. */
  observations: number;
  /** Observations needed for the next level. */
  nextAt: number;
}

/** Observer level tile with progress to the next level. Counts are written out, not only drawn. */
export const ObserverLevelTile = React.forwardRef<HTMLDivElement, ObserverLevelTileProps>(({ level, observations, nextAt, className, label, ...props }, ref) => {
  const pct = nextAt > 0 ? Math.min(100, Math.round((observations / nextAt) * 100)) : 100;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Observer level"}</p>
      <p className="m-0 mt-0.5 text-base font-bold text-foreground">{level}</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={nextAt} aria-valuenow={Math.min(observations, nextAt)} aria-label="Progress to next level"><div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{observations} of {nextAt} observations</p>
    </div>
  );
});
ObserverLevelTile.displayName = "ObserverLevelTile";
