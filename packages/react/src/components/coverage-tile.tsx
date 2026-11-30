"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InsuranceCoverageTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  plan: string;
  /** e.g. "Star Health · Family floater". */
  insurer?: string;
  memberId?: string;
  /** Deductible progress. */
  deductibleUsed?: number;
  deductibleTotal?: number;
  currency?: string;
  /** Copay lines, e.g. [{ label: "Primary care", value: "₹500" }]. */
  copays?: { label: string; value: string }[];
  validThrough?: string;
}

/** Insurance coverage tile: plan identity, copays and a deductible progress bar. */
const InsuranceCoverageTile = React.forwardRef<HTMLElement, InsuranceCoverageTileProps>(
  ({ className, "aria-label": ariaLabel, plan, insurer, memberId, deductibleUsed, deductibleTotal, currency = "₹", copays = [], validThrough, ...props }, ref) => {
    const hasDed = deductibleUsed !== undefined && deductibleTotal !== undefined && deductibleTotal > 0;
    const pct = hasDed ? Math.min(100, (deductibleUsed! / deductibleTotal!) * 100) : 0;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{plan}</p>
                {insurer && <p className="truncate text-xs text-muted-foreground">{insurer}</p>}
              </div>
              {memberId && (
                <p className="shrink-0 rounded-lg bg-muted px-2 py-1 text-xs tabular-nums text-muted-foreground">ID {memberId}</p>
              )}
            </div>
            {copays.length > 0 && (
              <dl className="mt-4 grid grid-cols-2 gap-2">
                {copays.map((c) => (
                  <div key={c.label} className="rounded-xl bg-muted/60 px-3 py-2">
                    <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">{c.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {hasDed && (
              <div className="mt-4">
                <div className="flex items-baseline justify-between text-xs text-muted-foreground">
                  <span>Deductible</span>
                  <span className="tabular-nums">
                    {currency}{deductibleUsed!.toLocaleString()} of {currency}{deductibleTotal!.toLocaleString()}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`Deductible used, ${pct.toFixed(0)} percent`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(pct)}
                  className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"
                >
                  <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )}
            {validThrough && <p className="mt-3 text-xs text-muted-foreground">Valid through {validThrough}</p>}
          </div>
        </div>
      </section>
    );
  }
);
InsuranceCoverageTile.displayName = "InsuranceCoverageTile";

export { InsuranceCoverageTile };
