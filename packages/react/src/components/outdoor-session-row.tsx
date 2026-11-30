"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Sessions in the park, and what happens when it rains. */
export interface OutdoorSessionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  where?: string;
  wetPlan?: string;
  season?: string;
}

export const OutdoorSessionRow = React.forwardRef<HTMLDivElement, OutdoorSessionRowProps>(
  function OutdoorSessionRow(
    {
      className,
      where = "the bandstand end of Elm Park",
      wetPlan = "sessions move under the bandstand roof, never cancelled for drizzle",
      season = "April to October",
      ...props
    },
    ref
  ) {
    const [saved, setSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Outdoor sessions</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {season}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">We train at {where}.</p>
        <p className="mt-1 text-xs text-muted-foreground">Rain plan: {wetPlan}.</p>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            saved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {saved ? "Outdoor spot saved" : "Try an outdoor session"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {saved
            ? "Saved. Meet by the bandstand steps five minutes early."
            : "Fresh-air sessions run at the same price as the studio."}
        </p>
      </div>
    );
  }
);

export default OutdoorSessionRow;
