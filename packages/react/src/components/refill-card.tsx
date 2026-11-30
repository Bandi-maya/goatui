"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface PrescriptionRefillCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  medication: string;
  /** e.g. "20 mg · once daily". */
  dosage?: string;
  refillsLeft: number;
  pharmacy?: string;
  /** Last filled date line. */
  lastFilled?: string;
  onRequest?: () => void;
}

/** Prescription refill card: supply status and a one-tap request that confirms inline. */
const PrescriptionRefillCard = React.forwardRef<HTMLElement, PrescriptionRefillCardProps>(
  ({ className, "aria-label": ariaLabel, medication, dosage, refillsLeft, pharmacy, lastFilled, onRequest, ...props }, ref) => {
    const [requested, setRequested] = React.useState(false);
    const low = refillsLeft <= 1;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{medication}</p>
                {dosage && <p className="truncate text-xs text-muted-foreground">{dosage}</p>}
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums",
                  low ? "bg-warning/10 text-warning" : "bg-muted text-muted-foreground"
                )}
              >
                {refillsLeft} refill{refillsLeft === 1 ? "" : "s"} left
              </span>
            </div>
            <dl className="mt-3 space-y-1 text-xs text-muted-foreground">
              {pharmacy && (
                <div className="flex justify-between gap-2">
                  <dt>Pharmacy</dt>
                  <dd className="truncate text-foreground">{pharmacy}</dd>
                </div>
              )}
              {lastFilled && (
                <div className="flex justify-between gap-2">
                  <dt>Last filled</dt>
                  <dd className="tabular-nums text-foreground">{lastFilled}</dd>
                </div>
              )}
            </dl>
            {requested ? (
              <p aria-live="polite" className="mt-3 flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-success/10 text-sm font-medium text-success">
                <IconCheck size={16} />
                Refill requested
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setRequested(true);
                  onRequest?.();
                }}
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Request refill
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }
);
PrescriptionRefillCard.displayName = "PrescriptionRefillCard";

export { PrescriptionRefillCard };
