"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LocationScoutNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  location?: string;
  note?: string;
  bestLight?: string;
  scoutedBy?: string;
}

/** Location scout note row: a scouted location with the note, best light and who scouted it. */
export const LocationScoutNoteRow = React.forwardRef<HTMLDivElement, LocationScoutNoteRowProps>(function LocationScoutNoteRow(
  { className, location = "Old fort west wall", note = "Permit needed after 5 PM. Parking is 200 m away.", bestLight = "Best light 5:40 to 6:15 PM", scoutedBy = "Scouted by Imran", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{location}</p>
        <p className="shrink-0 text-xs tabular-nums text-primary">{bestLight}</p>
      </div>
      <p className="mt-0.5 break-words text-sm text-foreground">{note}</p>
      <p className="break-words text-xs text-muted-foreground">{scoutedBy}</p>
    </div>
  );
});
