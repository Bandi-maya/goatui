"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CounterFat {
  label: string;
  note: string;
}

/** How lean the mince runs. */
export interface CounterMinceFatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  fats?: CounterFat[];
  /** Pre-picked fat label for demos; null starts unpicked. */
  initialFat?: string | null;
}

export const CounterMinceFatRow = React.forwardRef<HTMLDivElement, CounterMinceFatRowProps>(
  function CounterMinceFatRow(
    {
      className,
      fats = [
        { label: "5%", note: "lean, for the weekdays" },
        { label: "10%", note: "the all-rounder" },
        { label: "20%", note: "for burgers that hold together" },
      ],
      initialFat = "10%",
      ...props
    },
    ref
  ) {
    const [fat, setFat] = React.useState<string | null>(initialFat);
    const current = fats.find((f) => f.label === fat);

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
          <p className="text-sm font-medium text-foreground">Mince</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            twice minced
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Brisket and chuck, minced on the morning; the fat is your call.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {fats.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={fat === f.label}
              onClick={() => setFat(f.label)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tabular-nums transition-colors active:scale-[0.97] motion-reduce:transition-none",
                fat === f.label ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.label + " mince: " + current.note + "." : "Pick a fat; the mincer runs all morning."}
        </p>
      </div>
    );
  }
);

export default CounterMinceFatRow;
