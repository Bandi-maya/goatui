"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The firing. */
export interface KilnyardFiringRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const KilnyardFiringRow = React.forwardRef<HTMLDivElement, KilnyardFiringRowProps>(
  function KilnyardFiringRow(
    {
      className,
      options = ["Bisque","Glost","Raku"],
      initialOption = "Bisque",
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
          <p className="text-sm font-medium text-foreground">The firing</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the yard log
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The firing is written in the yard log; the pick is which burn the kiln takes this week.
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
            ? option + ": " + (({ "Bisque":"bisque; the first burn that hardens the clay.","Glost":"glost; the second burn that melts the glaze.","Raku":"raku; the fast burn, lifted glowing." } as Record<string, string>)[option] ?? "")
            : 'Pick a firing; the kiln stands empty.'}
        </p>
      </div>
    );
  }
);

export default KilnyardFiringRow;
