"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The dusk start. */
export interface LamplighterDuskRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const LamplighterDuskRow = React.forwardRef<HTMLDivElement, LamplighterDuskRowProps>(
  function LamplighterDuskRow(
    {
      className,
      options = ["The north end","The market","The foundry gate"],
      initialOption = "The north end",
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
          <p className="text-sm font-medium text-foreground">The dusk start</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            in the order book
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The dusk pick is where the lighting starts, so the round ends near home.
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
            ? option + ": " + (({"The north end":"the north end; up the hill first, home by supper.","The market":"the market; bright first where the stalls pack up.","The foundry gate":"the foundry gate; lit before the night shift turns out." } as Record<string, string>)[option] ?? "")
            : 'Pick a start; the dusk comes on.'}
        </p>
      </div>
    );
  }
);

export default LamplighterDuskRow;
