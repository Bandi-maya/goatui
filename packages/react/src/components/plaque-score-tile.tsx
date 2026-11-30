"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlaqueArea {
  area: string;
  pct: number;
}

export interface PlaqueScoreTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  scorePct?: number;
  areas?: PlaqueArea[];
  previousPct?: number;
}

/** Plaque score tile: disclosure score with per-area breakdown. */
export const PlaqueScoreTile = React.forwardRef<HTMLDivElement, PlaqueScoreTileProps>(function PlaqueScoreTile(
  {
    className,
    scorePct = 28,
    previousPct = 41,
    areas = [
      { area: "Lower front, tongue side", pct: 55 },
      { area: "Upper right molars", pct: 40 },
      { area: "Upper front", pct: 15 },
    ],
    ...props
  },
  ref
) {
  const improved = scorePct < previousPct;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Plaque score</p>
        <p className="text-sm tabular-nums">
          <span className={cn("font-bold", scorePct <= 20 ? "text-success" : scorePct <= 40 ? "text-warning" : "text-destructive")}>{scorePct}%</span>
          <span className={cn("ml-1.5 text-xs", improved ? "text-success" : "text-destructive")}>
            {improved ? "down" : "up"} from {previousPct}%
          </span>
        </p>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {areas.map((a) => (
          <div key={a.area}>
            <div className="flex items-baseline justify-between gap-2">
              <p className="min-w-0 break-words text-xs text-muted-foreground">{a.area}</p>
              <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{a.pct}%</p>
            </div>
            <div className="mt-0.5 h-1.5 w-full rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full", a.pct <= 20 ? "bg-success" : a.pct <= 40 ? "bg-warning" : "bg-destructive")}
                style={{ width: `${Math.min(100, a.pct)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
