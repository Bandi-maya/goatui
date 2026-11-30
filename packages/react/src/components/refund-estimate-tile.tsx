"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RefundEstimateTileProps extends Base {
  /** Estimated result. Positive is a refund, negative is tax owed. */
  amount: number;
  /** Formats an amount. Default is US dollars. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Refund estimate tile. Says Estimated refund or Estimated tax owed, and that it is an estimate. */
export const RefundEstimateTile = React.forwardRef<HTMLDivElement, RefundEstimateTileProps>(({ amount, format = fmt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? (amount >= 0 ? "Estimated refund" : "Estimated tax owed")}</p>
      <p className={cn("m-0 mt-1 text-2xl font-bold tabular-nums", amount >= 0 ? "text-foreground" : "text-destructive")}>{format(Math.abs(amount))}</p>
      <p className="m-0 text-xs text-muted-foreground">Estimate only, not final</p>
    </div>
  );
});
RefundEstimateTile.displayName = "RefundEstimateTile";
