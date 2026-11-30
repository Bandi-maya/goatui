"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RideGrade = "easy" | "moderate" | "hard";

export interface TourElevationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Total climb in metres. */
  climb: number;
  /** Total descent in metres. */
  descent: number;
  /** Grade, set by the tour operator. */
  grade: RideGrade;
  /** Climb that fills the bar, from the parent. Defaults to 2000. */
  fullAt?: number;
  /** Note from the operator. */
  note?: string;
}

const GW: Record<RideGrade, string> = { easy: "Easy grade", moderate: "Moderate grade", hard: "Hard grade" };
const GB: Record<RideGrade, string> = { easy: "border-success", moderate: "border-warning", hard: "border-destructive" };

/** An elevation and difficulty row. Climb and descent in metres, a bar of the climb against the full mark, and the operator's grade in words (Easy grade, Moderate grade, Hard grade) with a success, warning or destructive frame. The grade is a prop, nothing is worked out. */
const TourElevationRow = React.forwardRef<HTMLDivElement, TourElevationRowProps>(({ climb, descent, grade, fullAt = 2000, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", GB[grade], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Climb {climb} m, descent {descent} m</p><p role="status" className="text-xs font-semibold text-foreground">{GW[grade]}</p></div>
    <div role="img" aria-label={`Climb ${climb} metres of ${fullAt}`} className="mt-1 h-2 w-full rounded-md border-2 border-border"><div className="h-full rounded-sm bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${Math.min(100, (climb / fullAt) * 100)}%` }} /></div>
    {note && <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
TourElevationRow.displayName = "TourElevationRow";

export { TourElevationRow };
