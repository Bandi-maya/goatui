"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PetInsuranceTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  provider?: string;
  plan?: string;
  petName?: string;
  reimbursementPercent?: number;
  deductibleUsed?: number;
  deductibleTotal?: number;
  annualLimit?: string;
}

/** Pet insurance coverage tile: plan, reimbursement rate and deductible progress. */
export const PetInsuranceTile = React.forwardRef<HTMLDivElement, PetInsuranceTileProps>(function PetInsuranceTile(
  {
    className,
    provider = "PawShield",
    plan = "Accident + illness",
    petName = "Bruno",
    reimbursementPercent = 80,
    deductibleUsed = 3200,
    deductibleTotal = 5000,
    annualLimit = "₹2,00,000 per year",
    ...props
  },
  ref
) {
  const pct = deductibleTotal > 0 ? Math.min(100, Math.round((deductibleUsed / deductibleTotal) * 100)) : 0;
  const met = deductibleUsed >= deductibleTotal;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{provider}</p>
        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary tabular-nums">
          {reimbursementPercent}% back
        </span>
      </div>
      <p className="break-words text-xs text-muted-foreground">{plan} · covers {petName} · {annualLimit}</p>
      <div className="mt-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xs text-muted-foreground">Deductible</p>
          <p className="text-xs tabular-nums text-muted-foreground">
            <span className="font-semibold text-foreground">₹{deductibleUsed.toLocaleString("en-IN")}</span> of ₹{deductibleTotal.toLocaleString("en-IN")}
            {met && <span className="ml-1.5 font-medium text-success">met</span>}
          </p>
        </div>
        <div
          className="mt-1 h-1.5 w-full rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={deductibleUsed}
          aria-valuemin={0}
          aria-valuemax={deductibleTotal}
          aria-label={`Deductible used: ${pct} percent`}
        >
          <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", met ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
});
