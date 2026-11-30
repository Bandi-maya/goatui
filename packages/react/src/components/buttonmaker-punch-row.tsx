"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The circle punches. */
export interface ButtonmakerPunchRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const ButtonmakerPunchRow = React.forwardRef<HTMLDivElement, ButtonmakerPunchRowProps>(
  function ButtonmakerPunchRow(
    {
      className,
      options = ["The hand punch","The lever punch","The tabletop one"],
      initialOption = "The hand punch",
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
          <p className="text-sm font-medium text-foreground">The circle punches</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            by the press
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The circle punches cut the artwork to size before pressing; each one hangs by the press with its catch tray beneath.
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
            ? option + ": " + (({ "The hand punch":"the quick one; the desk carries it to the bench.","The lever punch":"the steady one; a hundred circles an hour without a wobble.","The tabletop one":"the old one; bolted down since before the till was new." } as Record<string, string>)[option] ?? "")
            : 'Pick the punch for the artwork; every badge starts as a circle.'}
        </p>
      </div>
    );
  }
);

export default ButtonmakerPunchRow;
