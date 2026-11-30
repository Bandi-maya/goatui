"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Today's pH against the band the stock likes. */
export interface TankPHReadingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  reading?: number;
  low?: number;
  high?: number;
  stock?: string;
}

export const TankPHReadingRow = React.forwardRef<HTMLDivElement, TankPHReadingRowProps>(
  function TankPHReadingRow(
    { className, reading = 7.2, low = 6.8, high = 7.6, stock = "a community tank", ...props },
    ref
  ) {
    const [logged, setLogged] = React.useState(false);
    const inside = reading >= low && reading <= high;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">pH reading</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            test weekly
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Today reads <span className="tabular-nums font-medium">{reading.toFixed(1)}</span>;{" "}
          {stock} sits happiest between <span className="tabular-nums">{low.toFixed(1)}</span> and{" "}
          <span className="tabular-nums">{high.toFixed(1)}</span>.
        </p>
        <button
          type="button"
          aria-pressed={logged}
          onClick={() => setLogged((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            logged ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {logged ? "Test logged" : "Log today's test"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {logged
            ? "Logged in the tank book; the trend line is what matters."
            : inside
              ? "Inside the band; no chasing numbers, steady wins."
              : "Outside the band; retest tomorrow before changing anything."}
        </p>
      </div>
    );
  }
);

export default TankPHReadingRow;
