"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Where you vote, when it opens and what to bring. */
export interface PollingStationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  station?: string;
  address?: string;
  hours?: string;
  walkMinutes?: number;
  idNeeded?: string;
}

export const PollingStationRow = React.forwardRef<HTMLDivElement, PollingStationRowProps>(
  function PollingStationRow(
    {
      className,
      station = "St Mark's Church Hall",
      address = "22 Vicarage Road",
      hours = "7:00 AM - 10:00 PM",
      walkMinutes = 6,
      idNeeded = "Photo ID, for example a driving licence",
      ...props
    },
    ref
  ) {
    const [planSaved, setPlanSaved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Your polling station</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {walkMinutes} min walk
          </span>
        </div>
        <p className="mt-1 text-sm text-foreground">{station}</p>
        <p className="mt-1 text-xs text-muted-foreground">{address}</p>
        <dl className="mt-2 space-y-1 text-xs">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Open</dt>
            <dd className="tabular-nums text-foreground">{hours}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Bring</dt>
            <dd className="text-foreground">{idNeeded}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setPlanSaved((v) => !v)}
          aria-pressed={planSaved}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            planSaved ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {planSaved ? "Voting plan saved" : "Save my voting plan"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {planSaved ? "Plan saved: vote before work, home by 8." : "You can only vote at your own station on the day."}
        </p>
      </div>
    );
  }
);

export default PollingStationRow;
