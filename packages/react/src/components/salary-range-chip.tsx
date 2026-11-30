"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalaryRangeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  min: number;
  max: number;
  currency?: string;
  period?: string;
  /** Market range. When given, the chip says whether the offer is below, within or above it. */
  market?: { low: number; high: number };
}

const short = (n: number) => (n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${+(n / 1000).toFixed(1)}k` : String(n));

/** A compact pay range, for example "$90k to $120k / yr". */
const SalaryRangeChip = React.forwardRef<HTMLSpanElement, SalaryRangeChipProps>(({ min, max, currency = "$", period = "yr", market, className, ...props }, ref) => {
  const mid = (min + max) / 2;
  const position = market ? (mid > market.high ? "above market" : mid < market.low ? "below market" : "within market") : null;
  const text = `${currency}${short(min)} to ${currency}${short(max)} / ${period}`;
  return (
    <span ref={ref} aria-label={`${text}${position ? `, ${position}` : ""}`} className={cn("inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground", className)} {...props}>
      <span aria-hidden="true">{`${currency}${short(min)} to ${currency}${short(max)}`}<span className="font-normal text-muted-foreground"> / {period}</span></span>
      {position ? <span aria-hidden="true" className={cn("font-medium", position === "above market" ? "text-success" : position === "below market" ? "text-warning" : "text-muted-foreground")}>{position}</span> : null}
    </span>
  );
});
SalaryRangeChip.displayName = "SalaryRangeChip";

export { SalaryRangeChip };
