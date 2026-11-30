"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What happens to the walk when it pours. */
export interface RainyDayPlanRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  petName?: string;
  onChange?: (plan: string) => void;
}

const PLANS = [
  { id: "short", label: "Short walk, then towel off" },
  { id: "indoor", label: "Indoor play instead" },
  { id: "anyway", label: "Walk anyway, raincoat on" },
];

export const RainyDayPlanRow = React.forwardRef<HTMLDivElement, RainyDayPlanRowProps>(
  function RainyDayPlanRow({ className, petName = "Sample Dog", onChange, ...props }, ref) {
    const [plan, setPlan] = React.useState("short");

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Rainy day plan for {petName}</p>
        <div className="mt-2 space-y-1.5" role="radiogroup" aria-label="Rainy day plan">
          {PLANS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={plan === p.id}
              onClick={() => {
                setPlan(p.id);
                onChange?.(p.id);
              }}
              className={cn(
                "flex w-full items-center gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                plan === p.id
                  ? "border-primary/40 bg-primary/10 text-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "h-2 w-2 rounded-full",
                  plan === p.id ? "bg-primary" : "bg-muted-foreground/40"
                )}
              />
              {p.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {PLANS.find((p) => p.id === plan)?.label}. Applies every rainy walk.
        </p>
      </div>
    );
  }
);

export default RainyDayPlanRow;
