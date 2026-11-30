"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParkingAccessNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  location?: string;
  note?: string;
}

/** Parking access note row: where the car is parked and what the mechanic needs to get to it. */
export const ParkingAccessNoteRow = React.forwardRef<HTMLDivElement, ParkingAccessNoteRowProps>(function ParkingAccessNoteRow(
  { className, location = "Basement level 2, bay 46", note = "Height limit 2.1 m, so the van parks on the street. Guard will open the gate.", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{location}</p>
      <p className="break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
