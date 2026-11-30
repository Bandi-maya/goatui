"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

/** Team photo day reminder with the dress requirement. */
export interface TeamPhotoDayRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  team?: string;
  date?: string;
  time?: string;
  place?: string;
  dress?: string;
  onConfirm?: () => void;
}

export const TeamPhotoDayRow = React.forwardRef<HTMLDivElement, TeamPhotoDayRowProps>(
  function TeamPhotoDayRow(
    {
      className,
      team = "U11 Foxes",
      date = "Sat 14 March",
      time = "9:10 AM",
      place = "Clubhouse steps",
      dress = "Full home kit, clean boots",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [confirmed, setConfirmed] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CalendarIcon className="h-4 w-4 text-primary" aria-hidden />
            Team photo day
          </p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              confirmed ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {confirmed ? "Confirmed" : "Reply needed"}
          </span>
        </div>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">When</dt>
            <dd className="tabular-nums text-foreground">
              {date}, {time}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Where</dt>
            <dd className="text-foreground">{place}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Wear</dt>
            <dd className="text-foreground">{dress}</dd>
          </div>
        </dl>
        {!confirmed && (
          <button
            type="button"
            onClick={() => {
              setConfirmed(true);
              onConfirm?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            We'll be there
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {confirmed
            ? `${team} photo confirmed. Arrive ten minutes early for the group shot.`
            : "Individual and squad photos for the season album."}
        </p>
      </div>
    );
  }
);

export default TeamPhotoDayRow;
