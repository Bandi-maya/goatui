"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The wet-weather plan for an outdoor ceremony. */
export interface WeatherBackupRowProps extends React.HTMLAttributes<HTMLDivElement> {
  outdoorPlan?: string;
  backupPlan?: string;
  decisionTime?: string;
}

export const WeatherBackupRow = React.forwardRef<HTMLDivElement, WeatherBackupRowProps>(
  function WeatherBackupRow(
    {
      className,
      outdoorPlan = "the ceremony's on the lawn if it's dry",
      backupPlan = "Rain moves it into the barn: same time, same seats, same everything.",
      decisionTime = "the call's made at eleven on the morning",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">If it rains</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            plan B ready
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The hope is {outdoorPlan}; {decisionTime}.
        </p>
        {open ? <p className="mt-2 text-sm text-foreground">{backupPlan}</p> : null}
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Either way, we're there" : "What if it rains?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "Doors open half an hour before, whatever the sky's doing."
            : "Umbrellas live in a basket by the door, just in case."}
        </p>
      </div>
    );
  }
);

export default WeatherBackupRow;
