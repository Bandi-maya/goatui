"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Grading the pattern between sizes. */
export interface AtelierPatternGradeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  options?: string[];
  /** Pre-picked option for demos; null starts unpicked. */
  initialOption?: string | null;
}

export const AtelierPatternGradeRow = React.forwardRef<HTMLDivElement, AtelierPatternGradeRowProps>(
  function AtelierPatternGradeRow(
    {
      className,
      options = ["Down a size","As drafted","Up a size"],
      initialOption = "As drafted",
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
          <p className="text-sm font-medium text-foreground">Grading</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            between sizes
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The draft sits between a twelve and a fourteen; the grade moves it honestly.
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
            ? option + ": " + (option === "Down a size" ? "a touch off the shoulder and waist; the balance points move too." : 
              option === "As drafted" ? "the block as it stands; the fitting will say the rest." : 
              
              "ease added at the side seams; hem allowance stays put.")
            : "Pick a grade; every seam moves, not just the sides."}
        </p>
      </div>
    );
  }
);

export default AtelierPatternGradeRow;
