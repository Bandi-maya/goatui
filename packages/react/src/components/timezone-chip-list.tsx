"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface TimezoneChip {
  id: string;
  /** City or zone label, e.g. "Kolkata". */
  label: string;
  /** Preformatted offset, e.g. "GMT+5:30". */
  offset: string;
  /** Preformatted local time, e.g. "20:45". */
  localTime?: string;
}

export interface TimezoneChipListProps extends React.HTMLAttributes<HTMLUListElement> {
  zones?: TimezoneChip[];
  onRemove?: (id: string) => void;
}

const DEMO: TimezoneChip[] = [
  { id: "ist", label: "Kolkata", offset: "GMT+5:30", localTime: "20:45" },
  { id: "pst", label: "San Francisco", offset: "GMT-8", localTime: "07:15" },
  { id: "gmt", label: "London", offset: "GMT+0", localTime: "15:15" },
];

/** Chip list of timezones with GMT offsets and local times. */
export const TimezoneChipList = React.forwardRef<HTMLUListElement, TimezoneChipListProps>(function TimezoneChipList(
  { className, zones = DEMO, onRemove, ...props }, ref
) {
  return (
    <ul ref={ref} className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
      {zones.map((z) => (
        <li key={z.id} className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-3 pr-2">
          <span className="text-xs font-medium text-foreground">{z.label}</span>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {z.offset}
            {z.localTime ? ` · ${z.localTime}` : ""}
          </span>
          {onRemove && (
            <button
              type="button"
              aria-label={`Remove ${z.label}`}
              onClick={() => onRemove(z.id)}
              className={cn("flex size-4.5 items-center justify-center rounded-full text-muted-foreground hover:text-foreground", FOCUS_RING)}
            >
              <XSmallIcon size={10} />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
});
