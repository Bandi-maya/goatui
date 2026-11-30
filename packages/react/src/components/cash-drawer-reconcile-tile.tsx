"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CashDrawerReconcileTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  expected?: number;
  counted?: number;
}

/** Cash drawer reconcile tile: expected cash against the counted cash and the difference. */
export const CashDrawerReconcileTile = React.forwardRef<HTMLDivElement, CashDrawerReconcileTileProps>(function CashDrawerReconcileTile(
  { className, expected = 18450, counted = 18400, ...props }, ref
) {
  const diff = counted - expected;
  const label = diff === 0 ? "Balanced" : diff < 0 ? `Short by ${Math.abs(diff).toLocaleString("en-IN")}` : `Over by ${diff.toLocaleString("en-IN")}`;
  const tone = diff === 0 ? "text-success" : diff < 0 ? "text-destructive" : "text-warning";
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Cash drawer</p>
      <dl className="mt-2 grid grid-cols-2 gap-2">
        <div><dt className="text-xs text-muted-foreground">Expected</dt><dd className="m-0 text-lg font-semibold tabular-nums text-foreground">{expected.toLocaleString("en-IN")}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Counted</dt><dd className="m-0 text-lg font-semibold tabular-nums text-foreground">{counted.toLocaleString("en-IN")}</dd></div>
      </dl>
      <p className={cn("mt-2 text-sm font-semibold tabular-nums", tone)}>{label}</p>
    </div>
  );
});
