"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface QuarterlyEstimateTileProps extends Base {
  /** Quarter name, for example "Q2". */
  quarter: string;
  /** Estimated payment. */
  amount: number;
  /** Due date text. */
  dueOn: string;
  /** True once paid. */
  paid: boolean;
  /** Formats an amount. Default is US dollars. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Quarterly estimate tile. Says Paid or Due with the date. */
export const QuarterlyEstimateTile = React.forwardRef<HTMLDivElement, QuarterlyEstimateTileProps>(({ quarter, amount, dueOn, paid, format = fmt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? `${quarter} estimate`}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{format(amount)}</p>
      <p className="m-0 text-xs font-semibold tabular-nums text-muted-foreground">{paid ? "Paid" : `Due ${dueOn}`}</p>
    </div>
  );
});
QuarterlyEstimateTile.displayName = "QuarterlyEstimateTile";
