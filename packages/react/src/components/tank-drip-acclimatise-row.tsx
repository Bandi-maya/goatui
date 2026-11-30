"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Drip-acclimatise new arrivals before release. */
export interface TankDripAcclimatiseRowProps extends React.HTMLAttributes<HTMLDivElement> {
  minutes?: number;
}

export const TankDripAcclimatiseRow = React.forwardRef<HTMLDivElement, TankDripAcclimatiseRowProps>(
  function TankDripAcclimatiseRow({ className, minutes = 60, ...props }, ref) {
    const [dripping, setDripping] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">New arrivals</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            slow does it
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Bag to bucket, airline tube dripping tank water in for {minutes} minutes before release.
        </p>
        <button
          type="button"
          aria-pressed={dripping}
          onClick={() => setDripping((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            dripping ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {dripping ? "Dripping now" : "Start the drip"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {dripping
            ? "A drop a second; lights off when they go in."
            : "Never pour the bag water in; net them across instead."}
        </p>
      </div>
    );
  }
);

export default TankDripAcclimatiseRow;
