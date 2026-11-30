"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ModeIcon, formatDistance, formatDuration, type DistanceUnits, type TravelMode } from "../lib/geo";

export interface DistanceEtaPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  distanceMeters?: number;
  durationSeconds?: number;
  mode?: TravelMode;
  units?: DistanceUnits;
  /** Wall clock arrival, such as a Date. Shown as "arrives 6:40 PM". */
  arrival?: Date;
  locale?: string;
}

const modeName: Record<TravelMode, string> = { walk: "Walking", drive: "Driving", bike: "Cycling", transit: "Transit" };

/** Small pill: travel mode, time and distance, such as "12 min · 3.4 km". The mode is spelled out for screen readers. */
export function DistanceEtaPill({ distanceMeters, durationSeconds, mode = "drive", units = "metric", arrival, locale, className, ...props }: DistanceEtaPillProps) {
  const parts = [
    durationSeconds !== undefined && formatDuration(durationSeconds),
    distanceMeters !== undefined && formatDistance(distanceMeters, units),
  ].filter(Boolean) as string[];
  const arr = arrival ? arrival.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" }) : null;
  return (
    <span className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium tabular-nums text-card-foreground", className)} {...props}>
      <ModeIcon mode={mode} width={14} height={14} />
      <span className="sr-only">{modeName[mode]}: </span>
      {parts.join(" · ")}
      {arr && <span className="text-muted-foreground">· arrives {arr}</span>}
    </span>
  );
}
