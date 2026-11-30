"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface ImmunizationRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  vaccine: string;
  /** Dose progress, e.g. dose 2 of totalDoses 3. */
  dose: number;
  totalDoses: number;
  /** Last dose date, e.g. "Sep 4, 2026". */
  lastDate?: string;
  /** Next due line, e.g. "Due Mar 2027". */
  nextDue?: string;
  /** Whole series complete. */
  complete?: boolean;
}

/** Immunization timeline row: dose dots, dates and the next-due state. */
const ImmunizationRow = React.forwardRef<HTMLElement, ImmunizationRowProps>(
  ({ className, "aria-label": ariaLabel, vaccine, dose, totalDoses, lastDate, nextDue, complete, ...props }, ref) => {
    const done = complete ?? dose >= totalDoses;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-full",
              done ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
            )}
          >
            {done ? <IconCheck size={16} /> : <span className="text-xs font-semibold tabular-nums">{dose}/{totalDoses}</span>}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{vaccine}</p>
            <p className="truncate text-xs text-muted-foreground">
              Dose {dose} of {totalDoses}
              {lastDate ? ` · ${lastDate}` : ""}
            </p>
          </div>
          <div aria-hidden className="hidden shrink-0 items-center gap-1 sm:flex">
            {Array.from({ length: totalDoses }, (_, i) => (
              <span key={i} className={cn("size-2 rounded-full", i < dose ? "bg-success" : "bg-muted")} />
            ))}
          </div>
          {done ? (
            <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">Complete</span>
          ) : (
            nextDue && <span className="shrink-0 rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-medium text-warning">{nextDue}</span>
          )}
        </div>
      </section>
    );
  }
);
ImmunizationRow.displayName = "ImmunizationRow";

export { ImmunizationRow };
