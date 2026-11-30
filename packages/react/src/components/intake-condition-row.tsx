"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IntakeConditionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ticketNumber?: string;
  plate?: string;
  fuelPct?: number;
  damageNotes?: string;
  photoCount?: number;
}

/** Intake condition row: valet check-in condition record for one vehicle. */
export const IntakeConditionRow = React.forwardRef<HTMLDivElement, IntakeConditionRowProps>(function IntakeConditionRow(
  {
    className,
    ticketNumber = "A-0231",
    plate = "KA 09 TR 7710",
    fuelPct = 40,
    damageNotes = "Scratch on rear left door, photographed with guest",
    photoCount = 4,
    ...props
  },
  ref
) {
  const lowFuel = fuelPct <= 15;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">
          {ticketNumber} <span className="font-normal tabular-nums text-muted-foreground">· {plate}</span>
        </p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          fuel <span className={cn("font-semibold", lowFuel ? "text-destructive" : "text-foreground")}>{fuelPct}%</span>
        </p>
      </div>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-muted"
        role="img"
        aria-label={`Fuel at intake: ${fuelPct} percent`}
      >
        <div className={cn("h-full rounded-full", lowFuel ? "bg-destructive" : "bg-primary")} style={{ width: `${Math.min(100, fuelPct)}%` }} />
      </div>
      <p className="mt-1.5 break-words text-xs text-muted-foreground">
        {damageNotes} · <span className="tabular-nums">{photoCount} photos</span>
      </p>
    </div>
  );
});
