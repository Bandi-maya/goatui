"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The counter knives. */
export interface CheesemongerKnifeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const CheesemongerKnifeRow = React.forwardRef<HTMLDivElement, CheesemongerKnifeRowProps>(
  function CheesemongerKnifeRow(
    {
      className,
      options = ["The hooked","The plane","The spreader"],
      initialOption = "The hooked",
      ...props
    },
    ref
  ) {
    const [option, setOption] = React.useState<string | null>(initialOption);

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
          <p className="text-sm font-medium text-foreground">The counter knives</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the magnetic bar
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The counter knives live on the magnetic bar above the board; the desk lays the day's three out before opening.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={option === o}
              onClick={() => setOption(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                option === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {option !== null
            ? option + ": " + (({ "The hooked":"the soft-cheese one; the hook lifts the slice clean off the wheel.","The plane":"the shaving one; curls the hard stuff wafer thin.","The spreader":"the little one; for the soft rounds and the tasting pots." } as Record<string, string>)[option] ?? "")
            : 'Pick the knife for the board front; the first tasting is at ten.'}
        </p>
      </div>
    );
  }
);

export default CheesemongerKnifeRow;
