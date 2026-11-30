"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The castles. */
export interface BouncycastleCastleRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const BouncycastleCastleRow = React.forwardRef<HTMLDivElement, BouncycastleCastleRowProps>(
  function BouncycastleCastleRow(
    {
      className,
      options = ["The turreted one","The slide combo","The obstacle course"],
      initialOption = "The turreted one",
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
          <p className="text-sm font-medium text-foreground">The castles</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            on the hire list
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The castles hang on the hire list by size and sort; the desk picks one for the booking before the blower goes in the bag.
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
            ? option + ": " + (({ "The turreted one":"the classic; every party photo has one.","The slide combo":"the two-in-one; bouncy bit up front, slide off the side.","The obstacle course":"the long one; a race from one end to the other." } as Record<string, string>)[option] ?? "")
            : 'Pick the castle for the booking; the blower follows the size.'}
        </p>
      </div>
    );
  }
);

export default BouncycastleCastleRow;
