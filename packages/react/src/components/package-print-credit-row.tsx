"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PackagePrintCreditRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  packageName?: string;
  usedCredits?: number;
  totalCredits?: number;
  price?: string;
}

/** Package and print credit row: a session package with how many print credits are used. */
export const PackagePrintCreditRow = React.forwardRef<HTMLDivElement, PackagePrintCreditRowProps>(function PackagePrintCreditRow(
  { className, packageName = "Signature portrait package", usedCredits = 3, totalCredits = 8, price = "$320", ...props }, ref
) {
  const pct = totalCredits > 0 ? Math.min(100, Math.round((usedCredits / totalCredits) * 100)) : 0;
  const left = Math.max(0, totalCredits - usedCredits);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{packageName}</p>
        <p className="shrink-0 text-xs font-semibold tabular-nums text-foreground">{price}</p>
      </div>
      <div role="img" aria-label={`${usedCredits} of ${totalCredits} print credits used`} className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-all duration-200 ease-out motion-reduce:transition-none", left === 0 ? "bg-warning" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{left === 0 ? "All print credits used" : `${left} of ${totalCredits} print credits left`}</p>
    </div>
  );
});
