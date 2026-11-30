"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AccompanistDay {
  day: string;
  available: boolean;
}

export interface AccompanistAvailabilityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  instrument?: string;
  days?: AccompanistDay[];
}

const DEFAULT_DAYS: AccompanistDay[] = [
  { day: "Thu 4 Dec", available: true },
  { day: "Sun 7 Dec", available: true },
  { day: "Thu 11 Dec", available: false },
  { day: "Sun 14 Dec", available: true },
];

/** Accompanist availability row: which rehearsal days the accompanist can play. */
export const AccompanistAvailabilityRow = React.forwardRef<HTMLDivElement, AccompanistAvailabilityRowProps>(function AccompanistAvailabilityRow(
  { className, name = "Mr. David Pereira", instrument = "Organ and piano", days = DEFAULT_DAYS, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{name} <span className="text-xs font-normal text-muted-foreground">· {instrument}</span></p>
      <ul className="mt-1.5 flex list-none flex-wrap gap-1 p-0">
        {days.map((d) => (
          <li key={d.day} className={cn("rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums", d.available ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive line-through")}>
            <span className="sr-only">{d.available ? "Available " : "Unavailable "}</span>{d.day}
          </li>
        ))}
      </ul>
    </div>
  );
});
