"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AnnualBooksBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  year?: number;
  /** Books finished per month, index 0 = January. */
  months?: number[];
}

const DEMO = [2, 1, 3, 2, 4, 2, 3, 1, 2, 2, 1, 0];
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

/** Annual books bar by month: books finished each month with total. */
export const AnnualBooksBars = React.forwardRef<HTMLDivElement, AnnualBooksBarsProps>(function AnnualBooksBars(
  { className, year = 2026, months = DEMO, ...props }, ref
) {
  const max = Math.max(1, ...months);
  const total = months.reduce((a, b) => a + b, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{year} in books</p>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{total} finished</span>
      </div>
      <div className="mt-2 flex items-end gap-1" role="img" aria-label={`Books finished per month in ${year}: ${months.join(", ")}`}>
        {months.map((n, i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className="text-[9px] tabular-nums text-muted-foreground">{n > 0 ? n : ""}</span>
            <div className={cn("w-full rounded-t-sm", n > 0 ? "bg-primary" : "bg-muted")} style={{ height: `${n > 0 ? 8 + (n / max) * 40 : 3}px` }} />
            <span className="text-[9px] text-muted-foreground">{MONTHS[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
});
