"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimezoneOverlapSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  labelA?: string;
  labelB?: string;
  /** Working window for each side, local [startHour, endHour). */
  hoursA?: [number, number];
  hoursB?: [number, number];
  /** UTC offset of B minus A, in hours (may be fractional). */
  offsetHours?: number;
}

const SLOTS = 48; // half-hour slots over 24h

function inWindow(hour: number, [start, end]: [number, number]): boolean {
  const h = ((hour % 24) + 24) % 24;
  return start <= end ? h >= start && h < end : h >= start || h < end;
}

const fmt = (h: number) => `${String(Math.floor(((h % 24) + 24) % 24)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;

/** Overlap of two timezone working windows across 24 hours of A's clock. */
export const TimezoneOverlapSlider = React.forwardRef<HTMLDivElement, TimezoneOverlapSliderProps>(function TimezoneOverlapSlider(
  { className, labelA = "Kolkata", labelB = "San Francisco", hoursA = [9, 18], hoursB = [9, 17], offsetHours = -13.5, ...props }, ref
) {
  const slots = Array.from({ length: SLOTS }, (_, i) => i / 2);
  // A slot at A-clock hour h corresponds to B-clock hour h + offsetHours.
  const aOn = slots.map((h) => inWindow(h, hoursA));
  const bOn = slots.map((h) => inWindow(h + offsetHours, hoursB));
  const both = slots.map((_, i) => aOn[i] && bOn[i]);
  const overlapHours = both.filter(Boolean).length / 2;
  const first = both.indexOf(true);
  const last = both.lastIndexOf(true);
  return (
    <div
      ref={ref}
      className={cn("w-full max-w-lg", className)}
      role="img"
      aria-label={
        overlapHours > 0
          ? `Working hours overlap: ${overlapHours} hours, ${fmt(slots[first])} to ${fmt(slots[last] + 0.5)} ${labelA} time`
          : "No working-hours overlap"
      }
      {...props}
    >
      <div className="space-y-1">
        <div className="flex gap-px" aria-hidden="true">
          {slots.map((h, i) => (
            <span key={h} className={cn("h-3.5 flex-1 rounded-[2px]", both[i] ? "bg-primary" : aOn[i] ? "bg-primary/25" : "bg-muted/50")} />
          ))}
        </div>
        <div className="flex gap-px" aria-hidden="true">
          {slots.map((h, i) => (
            <span key={h} className={cn("h-3.5 flex-1 rounded-[2px]", bOn[i] ? "bg-warning/50" : "bg-muted/50")} />
          ))}
        </div>
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-primary/40" aria-hidden="true" />
          {labelA} {fmt(hoursA[0])}-{fmt(hoursA[1])}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-warning/50" aria-hidden="true" />
          {labelB} {fmt(hoursB[0])}-{fmt(hoursB[1])}
        </span>
      </div>
      <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">
        {overlapHours > 0 ? `${overlapHours}h overlap, ${fmt(slots[first])}-${fmt(slots[last] + 0.5)} ${labelA} time` : "No working-hours overlap"}
      </p>
    </div>
  );
});
