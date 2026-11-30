"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Short twice-daily visits while puppies are small. */
export interface PuppyPopInRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  length?: string;
  plans?: string[];
}

export const PuppyPopInRow = React.forwardRef<HTMLDivElement, PuppyPopInRowProps>(
  function PuppyPopInRow(
    {
      className,
      price = "£8 a pop-in",
      length = "fifteen minutes",
      plans = ["Breakfast and lunch", "Lunch and teatime"],
      ...props
    },
    ref
  ) {
    const [plan, setPlan] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Puppy pop-ins</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Little legs and little bladders do better with two short visits of {length} than one long walk.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {plans.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-pressed={plan === i}
              onClick={() => setPlan(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                plan === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {plans[plan]} it is. Each pop-in is a garden break, a top-up of water and a bit of play.
        </p>
      </div>
    );
  }
);

export default PuppyPopInRow;
