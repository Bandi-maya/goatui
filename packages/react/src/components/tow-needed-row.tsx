"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** When a roadside fix is not on: the tow plan. */
export interface TowNeededRowProps extends React.HTMLAttributes<HTMLDivElement> {
  verdict?: string;
  garage?: string;
  distance?: string;
  towPrice?: string;
}

export const TowNeededRow = React.forwardRef<HTMLDivElement, TowNeededRowProps>(
  function TowNeededRow(
    {
      className,
      verdict = "the alternator's gone, and that's a workshop job",
      garage = "Malthouse Garage",
      distance = "6 miles",
      towPrice = "£45",
      ...props
    },
    ref
  ) {
    const [arranged, setArranged] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Tow needed</p>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium tabular-nums text-warning">
            {towPrice}, {distance}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Dan's verdict: {verdict}. The truck can have you at {garage} within the hour.
        </p>
        <button
          type="button"
          aria-pressed={arranged}
          onClick={() => setArranged((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            arranged ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {arranged ? "Tow arranged" : "Arrange the tow"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {arranged
            ? "Booked. The truck is on its way and " + garage + " knows to expect you."
            : "You ride with the truck, so there is no second journey to plan."}
        </p>
      </div>
    );
  }
);

export default TowNeededRow;
