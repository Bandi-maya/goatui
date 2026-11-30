"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The long Saturday hike for high-energy dogs. */
export interface WeekendAdventureRowProps extends React.HTMLAttributes<HTMLDivElement> {
  when?: string;
  price?: string;
  groupSize?: string;
}

export const WeekendAdventureRow = React.forwardRef<HTMLDivElement, WeekendAdventureRowProps>(
  function WeekendAdventureRow(
    {
      className,
      when = "Saturdays, 9am to midday",
      price = "£30",
      groupSize = "four dogs, matched by pace",
      ...props
    },
    ref
  ) {
    const [joined, setJoined] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Weekend adventure</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {when}: a proper hills-and-woods hike for the dogs who never tire. Groups stay small, {groupSize}.
        </p>
        <button
          type="button"
          aria-pressed={joined}
          onClick={() => setJoined((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            joined ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {joined ? "On the list" : "Join the waiting list"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {joined
            ? "You are third in line. Most dogs get a spot within a fortnight."
            : "Muddy paws guaranteed; a towel dry at the van is part of the deal."}
        </p>
      </div>
    );
  }
);

export default WeekendAdventureRow;
