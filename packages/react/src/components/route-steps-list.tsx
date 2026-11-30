"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ManeuverIcon, formatDistance, formatDuration, type DistanceUnits, type Maneuver } from "../lib/geo";

export interface RouteStep { id: string; instruction: string; maneuver?: Maneuver; distanceMeters?: number; durationSeconds?: number }

export interface RouteStepsListProps extends React.HTMLAttributes<HTMLOListElement> {
  steps: RouteStep[];
  /** Index of the step being driven. Earlier steps are shown as done. */
  currentIndex?: number;
  units?: DistanceUnits;
  /** Accessible name. Default "Route steps". */
  label?: string;
}

/** Turn by turn list. The current step has aria-current="step" and a stronger look. Done steps are muted and say so to screen readers. */
export function RouteStepsList({ steps, currentIndex, units = "metric", label = "Route steps", className, ...props }: RouteStepsListProps) {
  return (
    <ol aria-label={label} className={cn("divide-y divide-border rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      {steps.map((s, i) => {
        const cur = i === currentIndex;
        const done = currentIndex !== undefined && i < currentIndex;
        const man: Maneuver = s.maneuver ?? (i === 0 ? "depart" : i === steps.length - 1 ? "arrive" : "straight");
        return (
          <li key={s.id} aria-current={cur ? "step" : undefined} className={cn("flex min-h-11 items-center gap-3 px-3 py-2.5 text-sm", cur && "bg-muted font-medium", done && "text-muted-foreground")}>
            <span aria-hidden className={cn("flex size-8 shrink-0 items-center justify-center rounded-full border", cur ? "border-primary text-primary" : "border-border")}><ManeuverIcon maneuver={man} /></span>
            <span className="min-w-0 flex-1">{done && <span className="sr-only">Done: </span>}{s.instruction}</span>
            {(s.distanceMeters !== undefined || s.durationSeconds !== undefined) && (
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{[s.distanceMeters !== undefined && formatDistance(s.distanceMeters, units), s.durationSeconds !== undefined && formatDuration(s.durationSeconds)].filter(Boolean).join(" · ")}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
